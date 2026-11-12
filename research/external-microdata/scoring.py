"""The product's scoring rule, restated for answers that did not come from it.

Everything here mirrors code that already exists, and says where, so that a
number this directory produces means what a stone's number means:

- An answer on a k-point scale scores ``round(index / (k - 1) * 100)``, where
  ``index`` runs from 0 at the lowest anchor — ``evenlySpacedScores`` in
  ``src/lib/survey/answer-scales.ts``. The score is rounded per answer, because
  ``QuestionAnswer.score`` is an integer column.
- A ``negative`` statement scores as its own complement, ``100 - score``.
- A stone's score is the mean of every normalised answer in the dimension,
  pooled across respondents and statements, rounded — ``average`` over
  ``scoresForDimension`` in ``src/lib/services/analytics.service.ts``. It is
  not a mean of respondent means: a respondent who skipped a statement weighs
  less, exactly as in the product.
- The status comes from ``contracts/scoring-bands.json``, read here rather than
  retyped, so a retuned band retunes this analysis too.
"""

from __future__ import annotations

import json
import math
from dataclasses import dataclass
from pathlib import Path
from typing import Dict, Iterable, List, Sequence, Tuple

import numpy as np
import pandas as pd

REPO_ROOT = Path(__file__).resolve().parents[2]
BANDS_PATH = REPO_ROOT / "contracts" / "scoring-bands.json"
DIMENSIONS_PATH = REPO_ROOT / "contracts" / "wellbeing-dimensions.json"


def load_bands() -> List[Tuple[str, int, int]]:
    bands = json.loads(BANDS_PATH.read_text(encoding="utf-8"))["bands"]
    return [(band["status"], band["min"], band["max"]) for band in bands]


BANDS = load_bands()


def load_dimension_ids() -> List[str]:
    manifest = json.loads(DIMENSIONS_PATH.read_text(encoding="utf-8"))
    return [dimension["id"] for dimension in manifest["dimensions"]]


DIMENSION_IDS = load_dimension_ids()


def status_for(score: float) -> str:
    """The band an already-rounded score falls in."""
    rounded = int(round(score))
    for status, low, high in BANDS:
        if low <= rounded <= high:
            return status
    raise ValueError(f"score {score} is outside every band")


def product_round(value: float) -> int:
    """JavaScript's ``Math.round``: halves go up, never to even.

    Python's ``round`` sends 62.5 to 62; the product sends it to 63. On a
    seven-point scale that is the difference between two neighbouring scores,
    so the restatement uses the product's rule.
    """
    return int(math.floor(value + 0.5))


@dataclass(frozen=True)
class Item:
    """One source statement, placed on one of the eight dimensions.

    ``low`` and ``high`` are the codes of the scale's lowest and highest
    anchors as the source file stores them. ``reversed_codes`` marks a source
    that numbers its anchors from agreement downwards (``1 = to a very great
    extent``): the code is flipped before scoring so that index 0 is always the
    lowest anchor, which is what the product's scale order assumes.

    ``polarity`` is the product's: ``negative`` when a high answer is bad for
    the dimension — a demand, a symptom, a complaint.
    """

    column: str
    dimension: str
    polarity: str
    low: int
    high: int
    text: str
    reversed_codes: bool = False

    @property
    def points(self) -> int:
        return self.high - self.low + 1


def score_answers(values: pd.Series, item: Item) -> pd.Series:
    """Normalised 0–100 scores, polarity applied; NaN where there is no answer."""
    codes = pd.to_numeric(values, errors="coerce")
    valid = codes.between(item.low, item.high)
    codes = codes.where(valid)
    index = codes - item.low
    if item.reversed_codes:
        index = (item.points - 1) - index
    scores = (index / (item.points - 1) * 100).map(
        lambda value: product_round(value) if pd.notna(value) else np.nan
    )
    if item.polarity == "negative":
        scores = 100 - scores
    return scores


def score_frame(frame: pd.DataFrame, items: Sequence[Item]) -> pd.DataFrame:
    """One column of normalised scores per item, same index as ``frame``."""
    return pd.DataFrame(
        {item.column: score_answers(frame[item.column], item) for item in items},
        index=frame.index,
    )


def items_by_dimension(items: Iterable[Item]) -> Dict[str, List[Item]]:
    grouped: Dict[str, List[Item]] = {}
    for item in items:
        grouped.setdefault(item.dimension, []).append(item)
    return grouped


def stone_score(scores: pd.DataFrame, items: Sequence[Item]) -> float:
    """The product's stone score for the rows in ``scores``: pooled, rounded."""
    pooled = scores[[item.column for item in items]].to_numpy(dtype=float).ravel()
    pooled = pooled[~np.isnan(pooled)]
    if pooled.size == 0:
        return float("nan")
    return float(product_round(pooled.mean()))


def answer_band_counts(scores: pd.Series) -> Tuple[int, int, int]:
    """Green/yellow/red counts of single answers, as ``scoreDistribution`` has them."""
    counts = {"green": 0, "yellow": 0, "red": 0}
    for value in scores.dropna():
        counts[status_for(value)] += 1
    return counts["green"], counts["yellow"], counts["red"]
