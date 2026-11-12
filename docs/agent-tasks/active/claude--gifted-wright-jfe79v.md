# External microdata: band calibration, small-group noise, realistic eval cases

## Metadata

- Branch: `claude/gifted-wright-jfe79v`
- Base branch: `main`
- Base commit: `324e399`
- Current HEAD: the commit that adds this file (see `git log -1`)
- Status: delivered on the branch; not merged
- Last updated: 2026-11-12
- Last agent/tool: Claude Code (cloud session)

## Objective

Use openly licensed respondent-level survey microdata to answer three questions
the repository answered from memory or from invented data:

1. Where real staff answers sit against the absolute 75/50 bands once
   normalised the product's way (`methodologist-questions-analysis-2026-09-12.md`
   §3 point 3, marked "[по памяти агента]").
2. How much a stone moves at n = 10–30 and between two rounds of one staff.
3. Eval-corpus cases derived from real answers.

## User-visible outcome

`docs/external-microdata-findings-2026-11-12.md` (Russian, dated study) with
every number reproducible from `research/external-microdata/`; four realistic
cases in `ai-analytics-service/evals/realistic_cases.json` loaded beside the
nine synthetic ones.

## Scope

- TALIS 2024 teacher file, Israel (OECD public-use), and The Teachers'
  Occupational Wellbeing Study (Zenodo 22081410, CC BY 4.0).
- No raw microdata committed; only code and rounded aggregates over ≥ 10
  people, no school or teacher identifier.

## Non-goals

- No change to bands, threshold, contracts or any runtime path.
- No benchmark or norm shown to a manager.
- No provider run (no key in this session).

## Decisions made

- A personal cloud environment `shalomut-map-demo` was created with exactly
  `zenodo.org`, `webfs.oecd.org`, `www.oecd.org`, `gss.norc.org`, `www.opm.gov`
  allowed (user approved in session). The Default environment is unchanged.
- Research code lives in `research/external-microdata/` with its own
  `requirements.txt`: pandas/pyreadstat are not service dependencies and stay
  out of the service locks.
- Realistic cases declare `likert-5-extent` because the contract has no
  four-point scale; the averages/spreads are TALIS's four-point ones. Stated in
  the generator, the corpus loader and `evals/README.md`.
- Stones are computed per dimension from the people who answered it, because
  TALIS 2024 rotates blocks and no Israeli teacher answered all of them.

## Completed

- Downloads, item-to-stone placement (`talis.py`, `tows.py`), product scoring
  restated (`scoring.py`), resampling (`noise.py`), report (`analyze.py`),
  case generator with `--check` (`build_eval_cases.py`), `fetch.py`, README.
- `evals/corpus.py`: `ObservedQuestion`, `DimensionSpec.observed`,
  `SYNTHETIC_CASES`, `REALISTIC_CASES`, `load_realistic_cases`; synthetic cases
  unchanged. Six new tests in `tests/test_evals.py`.
- Findings document; `docs/README.md` entry; `evals/README.md` corpus section.
- Found and fixed during the work: TOWS spring 2020 codes `organisointi_*`
  in reverse; scale direction is now read from each wave's value labels, and
  TALIS labels are checked too.

## In progress

- Nothing.

## Remaining

- Owner questions in §"Вопросы владельцу" of the findings document.
- Optional: provider run of the realistic cases and a baseline report.

## Changed files

- `ai-analytics-service/evals/README.md`, `evals/corpus.py`,
  `evals/realistic_cases.json` (new), `tests/test_evals.py`
- `docs/README.md`, `docs/external-microdata-findings-2026-11-12.md` (new)
- `research/external-microdata/*` (new)
- this task file

## Verification evidence

### Passed

- `ai-analytics-service`: `.venv/bin/python -m pytest -q` — 663 passed
  (Python 3.13.18 local venv created per `docs/local-environment.md`).
- `tests/test_evals.py` — 97 passed, including the new realistic-case tests
  and contract parsing of all 13 cases.
- `npm run lint:skills`, `lint:doc-numbers`, `lint:audit-count`,
  `lint:interpreter`, `lint:python-deps`, `lint:gate-inventory`,
  `lint:literals`, `lint:fixtures` — all pass.
- `git diff --check` — clean.
- `build_eval_cases.py <data> --check` — committed JSON matches the sources.
- `analyze.py` re-run after the TOWS label fix: TALIS section byte-identical,
  TOWS spring 2020 `self-expression` 46 → 59, nothing else changed.

### Failed

- None.

### Blocked or not run

- Provider run of `evals.run_corpus` on the new cases: no provider key.
- `npm test`, `npm run typecheck`, `npm run build`: not run — no TypeScript or
  runtime file changed.
- Python 3.11 container check: not run — no dependency or runtime change.

### Environment

- Cloud container; analysis in a scratch venv with pandas 3.0.5, pyreadstat.

### Residual risk

- Item-to-stone placement and three TALIS proxy stones are judgement calls.
- TALIS four-point scales are not the instrument's five/seven points.

## Failed approaches

- `www.opm.gov/fevs/public-data-file/` answered 403 even with the host allowed;
  FEVS not used.
- First case generator required every statement including rotated autonomy and
  workload items: zero schools qualified. Those two items were dropped.

## Known risks

- Raw data must be re-downloaded to reproduce (`fetch.py`); hosts must be
  allowed in the environment.

## Approval gates

- None outstanding.

## Questions requiring an owner decision

- See the findings document, three questions at the end.

## Next concrete step

Owner reads `docs/external-microdata-findings-2026-11-12.md` and answers its
three questions; if question 3 is yes, run the corpus through the provider with
`--env-file ../.env` and commit a baseline under `evals/baselines/`.
