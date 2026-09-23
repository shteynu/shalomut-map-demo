# Research: could the product be a metrics engine — "give me the data, I compute the indicators"

## Metadata

- Branch: `claude/metrics-calculation-engine-i3optv`
- Base branch: `main`
- Base commit: `2835ccb`
- Current HEAD: the commit carrying this edit, second on top of `2835ccb`
  (`dcbb967` is the document, §1–§8)
- Status: research complete; committed and pushed on this branch for the
  owner to read. Not merged: the owner decides whether the branch lands
- Last updated: 2026-09-23
- Last agent/tool: Claude Code (Claude Fable 5.1)

## Objective

Answer the owner's question of 2026-09-23: what if the platform were an
engine that says "give me such data and I compute the indicators", indifferent
to whether the data came from surveys or anything else — how could that look,
and is it realistic.

## User-visible outcome

One dated, read-only research document under `docs/`, indexed in
`docs/README.md`, with the decision it raises listed in
`docs/open-decisions.md`. Nothing in the product changes.

## Context

- The calculation already lives in one pure function,
  `AnalyticsService.calculateDynamicRoundAnalytics(round, responses)`, with
  three ties to the round rather than to the survey: the round status through
  `isRoundCollecting`, the global eight dimensions, and a questionnaire parser
  that requires respondent-screen fields.
- `docs/organizational-domain-modules-research-2026-09-13.md` §10 priced the
  opposite direction — the product reading a client's systems — and its §2
  priced three shapes of "module". This research reuses its labels and probe
  style and answers a different question: the caller brings the data.
- ADR-022 and ADR-030 hold that a round publishes on exactly one basis of
  calculation and that the gate lives inside the calculation. A stateless
  engine cannot hold that promise, which is the load-bearing finding.

## Scope

- Read-only analysis of both runtimes at `2835ccb`, four executed probes
  against shipped code, one external analogue found by web search and
  labelled as such.
- The research document, its index entry and its open-decision entry.

## Non-goals

- No product, contract, schema, prompt or route change.
- No decision on behalf of the owner: three delivery shapes are priced, one
  is recommended, none is taken.

## Acceptance criteria

- Every code-level claim carries a `path:line` anchor on `2835ccb` or an
  executed probe; every external claim is labelled `[по исследованию]`.
- The document says plainly what an engine would need to be told, which of
  the current invariants it can and cannot keep, and what each delivery shape
  costs in trust rather than only in code.

## Relevant repository instructions

- `.agents/skills/shalomut-tracker/SKILL.md` — session start, task file.
- `.agents/skills/shalomut-map/SKILL.md` — canonical boundaries.
- `.agents/skills/shalomut-verification/SKILL.md` — the Markdown-only row of
  the selection matrix.

## Relevant architecture and contracts

- `src/lib/services/analytics.service.ts`, `src/lib/analytics/analytic-answers.ts`,
  `src/lib/survey/answer-scales.ts`, `src/lib/scoring-bands.ts` — the
  calculation core and where answers are scored.
- `src/lib/privacy/cell-suppression.ts`, `src/lib/analytics/background-breakdown.ts`,
  `src/lib/dashboard/dimension-division.ts`, `src/lib/dashboard/round-comparison.ts`
  — the rest of what an engine would carry.
- `src/lib/analytics-encoder.ts`, `src/lib/round-analytics-payload.ts`,
  `src/lib/server/verify-ai-result.ts`, `contracts/ai-analytics-v7.json`,
  `docs/openapi.yaml` — the output contract that already exists.
- `ai-analytics-service/src/application/ports.py`, `pipeline_cli.py`,
  `schemas/mcp_types.py`, `main.py` — how the AI side takes its input today.
- `PROJECT_CONTEXT.md` ADR-001, 004, 005, 022, 023, 030, 037, 049, 056.

## Decisions made

- The document is written in Russian: the owner asked in Russian and the two
  neighbouring research documents are in Russian; dated documents keep the
  language they were produced in (`AGENTS.md` §Language). This task file is in
  English like every other task file.
- Evidence labels follow the 2026-09-13 convention: `[проверено]`,
  `[исполнено]`, `[по исследованию]`.
- The probe script stays outside the repository (scratchpad), as the
  2026-09-13 probes did; the document records what it did and what came back.

## Assumptions

- "Data from anywhere" is read as observations on declared items with a
  declared scale, polarity and dimension, one sheet per unit; free-form data
  with no measurement description is not computable and the document says so.

## Completed

- Branch state established (`npm run agent:context`: no task file, clean tree,
  no upstream).
- Repository reading: both skills' always-in-force sections and the tracker's
  start/save sections; ADR-001, 004, 005, 011, 022, 023, 030, 035, 037, 049,
  056; the analytics service, answer reading, scales, bands, suppression,
  breakdown, division, comparison, published copy, encoder, payload validator,
  callback verifier, MCP route, manager analytics route, composition root,
  in-memory repositories, local pipeline script, Prisma models; Python ports,
  MCP client, mock server, dynamic payload parser, pipeline CLI, `main.py`
  endpoints; the three prior research documents, the version matrix, the data
  flow document, open decisions, the roadmap.
- Dependencies installed with `npm ci --ignore-scripts` so `npx tsx` could run
  the probes; `node_modules/` is ignored and nothing of it is committed.
- Four probes executed against `2835ccb` (see Verification evidence).
- One web search for an analogue (HealthMeasures/PROMIS scoring service and
  Assessment Center API); one for survey-vendor engines, which found none.
- The research document written and anchored on `2835ccb`; every line anchor
  re-read by script after writing and shown to name the intended symbol.
- Index entry in `docs/README.md` under *Historical plans and evidence*; item
  27 in `docs/open-decisions.md` and the section intro widened to name it.
- 2026-09-23, on the owner's follow-up «откуда ещё возможно притащить эти
  данные кроме как с опросников»: §9 added to the document — what the product
  already takes that is not a questionnaire (the administrator's school facts
  reaching the prompt through `background_context_lines`, `totalStaffCount`,
  the funnel and filling duration, the unscored outcome items, previous
  rounds), three kinds of input rather than one, a catalogue of a school's
  sources with where each lands honestly, why records are outcomes and
  context rather than stones, and an order of what is realistic. §7 gains
  decision 5 and §8 a risk line; the README entry names §9.
  `docs/open-decisions.md` is unchanged: the decision §9 touches is
  sub-question 2 of the existing item 23.

## In progress

- (none)

## Remaining

- Owner: read the document — the short answer, §3, §4, §6 and §7 are enough
  to decide — and answer item 27 in `docs/open-decisions.md`. Land the branch
  or ask for changes. No agent work is left on it.

## Changed files

- `docs/metrics-engine-research-2026-09-23.md` (new)
- `docs/README.md` — index entry under *Historical plans and evidence*
- `docs/open-decisions.md` — item 27 under *Product decisions that are holding
  code*, and the section's intro sentence
- `docs/agent-tasks/active/claude--metrics-calculation-engine-i3optv.md` (this file)

All of it is committed on this branch in two commits — the document and its
entries, then §9 with this file's update; nothing is staged or unstaged for
this task.

## Verification evidence

### Passed

- Core probes, `AI_ANALYTICS_CONTRACT_VERSION=7.0 npx tsx` against `2835ccb`,
  script outside the repository, no database and no server:
  - A — default 126-item instrument (78 analytic, 72 background), 300
    synthetic sheets scored with `scoreForAnswer`, round status `closed`:
    23 400 answer rows computed in 18.5 ms; `isLocked: false`; eight dimension
    scores (49–51, seven yellow, one red); 78 aggregates; `dividedDimensions`
    8; `encodeAnalyticsInput` 22 935 bytes; `validateRoundAnalyticsPayload`
    ok.
  - B — twelve banded system metrics declared as analytic items on
    `likert-5-extent` with polarity and dimension, 40 sheets: parsed as a
    questionnaire (after `estimatedMinutes: 1`; `0` was refused), computed,
    `balance 14 red`, `certainty 10 red`, `management-support 16 red`,
    `organizational-climate 30 red`, four yellow; payload valid.
  - C — canonical 24, 15 sheets then the same plus one: both unlocked; the
    per-question distribution differences recover all 24 of the extra sheet's
    answers exactly.
  - D — collecting round locked; 9 sheets locked; one question under k locks
    all; a forged `dimensionId` on every sheet's first answer locks the round
    because that question keeps no counted answer; a ninth dimension →
    `Survey contains an invalid question.`; threshold 3 read as 10 and five
    sheets locked.
- Anchor check (script outside the repository): every `#Lnn` link in the
  document printed with the source line behind it; all 34 name the intended
  symbol.
- Link and shape check (script outside the repository): 47 links in the
  document, 44 relative, all resolve; README 59/59 and open-decisions 15/15
  resolve; six tables in the document, one in README, all with consistent
  column counts; the mermaid block carries no `;` and no `<br/>`; no
  placeholder marker left.
- `git diff --check` — exit 0 with the new file added as intent-to-add.
- `npm run lint:doc-numbers` — passed: 27 claims across 4 documents (this
  document quotes no configured number the gate registers).
- 2026-09-23, after §9: the same checks — every `#Lnn` anchor printed with
  its source line and naming the intended symbol; every relative link in the
  three touched documents resolves; every table even; `git diff --check`
  exit 0; `npm run lint:doc-numbers` passed.

### Failed

- (none)

### Blocked or not run

- `verify:core` beyond `lint:doc-numbers`: not run — the diff is Markdown
  only, and that is the one gate `scripts/gate-hook.mjs` maps to `docs/*.md`.
- The Python probes of 2026-09-13 were not repeated: the eight-dimension
  refusals they established are cited, not re-derived, and no Python
  virtualenv exists in this container.

### Environment

- Linux container, repository at `2835ccb`, Node v22.22.2, `tsx` 4.23.1 from
  the repository's devDependencies after `npm ci --ignore-scripts`.

### Residual risk

- Probe figures are single runs on synthetic data with a fixed generator;
  they prove that the code runs and how it refuses, not what real answers mean.
- Line anchors drift with the code; the document says so.

## Failed approaches

- Probe B's first run declared `estimatedMinutes: 0` and the parser refused it
  (`Estimated minutes must be at least 1.`). Kept as a finding rather than a
  failure: the questionnaire model carries respondent-screen fields an engine
  input would shed.

## Known risks

- The external analogue is from one web search and its pages were read
  through the search result, not opened whole.

## Approval gates

- None: read-only research and documentation.

## Questions requiring an owner decision

- Recorded in the research document §7 and mirrored as item 27 in
  `docs/open-decisions.md`.

## Next concrete step

Owner: read `docs/metrics-engine-research-2026-09-23.md` (the short answer,
§3, §4, §6 and §7 suffice) and answer item 27 in `docs/open-decisions.md`.
If the branch lands, move this file to `docs/agent-tasks/archive/` in the same
change.
