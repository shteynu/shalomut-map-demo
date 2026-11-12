"""How much a stone moves when only a few people answer.

Every function here takes normalised scores (``scoring.score_frame``) and the
items of each dimension, and computes stone scores the product's way — pooled
and rounded — for groups drawn from the rows it is given. Nothing assumes a
distribution: groups are drawn from real respondents.

Two designs, because they answer different questions:

- ``independent_groups`` draws two unrelated groups of ``n`` from a large
  population. It is the noise between two *different* schools that are alike
  on average, and an upper bound on the noise between two rounds of one.
- ``same_staff_rounds`` builds a staff of ``staff`` people once, then draws
  two rounds of ``respondents`` each from that same staff with nothing
  changed. It is the noise a principal actually sees between rounds: the same
  people, answering the same way, but not all of them, and not the same ones
  each time.
"""

from __future__ import annotations

from typing import Dict, List, Sequence

import numpy as np
import pandas as pd

from scoring import BANDS, Item, product_round, status_for


def _stone_score(block: np.ndarray) -> float:
    values = block.ravel()
    values = values[~np.isnan(values)]
    return float(product_round(values.mean())) if values.size else np.nan


def _prepare(scores: pd.DataFrame, groups: Dict[str, List[Item]]):
    """Each dimension's answer block, restricted to the people who answered it.

    Groups are drawn per dimension, not once for the whole questionnaire. In
    the product every respondent sees every statement, but TALIS 2024 rotates
    its blocks — no Israeli teacher answered all of them — and a group drawn
    across all dimensions would then hold nobody. Drawing per dimension from
    those who answered keeps ``n`` the number of people behind the stone, which
    is the number the threshold is about. Nothing here combines dimensions, so
    nothing is lost by it.
    """
    blocks = {}
    for dimension, items in groups.items():
        block = scores[[item.column for item in items]].to_numpy(dtype=float)
        answered = ~np.all(np.isnan(block), axis=1)
        blocks[dimension] = block[answered]
    return blocks


def _band_shares(values: np.ndarray) -> Dict[str, float]:
    statuses = [status_for(value) for value in values if not np.isnan(value)]
    total = len(statuses) or 1
    return {status: round(statuses.count(status) / total, 3) for status, _, _ in BANDS}


def _summary(first: np.ndarray, second: np.ndarray) -> Dict[str, object]:
    delta = np.abs(first - second)
    flips = np.mean(
        [status_for(a) != status_for(b) for a, b in zip(first, second)]
    )
    return {
        "mean": round(float(np.mean(first)), 1),
        "sd": round(float(np.std(first, ddof=1)), 1),
        "p05": float(np.percentile(first, 5)),
        "p95": float(np.percentile(first, 95)),
        "bandShares": _band_shares(first),
        "deltaMedian": float(np.median(delta)),
        "deltaP90": float(np.percentile(delta, 90)),
        "deltaP95": float(np.percentile(delta, 95)),
        "statusFlipRate": round(float(flips), 3),
    }


def independent_groups(
    scores: pd.DataFrame,
    groups: Dict[str, List[Item]],
    sizes: Sequence[int],
    repetitions: int,
    rng: np.random.Generator,
) -> Dict[int, Dict[str, Dict[str, object]]]:
    blocks = _prepare(scores, groups)
    report: Dict[int, Dict[str, Dict[str, object]]] = {}
    for size in sizes:
        report[size] = {}
        for dimension, block in blocks.items():
            first, second = [], []
            for _ in range(repetitions):
                rows = rng.choice(len(block), size=2 * size, replace=False)
                first.append(_stone_score(block[rows[:size]]))
                second.append(_stone_score(block[rows[size:]]))
            report[size][dimension] = _summary(np.array(first), np.array(second))
    return report


def same_staff_rounds(
    scores: pd.DataFrame,
    groups: Dict[str, List[Item]],
    staff: int,
    respondents: Sequence[int],
    repetitions: int,
    rng: np.random.Generator,
) -> Dict[int, Dict[str, Dict[str, object]]]:
    blocks = _prepare(scores, groups)
    report: Dict[int, Dict[str, Dict[str, object]]] = {}
    for count in respondents:
        report[count] = {}
        for dimension, block in blocks.items():
            first, second = [], []
            for _ in range(repetitions):
                school = rng.choice(len(block), size=staff, replace=False)
                first.append(_stone_score(block[rng.choice(school, size=count, replace=False)]))
                second.append(_stone_score(block[rng.choice(school, size=count, replace=False)]))
            report[count][dimension] = _summary(np.array(first), np.array(second))
    return report


def within_school_rounds(
    scores: pd.DataFrame,
    groups: Dict[str, List[Item]],
    school_ids: pd.Series,
    fraction: float,
    repetitions: int,
    rng: np.random.Generator,
    minimum: int,
) -> Dict[str, Dict[str, object]]:
    """Two rounds drawn from one *real* school's teachers, nothing changed.

    The staff is the school's sampled teachers who answered the dimension;
    each round is ``fraction`` of them, at least ``minimum``. Schools whose
    rounds would fall below ``minimum`` are skipped, as the product would lock
    them. This keeps the real clustering — teachers who share a principal
    answer alike — that the population-wide draws above throw away.
    """
    report: Dict[str, Dict[str, object]] = {}
    ids = school_ids.to_numpy()
    for dimension, items in groups.items():
        block = scores[[item.column for item in items]].to_numpy(dtype=float)
        answered = ~np.all(np.isnan(block), axis=1)
        first, second, staff_sizes = [], [], []
        for school in np.unique(ids[answered]):
            rows = np.flatnonzero(answered & (ids == school))
            count = max(minimum, int(round(fraction * len(rows))))
            if count > len(rows):
                continue
            staff_sizes.append(len(rows))
            for _ in range(repetitions):
                first.append(_stone_score(block[rng.choice(rows, size=count, replace=False)]))
                second.append(_stone_score(block[rng.choice(rows, size=count, replace=False)]))
        if not first:
            continue
        summary = _summary(np.array(first), np.array(second))
        summary["schools"] = len(staff_sizes)
        summary["medianStaff"] = float(np.median(staff_sizes))
        report[dimension] = summary
    return report


def respondent_means(scores: pd.DataFrame, groups: Dict[str, List[Item]]) -> pd.DataFrame:
    """Each respondent's own mean per dimension — for describing people, not stones."""
    return pd.DataFrame(
        {
            dimension: scores[[item.column for item in items]].mean(axis=1)
            for dimension, items in groups.items()
        }
    )


def between_group_share(values: pd.Series, group_ids: pd.Series) -> float:
    """ICC(1) from a one-way ANOVA: the share of variance that sits between groups.

    Unequal group sizes use the usual adjusted ``n0``. A small share means
    schools differ little compared with how much teachers inside one school
    differ — the setting in which a ten-person average says the least.
    """
    frame = pd.DataFrame({"value": values, "group": group_ids}).dropna()
    sizes = frame.groupby("group")["value"].size()
    frame = frame[frame["group"].isin(sizes[sizes >= 2].index)]
    sizes = frame.groupby("group")["value"].size()
    groups_count = len(sizes)
    total = len(frame)
    grand = frame["value"].mean()
    means = frame.groupby("group")["value"].mean()
    ss_between = float((sizes * (means - grand) ** 2).sum())
    ss_within = float(
        ((frame["value"] - frame["group"].map(means)) ** 2).sum()
    )
    ms_between = ss_between / (groups_count - 1)
    ms_within = ss_within / (total - groups_count)
    n0 = (total - float((sizes**2).sum()) / total) / (groups_count - 1)
    variance_between = max((ms_between - ms_within) / n0, 0.0)
    return round(variance_between / (variance_between + ms_within), 3)
