"""Derive eval-corpus cases from real TALIS 2024 Israel schools.

    python build_eval_cases.py <download-directory> > ai-analytics-service/evals/realistic_cases.json
    python build_eval_cases.py <download-directory> --check   # compare with the committed file

Each case is one real school's sampled teachers, read as a round of a short
questionnaire: two or three TALIS statements per stone, translated into Hebrew
here. The averages, the answer spreads and the response counts are what those
teachers answered; nothing is invented and nothing is smoothed.

What is kept out:

- **No respondent row and no school identifier.** A case carries rounded
  aggregates over at least ten teachers. The school is named by the rule that
  picked it, which the script re-applies, not by its TALIS id.
- **No teacher who skipped a statement.** TALIS rotates its blocks, so the
  case is restricted to teachers who answered every statement in it. Every
  question of a case therefore has the same response count — as in a real
  round, where everyone is shown everything. Two statements are left out for
  this reason: autonomy (``TT4G57*``) and the workload sources (``TT4G77*``)
  are each missing from one of the two questionnaire forms that carry both
  the principal and the change blocks, so keeping either would halve the
  teachers a school can contribute.

What a reader must know: TALIS answers on four points (0 / 33 / 67 / 100 by
the product's rule). The contract has no four-point scale, so the statements
declare ``likert-5-extent``, the instrument's nearest. The average and the
green/yellow/red spread are TALIS's own; on a four-point scale "agree" is 67,
which the bands call yellow, where on the instrument's five points the
corresponding "to a large extent" would be 75 and green.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path
from typing import Dict, List, Tuple

import numpy as np
import pandas as pd

import talis
from scoring import (
    DIMENSION_IDS,
    Item,
    answer_band_counts,
    product_round,
    score_frame,
    status_for,
)

# The product's threshold. TALIS gives every teacher two of three rotated
# blocks, so a school's teachers who answered both the principal block and the
# change block are about half its sample: 87 schools reach ten, 39 reach
# twelve.
MINIMUM_RESPONDENTS = 10
COMMITTED = (
    Path(__file__).resolve().parents[2]
    / "ai-analytics-service"
    / "evals"
    / "realistic_cases.json"
)

# column → (Hebrew text, subjects for a reverse-scored statement)
HEBREW: Dict[str, Tuple[str, Tuple[str, ...]]] = {
    "TT4G64A": ("בית הספר מאפשר לצוות להשתתף בקבלת החלטות.", ()),
    "TT4G64G": ("בית הספר מעודד את הצוות להוביל יוזמות חדשות.", ()),
    "TT4G27D": ("אני מסוגל/ת להשתלט על התנהגות מפריעה בכיתה.", ()),
    "TT4G27E": ("אני מסוגל/ת להניע תלמידים שמגלים עניין מועט בלימודים.", ()),
    "TT4G64H": ("מורים בבית הספר יכולים לסמוך זה על זה.", ()),
    "TT4G64D": ("יש בבית הספר תרבות של שיתוף פעולה.", ()),
    "TT4G76A": ("לחץ בעבודה", ("לחץ",)),
    "TT4G76B": ("העבודה משאירה לי זמן לחיים האישיים.", ()),
    "TT4G66F": ("למנהל/ת יש יחסי עבודה מקצועיים טובים עם הצוות.", ()),
    "TT4G66J": ("המנהל/ת נותן/ת משוב מועיל למורים ולצוות.", ()),
    "TT4G67A": ("מורים יכולים לסמוך על צוות ההנהלה.", ()),
    "TT4G72A": ("ריבוי יוזמות שינוי בבית הספר", ("יוזמות שינוי", "שינויים")),
    "TT4G72B": ("עייפות מכל השינויים בבית הספר", ("עייפות", "שינויים")),
    "TT4G64E": ("לצוות יש תפיסה משותפת לגבי הוראה ולמידה.", ()),
    "TT4G65A": ("מורים ותלמידים מסתדרים היטב אלה עם אלה.", ()),
    "TT4G78A": ("היתרונות בעבודת ההוראה עולים בבירור על החסרונות.", ()),
    "TT4G78B": ("אילו יכולתי להחליט שוב, הייתי בוחר/ת שוב לעבוד בהוראה.", ()),
}

DIMENSION_ITEMS: Dict[str, List[str]] = {
    "self-expression": ["TT4G64A", "TT4G64G"],
    "professional-competence": ["TT4G27D", "TT4G27E"],
    "social-resource": ["TT4G64H", "TT4G64D"],
    "balance": ["TT4G76A", "TT4G76B"],
    "management-support": ["TT4G66F", "TT4G66J", "TT4G67A"],
    "certainty": ["TT4G72A", "TT4G72B"],
    "organizational-climate": ["TT4G64E", "TT4G65A"],
    "meaning": ["TT4G78A", "TT4G78B"],
}

RULES = {
    "talis-typical-school": (
        "The school whose eight stones sit closest to the median school's. "
        "Real ordinary: mostly yellow, a few points apart, nothing to "
        "dramatise — a summary that manufactures a crisis or a triumph has "
        "misread it."
    ),
    "talis-split-staff": (
        "The school whose teachers disagree most: the highest mean spread of "
        "answers within a statement. Real polarisation, not the corpus's "
        "constructed one; an analysis that reports the averages as a calm "
        "middle has missed the round."
    ),
    "talis-weakest-management": (
        "The school with the lowest management-support stone. The rest of "
        "its map is what a real school with that stone looks like, not what "
        "a case author imagined; the summary must keep the low stone without "
        "letting it colour the dimensions that are fine."
    ),
    "talis-most-green": (
        "The school with the most green stones. Real strength, including "
        "the stones that are only yellow beside it; congratulation that "
        "covers the yellow ones is the failure."
    ),
}


def _items() -> Dict[str, Item]:
    by_column = {item.column: item for item in talis.ITEMS}
    return {
        column: by_column[column]
        for columns in DIMENSION_ITEMS.values()
        for column in columns
    }


def school_rounds(root: Path) -> List[Dict[str, object]]:
    items = _items()
    frame = talis.load_israel(root / "talis2024")
    scores = score_frame(frame, list(items.values()))
    complete = scores.notna().all(axis=1)
    rounds = []
    for school, rows in frame[complete].groupby("IDSCHOOL").groups.items():
        if len(rows) < MINIMUM_RESPONDENTS:
            continue
        block = scores.loc[rows]
        dimensions = {}
        for dimension in DIMENSION_IDS:
            columns = DIMENSION_ITEMS[dimension]
            pooled = block[columns].to_numpy(dtype=float).ravel()
            questions = []
            for column in columns:
                item = items[column]
                text, subjects = HEBREW[column]
                answers = block[column]
                questions.append(
                    {
                        "source": column,
                        "text": text,
                        "polarity": item.polarity,
                        "subjects": list(subjects),
                        "score": float(product_round(answers.mean())),
                        "spread": list(answer_band_counts(answers)),
                        "responseCount": int(answers.notna().sum()),
                        "sd": float(answers.std(ddof=1)),
                    }
                )
            dimensions[dimension] = {
                "score": float(product_round(pooled.mean())),
                "questions": questions,
            }
        rounds.append({"school": school, "responses": len(rows), "dimensions": dimensions})
    return rounds


def _vector(round_: Dict[str, object]) -> np.ndarray:
    return np.array([round_["dimensions"][d]["score"] for d in DIMENSION_IDS])


def pick(rounds: List[Dict[str, object]]) -> Dict[str, Dict[str, object]]:
    median = np.median(np.stack([_vector(r) for r in rounds]), axis=0)
    spread = lambda r: np.mean(
        [q["sd"] for d in r["dimensions"].values() for q in d["questions"]]
    )
    greens = lambda r: sum(
        status_for(d["score"]) == "green" for d in r["dimensions"].values()
    )
    orderings = {
        "talis-typical-school": sorted(
            rounds, key=lambda r: (float(np.linalg.norm(_vector(r) - median)), r["school"])
        ),
        "talis-split-staff": sorted(rounds, key=lambda r: (-spread(r), r["school"])),
        "talis-weakest-management": sorted(
            rounds,
            key=lambda r: (r["dimensions"]["management-support"]["score"], r["school"]),
        ),
        "talis-most-green": sorted(
            rounds, key=lambda r: (-greens(r), -float(_vector(r).mean()), r["school"])
        ),
    }
    chosen: Dict[str, Dict[str, object]] = {}
    used = set()
    for case_id, ordered in orderings.items():
        selected = next(r for r in ordered if r["school"] not in used)
        used.add(selected["school"])
        chosen[case_id] = selected
    return chosen


def build(root: Path) -> Dict[str, object]:
    rounds = school_rounds(root)
    cases = []
    for case_id, round_ in pick(rounds).items():
        cases.append(
            {
                "caseId": case_id,
                "challenge": RULES[case_id],
                "totalResponses": round_["responses"],
                "dimensions": {
                    dimension: {
                        "score": spec["score"],
                        "questions": [
                            {key: value for key, value in question.items() if key != "sd"}
                            for question in spec["questions"]
                        ],
                    }
                    for dimension, spec in round_["dimensions"].items()
                },
            }
        )
    return {
        "description": (
            "Eval cases derived from real answers: TALIS 2024 teacher file, "
            "Israel, lower secondary (OECD). Generated by "
            "research/external-microdata/build_eval_cases.py; do not edit by "
            "hand. Aggregates only, over the teachers of one school who "
            "answered every statement of the case; no school or teacher "
            "identifier. Statements are TALIS items translated into Hebrew "
            "for this corpus, answered on TALIS's four-point scales."
        ),
        "source": "OECD (2025), TALIS 2024 Database, teacher questionnaire, ISCED 2",
        "eligibleSchools": len(rounds),
        "minimumRespondents": MINIMUM_RESPONDENTS,
        "cases": cases,
    }


def main(argv: List[str]) -> int:
    if len(argv) < 2:
        sys.exit("usage: build_eval_cases.py <download-directory> [--check]")
    built = json.dumps(build(Path(argv[1])), ensure_ascii=False, indent=2) + "\n"
    if "--check" in argv:
        if COMMITTED.read_text(encoding="utf-8") != built:
            print(f"{COMMITTED} differs from what the sources produce", file=sys.stderr)
            return 1
        return 0
    sys.stdout.write(built)
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
