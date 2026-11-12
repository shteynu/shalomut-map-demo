"""The Teachers' Occupational Wellbeing Study (Finland), placed on the eight stones.

Source: Zenodo record 22081410, CC BY 4.0, Salmela-Aro et al. Six
cross-sectional waves, spring and autumn 2020–2022, each a separate file of
Finnish teachers. There is no school identifier in the open files, so this
source can say how teachers answer and how a group of ten of them scatters,
but not how schools differ — that is TALIS's job here.

The placement is this repository's, not the study's, and it is a proxy: the
items are the study's validated scales, the dimension each one is put on is a
judgement made by reading the item text against the dimension's description in
``contracts/wellbeing-dimensions.json``. Two dimensions are thin:

- ``certainty`` in the research instrument is about the future of one's
  employment. The study does not ask that; role clarity and clear objectives
  are the nearest it has, and they are a different construct. Numbers for this
  stone are reported and labelled, not trusted.
- ``organizational-climate`` rests on four items.

Codes: the direction of a scale is read from each wave's own value labels,
never assumed. ``oikeudenmukaisuus``, ``p__m__r_t`` and ``vastuu`` number their
anchors from "to a very great extent" down in every wave, and ``organisointi_*``
does the same in spring 2020 only — 1 is "always" there and "never" in every
later wave. Scoring that wave with the later coding put ``self-expression`` ten
points low, which is how this was found. ``orient`` refuses a label it does not
recognise rather than guess.
"""

from __future__ import annotations

from dataclasses import replace
from pathlib import Path
from typing import Dict, List, Tuple

import pandas as pd
import pyreadstat

from scoring import Item

WAVES = (
    "2020_Spring",
    "2020_Autumn",
    "2021_Spring",
    "2021_Autumn",
    "2022_Spring",
    "2022_Autumn",
)

# The richest wave: every scale below was asked in it.
REFERENCE_WAVE = "2022_Autumn"


def _agree7(column: str, dimension: str, polarity: str, text: str) -> Item:
    return Item(column, dimension, polarity, 1, 7, text)


def _agree6(column: str, dimension: str, polarity: str, text: str) -> Item:
    return Item(column, dimension, polarity, 1, 6, text)


def _five(column: str, dimension: str, polarity: str, text: str) -> Item:
    return Item(column, dimension, polarity, 1, 5, text)


ITEMS: List[Item] = [
    # self-expression — voice and influence over one's own work.
    _five("organisointi_1", "self-expression", "positive",
          "Do you have the possibility to influence matters related to your work?"),
    _five("organisointi_3", "self-expression", "positive",
          "Do you have the possibility to influence what you do at work?"),
    _agree7("kokemus_1", "self-expression", "positive",
            "I feel a sense of choice and freedom in the things I undertake"),
    _agree7("kokemus_7", "self-expression", "positive",
            "I feel that my decisions reflect what I really want"),
    _agree7("kokemus_10", "self-expression", "negative",
            "I feel forced to do many things I wouldn't choose to do"),
    # professional-competence — basic-needs competence items.
    _agree7("kokemus_3", "professional-competence", "positive",
            "I feel confident that I can do things well"),
    _agree7("kokemus_9", "professional-competence", "positive",
            "I feel capable at what I do"),
    _agree7("kokemus_14", "professional-competence", "positive",
            "I feel competent to achieve my goals"),
    _agree7("kokemus_21", "professional-competence", "positive",
            "I feel I can successfully complete difficult tasks"),
    _agree7("kokemus_6", "professional-competence", "negative",
            "I have serious doubts about whether I can do things well"),
    _agree7("kokemus_17", "professional-competence", "negative",
            "I feel insecure about my abilities"),
    _agree7("tbi_4", "professional-competence", "negative",
            "Difficult students make me question my abilities as a teacher."),
    # social-resource — relatedness at work.
    _agree7("kokemus_4", "social-resource", "positive",
            "I feel that the people I care about also care about me"),
    _agree7("kokemus_12", "social-resource", "positive",
            "I feel connected with people who care for me, and for whom I care"),
    _agree7("kokemus_24", "social-resource", "positive",
            "I experience a warm feeling with the people I spend time with"),
    _agree7("kokemus_2", "social-resource", "negative",
            "I feel excluded from the group I want to belong to"),
    _agree7("kokemus_22", "social-resource", "negative",
            "I feel the relationships I have are just superficial"),
    _agree7("tbi_3", "social-resource", "negative",
            "I often feel like an outsider in my work community."),
    # balance — load against recovery.
    _agree6("burnout_1", "balance", "negative", "I am snowed under with work."),
    _agree6("burnout_4", "balance", "negative",
            "I often sleep poorly because of the circumstances at work."),
    _agree6("burnout_10", "balance", "negative",
            "I was worried about work also in my spare time"),
    _agree6("burnout_13", "balance", "negative",
            "I constantly have bad conscience because my work forces me to "
            "neglect my close friends and relatives"),
    _agree7("kokemus_15", "balance", "negative", "I feel pressured to do too many things"),
    _five("recovery_2", "balance", "positive", "After the workday: I didn't think about work at all"),
    _five("recovery_3", "balance", "positive",
          "After the workday: I got a break from the demands of work"),
    _five("recovery_6", "balance", "positive", "After the workday: I took time for leisure"),
    # management-support — the principal.
    *[
        _agree7(f"rehtori_{n}", "management-support", "positive", f"My principal… {text}")
        for n, text in (
            (1, "is interested in my well-being"),
            (2, "shows that they understand my point of view"),
            (3, "ensures that work tasks match my skill level"),
            (5, "encourages me to take initiative"),
            (6, "notices my efforts and achievements"),
            (8, "explains the reasons when asking me to do something"),
        )
    ],
    # certainty — PROXY ONLY: clarity, not job security.
    _five("p__m__r_t", "certainty", "positive", "Does your work have clear objectives?"),
    _five("vastuu", "certainty", "positive",
          "Do you know exactly what belongs to your area of responsibility?"),
    # organizational-climate — fairness, safety, the community's ways.
    _five("oikeudenmukaisuus", "organizational-climate", "positive",
          "Are you treated fairly at your workplace?"),
    _agree7("kokemus_25", "organizational-climate", "positive",
            "I feel safe in the work community"),
    _agree7("tbi_1", "organizational-climate", "negative",
            "I am disappointed with how our teacher community handles shared matters."),
    _agree6("haasteet_3", "organizational-climate", "positive",
            "The goals and values prevailing in this workplace correspond well "
            "with my personal values"),
    # meaning.
    _five("merkitys_1", "meaning", "positive", "I have found a meaningful career."),
    _five("merkitys_3", "meaning", "positive",
          "I have a good sense of what makes my job meaningful."),
    _five("merkitys_4", "meaning", "positive",
          "I have discovered work that has a satisfying purpose."),
    _agree6("into_4", "meaning", "positive",
            "I find the work that I do full of meaning and purpose."),
    _agree6("burnout_6", "meaning", "negative", "I frequently question the value of my work."),
]

THIN_DIMENSIONS = {
    "certainty": "proxy: role clarity, not employment security",
}


# The label of the code a scale starts at, as the files spell it once line
# breaks are folded: an anchor at the low end of its scale, or at the high end.
LOW_END_ANCHORS = {
    "Vahvasti eri mieltä 1",
    "Täysin eri mieltä 1",
    "1 Täysin eri mieltä",
    "Ei koskaan tai tuskin koskaan",
    "Hyvin vähäisessä määrin",
    "1 Ei sovi minuun lainkaan",
}
HIGH_END_ANCHORS = {
    "Aina",
    "Erittäin suuressa määrin",
}


def _anchor(labels: Dict[float, str], code: int) -> str:
    return " ".join((labels.get(float(code)) or "").split())


def orient(item: Item, labels: Dict[float, str]) -> Item:
    """The item with its code direction taken from this wave's labels."""
    first = _anchor(labels, item.low)
    if first in LOW_END_ANCHORS:
        return replace(item, reversed_codes=False)
    if first in HIGH_END_ANCHORS:
        return replace(item, reversed_codes=True)
    raise ValueError(f"{item.column}: unrecognised first anchor {first!r}")


def load_wave(root: Path, wave: str) -> Tuple[pd.DataFrame, Dict[str, Dict[float, str]]]:
    frame, meta = pyreadstat.read_sav(str(root / "x" / wave / f"{wave}.sav"))
    return frame, meta.variable_value_labels


def available_items(
    frame: pd.DataFrame, labels: Dict[str, Dict[float, str]]
) -> List[Item]:
    """The items a wave asked, oriented by its labels: not every scale ran in every wave."""
    return [
        orient(item, labels.get(item.column, {}))
        for item in ITEMS
        if item.column in frame.columns and frame[item.column].notna().any()
    ]
