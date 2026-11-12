"""TALIS 2024, Israel, lower secondary — placed on the eight stones.

Source: OECD TALIS 2024 public-use teacher file without the ESE module
(``btgintt4.sav`` inside ``TALIS2024_teachers_NoESE_SPSS.zip``), rows with
``CNTRY == "ISR"``. 3 227 teachers in 196 schools, about sixteen sampled per
school: the scale of one Shalomut round.

Two properties of the file shape everything computed from it:

- **The blocks rotate.** Teachers were given different subsets of the
  questionnaire, and no Israeli teacher answered every block used below; the
  principal, change-management, autonomy and workload-source blocks reached
  about 60 % of teachers. Stones are therefore computed from the teachers who
  answered that stone's items, and per-school numbers rest on fewer people
  than the school's sample.
- **Every scale here has four points**, scored 0 / 33 / 67 / 100 by the
  product's rule. The research instrument answers on five and seven, so a
  four-point mean is not interchangeable with one of the instrument's: a
  four-point agreement scale has no midpoint, and "agree" alone already scores
  67. That is a reason to read the band shares below as indicative.

Placement is this repository's judgement, item text against dimension
description. Three stones are proxies and are labelled so:

- ``certainty`` ("ודאות בסביבת עבודה") rests on TALIS's change-management
  block — too many initiatives, a wish for stability — which is uncertainty in
  the work environment, not the employment security the instrument asks about.
- ``organizational-climate`` in the product is about an organisation that
  looks after its staff's wellbeing. TALIS has no such item; shared beliefs,
  consistent rules and teacher–student relations are what it has.
- ``meaning`` rests on two job-satisfaction items, which are close to but not
  the same as meaning.

Weights: the product does not weight respondents, so school-level numbers are
unweighted. The national figures are given both ways.
"""

from __future__ import annotations

from pathlib import Path
from typing import List

import pandas as pd
import pyreadstat

from scoring import Item

TEACHER_FILE = "btgintt4.sav"
COUNTRY = "ISR"


def _four(column: str, dimension: str, polarity: str, text: str) -> Item:
    # Codes 1–4; 8 "not administered" and 9 "omitted" fall outside and are
    # treated as no answer by ``scoring.score_answers``.
    return Item(column, dimension, polarity, 1, 4, text)


ITEMS: List[Item] = [
    # self-expression — voice in the school and autonomy in one's own class.
    _four("TT4G64A", "self-expression", "positive",
          "School provides staff opportunities to participate in school decisions"),
    _four("TT4G64G", "self-expression", "positive",
          "This school encourages staff to lead new initiatives"),
    *[
        _four(f"TT4G57{letter}", "self-expression", "positive", f"Autonomy in teaching: {text}")
        for letter, text in (
            ("A", "implementing the curriculum in a flexible way"),
            ("B", "selecting teaching methods and strategies"),
            ("C", "choosing assessment activities"),
            ("D", "selecting learning objectives"),
            ("E", "designing and preparing lessons"),
        )
    ],
    # professional-competence — teaching self-efficacy.
    *[
        _four(f"TT4G27{letter}", "professional-competence", "positive",
              f"Self-efficacy: {text}")
        for letter, text in (
            ("A", "get students to believe they can do well in school work"),
            ("B", "help students value learning"),
            ("C", "craft good questions for students"),
            ("D", "control disruptive behaviour in the classroom"),
            ("E", "motivate students who show low interest in school work"),
            ("F", "make my expectations about student behaviour clear"),
            ("G", "help students think critically"),
            ("H", "get students to follow classroom rules"),
            ("I", "calm a student who is disruptive or noisy"),
            ("J", "use a variety of assessment strategies"),
            ("K", "provide an alternative explanation when students are confused"),
            ("L", "vary instructional strategies in my classroom"),
            ("N", "help every student progress"),
            ("O", "reduce achievement gaps among students"),
            ("P", "support students' social and emotional learning"),
        )
    ],
    # social-resource — colleagues.
    _four("TT4G64H", "social-resource", "positive", "Teachers can rely on each other"),
    _four("TT4G64D", "social-resource", "positive", "There is a collaborative school culture"),
    _four("TT4G64J", "social-resource", "positive",
          "Teachers initiate and lead collaborative activities"),
    # balance — load, stress and time for a life.
    _four("TT4G76A", "balance", "negative", "I experience stress in my work"),
    _four("TT4G76B", "balance", "positive", "My job leaves me time for my personal life"),
    _four("TT4G76C", "balance", "negative", "My job negatively impacts my mental health"),
    _four("TT4G76D", "balance", "negative", "My job negatively impacts my physical health"),
    *[
        _four(f"TT4G77{letter}", "balance", "negative", f"Source of stress: {text}")
        for letter, text in (
            ("A", "having too much lesson preparation"),
            ("B", "having too many lessons to teach"),
            ("C", "having too much marking"),
            ("D", "having too much administrative work to do"),
            ("E", "having extra duties due to absent teachers"),
        )
    ],
    # management-support — the principal and the management team.
    *[
        _four(f"TT4G66{letter}", "management-support", "positive", f"Principal: {text}")
        for letter, text in (
            ("A", "has a clear vision for this school"),
            ("B", "encourages co-operation among teachers"),
            ("E", "encourages all staff to have a say on important decisions"),
            ("F", "has good professional relationships with staff"),
            ("J", "provides useful feedback to teachers and staff"),
        )
    ],
    _four("TT4G67A", "management-support", "positive",
          "Teachers can rely on the school management team"),
    _four("TT4G67B", "management-support", "positive",
          "The principal has confidence in the expertise of the teachers"),
    # certainty — PROXY: stability of the work environment.
    *[
        _four(f"TT4G72{letter}", "certainty", "negative", f"Change: {text}")
        for letter, text in (
            ("A", "too many change initiatives are introduced at this school"),
            ("B", "I am tired of all the changes in this school"),
            ("C", "we are asked to change too many things in this school"),
            ("D", "it feels like we are always being asked to change something"),
            ("E", "I would like to see a period of stability before we change anything else"),
            ("F", "I am asked to implement change initiatives without the necessary resources"),
        )
    ],
    # organizational-climate — PROXY: shared norms and relations.
    _four("TT4G64E", "organizational-climate", "positive",
          "The school staff share a common set of beliefs about teaching and learning"),
    _four("TT4G64F", "organizational-climate", "positive",
          "The school staff enforces rules for student behaviour consistently"),
    _four("TT4G65A", "organizational-climate", "positive",
          "Teachers and students usually get on well with each other"),
    _four("TT4G65B", "organizational-climate", "positive",
          "Most teachers believe that the students' well-being is important"),
    # meaning — PROXY: job satisfaction.
    _four("TT4G78A", "meaning", "positive",
          "The advantages of being a teacher clearly outweigh the disadvantages"),
    _four("TT4G78B", "meaning", "positive",
          "If I could decide again, I would still choose to work as a teacher"),
]

PROXY_DIMENSIONS = {
    "certainty": "change-management block: stability of the environment, not job security",
    "organizational-climate": "shared norms and teacher–student relations; no staff-wellbeing item",
    "meaning": "two job-satisfaction items",
}

ID_COLUMNS = ["CNTRY", "IDSCHOOL", "IDTEACH", "IDLANG_TQ", "TCHWGT"]


# What code 1 is called on every scale used here. The file is international
# and its coding is uniform, but the Finnish source turned out not to be, so
# the direction is checked rather than trusted.
LOW_END_ANCHORS = {"Not at all", "Strongly disagree", "No autonomy"}


def load_israel(root: Path) -> pd.DataFrame:
    path = root / "x" / TEACHER_FILE
    _, meta = pyreadstat.read_sav(str(path), metadataonly=True)
    for item in ITEMS:
        first = (meta.variable_value_labels.get(item.column) or {}).get(float(item.low))
        if first not in LOW_END_ANCHORS:
            raise ValueError(f"{item.column}: code {item.low} is {first!r}, not a low anchor")
    wanted = [column for column in ID_COLUMNS if column in meta.column_names]
    wanted += [item.column for item in ITEMS]
    frame, _ = pyreadstat.read_sav(str(path), usecols=wanted)
    return frame[frame["CNTRY"] == COUNTRY].reset_index(drop=True)
