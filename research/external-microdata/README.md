# External microdata

Openly licensed, respondent-level survey files, read through the product's own
scoring rule to answer questions the repository could otherwise answer only
from memory or from invented numbers. The findings, and what they do and do not
license, are in
[`docs/external-microdata-findings-2026-11-12.md`](../../docs/external-microdata-findings-2026-11-12.md).
Read that first; this file is about running the code.

Nothing here is imported by Core or the AI service, nothing here runs in CI,
and **no raw microdata is committed** — only this code and the rounded,
aggregate numbers it prints.

## Sources

| Source | Who | Licence | Where |
| --- | --- | --- | --- |
| TALIS 2024 teacher file (no ESE), Israel subsample | Lower-secondary teachers, school-clustered sample | OECD public-use file; cite OECD TALIS 2024 | `https://webfs.oecd.org/talis/2024/core/TALIS2024_teachers_NoESE_SPSS.zip` |
| The Teachers' Occupational Wellbeing Study, six waves 2020–2022 | Finnish teachers, convenience sample, no school identifier | CC BY 4.0 | Zenodo record `22081410` |

## Running it

The code needs `pandas`, `numpy` and `pyreadstat`, none of which the AI service
depends on, so it runs in its own virtualenv rather than the service's:

```bash
python3 -m venv /tmp/microdata-venv
/tmp/microdata-venv/bin/pip install -r research/external-microdata/requirements.txt

# downloads land outside the repository; the scripts take the directory
/tmp/microdata-venv/bin/python research/external-microdata/fetch.py /tmp/microdata
/tmp/microdata-venv/bin/python research/external-microdata/analyze.py /tmp/microdata
```

`analyze.py` is deterministic: one fixed seed, so the same files give the same
report. `--json` writes the full report instead of the Markdown tables.

## Files

- `scoring.py` — the product's normalisation, pooling and bands, restated with
  the file and function each rule mirrors.
- `tows.py`, `talis.py` — which source item sits on which of the eight stones,
  with which polarity. The placement is a judgement and says so.
- `noise.py` — resampling: two independent groups, and two rounds drawn from
  one staff.
- `analyze.py` — the report the findings document quotes.
- `build_eval_cases.py` — derives the realistic eval cases in
  `ai-analytics-service/evals/realistic_cases.json` from TALIS schools.
