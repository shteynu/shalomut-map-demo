"""The report the findings document quotes.

    python analyze.py <download-directory>          # Markdown tables
    python analyze.py <download-directory> --json   # the same numbers, all of them

Deterministic: one seed, fixed repetitions. Every number is an aggregate over
at least ten people; nothing per respondent leaves this script.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path
from typing import Dict, List

import numpy as np
import pandas as pd

import noise
import scoring
import talis
import tows
from scoring import DIMENSION_IDS, items_by_dimension, score_frame, stone_score, status_for

SEED = 20261112
REPETITIONS = 2000
GROUP_SIZES = (10, 15, 20, 30)
STAFF = 30
ROUND_RESPONDENTS = (12, 18, 24)  # 40 %, 60 % and 80 % of a staff of thirty
THRESHOLD = 10


def _weighted_stone(scores: pd.DataFrame, items, weights: pd.Series) -> float:
    block = scores[[item.column for item in items]]
    values = block.to_numpy(dtype=float)
    w = np.repeat(weights.to_numpy(dtype=float)[:, None], values.shape[1], axis=1)
    mask = ~np.isnan(values)
    return float(scoring.product_round((values[mask] * w[mask]).sum() / w[mask].sum()))


def talis_report(root: Path, rng: np.random.Generator) -> Dict[str, object]:
    frame = talis.load_israel(root)
    scores = score_frame(frame, talis.ITEMS)
    groups = items_by_dimension(talis.ITEMS)

    national = {}
    for dimension in DIMENSION_IDS:
        items = groups[dimension]
        answered = scores[[i.column for i in items]].notna().any(axis=1)
        unweighted = stone_score(scores, items)
        weighted = _weighted_stone(scores[answered], items, frame.loc[answered, "TCHWGT"])
        national[dimension] = {
            "teachers": int(answered.sum()),
            "items": len(items),
            "score": unweighted,
            "status": status_for(unweighted),
            "weightedScore": weighted,
            "weightedStatus": status_for(weighted),
        }

    # Every school as a round: its sampled teachers who answered the stone.
    schools: Dict[str, List[float]] = {dimension: [] for dimension in DIMENSION_IDS}
    per_school_status: Dict[float, Dict[str, str]] = {}
    for school, rows in frame.groupby("IDSCHOOL").groups.items():
        for dimension in DIMENSION_IDS:
            items = groups[dimension]
            block = scores.loc[rows, [i.column for i in items]]
            answered = block.notna().any(axis=1).sum()
            if answered < THRESHOLD:
                continue
            value = stone_score(block, items)
            schools[dimension].append(value)
            per_school_status.setdefault(school, {})[dimension] = status_for(value)

    school_distribution = {}
    for dimension, values in schools.items():
        array = np.array(values)
        statuses = [status_for(v) for v in array]
        school_distribution[dimension] = {
            "schools": len(array),
            "p10": round(float(np.percentile(array, 10)), 1),
            "median": float(np.median(array)),
            "p90": round(float(np.percentile(array, 90)), 1),
            # Not a proposal: how much the green share depends on where its
            # lower edge sits, so a methodologist can see the stakes of 75.
            "atLeast70": round(float(np.mean(array >= 70)), 3),
            "atLeast80": round(float(np.mean(array >= 80)), 3),
            "below50": round(float(np.mean(array < 50)), 3),
            "min": float(array.min()),
            "max": float(array.max()),
            "green": round(statuses.count("green") / len(statuses), 3),
            "yellow": round(statuses.count("yellow") / len(statuses), 3),
            "red": round(statuses.count("red") / len(statuses), 3),
        }

    # Schools where all four fully-administered stones could be shown: how
    # many of those four are green. The rotated stones rest on too few
    # teachers per school to count alongside them.
    full_blocks = [
        d for d in DIMENSION_IDS if school_distribution[d]["schools"] >= 150
    ]
    green_counts = [
        sum(statuses.get(d) == "green" for d in full_blocks)
        for statuses in per_school_status.values()
        if all(d in statuses for d in full_blocks)
    ]
    green_count_shares = {
        str(k): round(green_counts.count(k) / len(green_counts), 3)
        for k in range(len(full_blocks) + 1)
    }

    respondent = noise.respondent_means(scores, groups)
    icc = {
        dimension: noise.between_group_share(respondent[dimension], frame["IDSCHOOL"])
        for dimension in DIMENSION_IDS
    }
    by_language = {}
    for code, name in ((16.0, "hebrew"), (53.0, "arabic")):
        subset = frame["IDLANG_TQ"] == code
        by_language[name] = {
            "teachers": int(subset.sum()),
            "scores": {
                dimension: stone_score(scores[subset], groups[dimension])
                for dimension in DIMENSION_IDS
            },
        }

    within = noise.within_school_rounds(
        scores, groups, frame["IDSCHOOL"], fraction=0.7, repetitions=200,
        rng=rng, minimum=THRESHOLD,
    )
    independent = noise.independent_groups(scores, groups, GROUP_SIZES, REPETITIONS, rng)

    return {
        "source": "TALIS 2024, Israel, ISCED 2 teachers",
        "teachers": len(frame),
        "schools": int(frame["IDSCHOOL"].nunique()),
        "proxyDimensions": talis.PROXY_DIMENSIONS,
        "national": national,
        "schoolDistribution": school_distribution,
        "fullyAdministeredStones": full_blocks,
        "greenStonesPerSchool": {"schools": len(green_counts), "shares": green_count_shares},
        "betweenSchoolShare": icc,
        "byQuestionnaireLanguage": by_language,
        "withinSchoolRounds": within,
        "independentGroups": independent,
    }


def tows_report(root: Path, rng: np.random.Generator) -> Dict[str, object]:
    waves = {}
    for wave in tows.WAVES:
        frame, labels = tows.load_wave(root, wave)
        items = tows.available_items(frame, labels)
        scores = score_frame(frame, items)
        groups = items_by_dimension(items)
        waves[wave] = {
            "teachers": len(frame),
            "scores": {d: stone_score(scores, groups[d]) for d in DIMENSION_IDS if d in groups},
        }

    frame, labels = tows.load_wave(root, tows.REFERENCE_WAVE)
    items = tows.available_items(frame, labels)
    scores = score_frame(frame, items)
    groups = items_by_dimension(items)
    respondent = noise.respondent_means(scores, groups)
    respondent_bands = {
        d: {
            status: round(float(np.mean([status_for(v) == status for v in respondent[d].dropna()])), 3)
            for status in ("green", "yellow", "red")
        }
        for d in groups
    }
    return {
        "source": "Teachers' Occupational Wellbeing Study, Finland, 2020-2022",
        "referenceWave": tows.REFERENCE_WAVE,
        "thinDimensions": tows.THIN_DIMENSIONS,
        "waves": waves,
        "respondentBands": respondent_bands,
        "independentGroups": noise.independent_groups(scores, groups, GROUP_SIZES, REPETITIONS, rng),
        "sameStaffRounds": noise.same_staff_rounds(
            scores, groups, STAFF, ROUND_RESPONDENTS, REPETITIONS, rng
        ),
    }


def _table(header: List[str], rows: List[List[object]]) -> str:
    lines = ["| " + " | ".join(header) + " |", "|" + "---|" * len(header)]
    lines += ["| " + " | ".join(str(cell) for cell in row) + " |" for row in rows]
    return "\n".join(lines)


def markdown(report: Dict[str, object]) -> str:
    t = report["talis"]
    w = report["tows"]
    out = []
    out.append("## TALIS 2024 Israel — national stone scores")
    out.append(_table(
        ["stone", "teachers", "items", "score", "weighted", "status"],
        [[d, v["teachers"], v["items"], v["score"], v["weightedScore"], v["weightedStatus"]]
         for d, v in t["national"].items()],
    ))
    out.append("## TALIS 2024 Israel — schools as rounds (n ≥ 10 per stone)")
    out.append(_table(
        ["stone", "schools", "p10", "median", "p90", "green", "yellow", "red", "≥70", "≥80"],
        [[d, v["schools"], v["p10"], v["median"], v["p90"], v["green"], v["yellow"], v["red"],
          v["atLeast70"], v["atLeast80"]]
         for d, v in t["schoolDistribution"].items()],
    ))
    out.append(
        f"Green stones per school among {t['fullyAdministeredStones']} "
        f"({t['greenStonesPerSchool']['schools']} schools): {t['greenStonesPerSchool']['shares']}"
    )
    out.append("## Between-school share of variance (ICC1)")
    out.append(_table(["stone", "icc"], [[d, v] for d, v in t["betweenSchoolShare"].items()]))
    out.append("## By questionnaire language")
    out.append(_table(
        ["stone"] + list(t["byQuestionnaireLanguage"]),
        [[d] + [t["byQuestionnaireLanguage"][k]["scores"][d] for k in t["byQuestionnaireLanguage"]]
         for d in DIMENSION_IDS],
    ))
    out.append("## TOWS Finland — population stone score per wave")
    waves = w["waves"]
    out.append(_table(
        ["stone"] + list(waves),
        [[d] + [waves[x]["scores"].get(d, "—") for x in waves] for d in DIMENSION_IDS],
    ))
    for name, block in (("TALIS independent groups", t["independentGroups"]),
                        ("TOWS independent groups", w["independentGroups"]),
                        ("TOWS same staff of 30, two rounds", w["sameStaffRounds"])):
        out.append(f"## {name}: sd / |Δ| p95 / status flip rate")
        sizes = list(block)
        out.append(_table(
            ["stone"] + [f"n={s}" for s in sizes],
            [[d] + [f"{block[s][d]['sd']} / {block[s][d]['deltaP95']:.0f} / {block[s][d]['statusFlipRate']}"
                    for s in sizes] for d in block[sizes[0]]],
        ))
    out.append("## TALIS real schools, two rounds of 70 % of the same teachers")
    out.append(_table(
        ["stone", "schools", "median staff", "|Δ| median", "|Δ| p95", "flip rate"],
        [[d, v["schools"], v["medianStaff"], v["deltaMedian"], v["deltaP95"], v["statusFlipRate"]]
         for d, v in t["withinSchoolRounds"].items()],
    ))
    return "\n\n".join(out)


def main(argv: List[str]) -> None:
    if len(argv) < 2:
        sys.exit("usage: analyze.py <download-directory> [--json]")
    root = Path(argv[1])
    rng = np.random.default_rng(SEED)
    report = {
        "bands": scoring.BANDS,
        "seed": SEED,
        "repetitions": REPETITIONS,
        "talis": talis_report(root / "talis2024", rng),
        "tows": tows_report(root / "tows", rng),
    }
    if "--json" in argv:
        print(json.dumps(report, indent=2, ensure_ascii=False, default=str))
    else:
        print(markdown(report))


if __name__ == "__main__":
    main(sys.argv)
