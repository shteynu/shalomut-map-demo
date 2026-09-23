# Documentation map

Use this index to decide whether a document describes current behavior,
freezes an implemented contract, or only records how earlier work was planned.
Current code, tests, schemas and configuration always win over prose.

## Living sources of truth

These files must stay aligned with `main`:

| Document | Owns |
| --- | --- |
| [`../README.md`](../README.md) | Repository entry point, local start and verification commands |
| [`../PRODUCT.md`](../PRODUCT.md) | Users, product purpose, privacy posture, voice and design principles |
| [`../PROJECT_CONTEXT.md`](../PROJECT_CONTEXT.md) | Stable architecture, environments and long-lived decisions |
| [`../ROADMAP.md`](../ROADMAP.md) | Completed platform phases and the next product/architecture outcomes |
| [`../PROGRESS.md`](../PROGRESS.md) | Concise product-level milestones and major completed capabilities |
| [`source-of-truth.md`](source-of-truth.md) | Survey methodology, field ownership and runtime source roles |
| [`local-environment.md`](local-environment.md) | Supported local stack and setup |
| [`ai-contract-version-matrix.md`](ai-contract-version-matrix.md) | Contract capabilities, produced/supported versions and rollout rule |
| [`ai-analytics-handoff.md`](ai-analytics-handoff.md) | Current cross-service AI architecture and boundaries |
| [`ai-analysis-run-lifecycle.md`](ai-analysis-run-lifecycle.md) | One durable analysis run end to end — claim, lease, heartbeat, callback and every failure branch — as diagrams, endpoints and constants |
| [`ai-analysis-run-mechanics.html`](ai-analysis-run-mechanics.html) | The same pipeline drawn — every stage from "close the round" to the map on screen, and why each fork went the way it did. A standalone page: open it from disk, no server and no network needed |
| [`ai-analysis-jobs.html`](ai-analysis-jobs.html) | The job queue between Core and the AI service in detail — claim, lease, heartbeat, retries and every failure branch, as mermaid diagrams and a settings table |
| [`how-shalomut-works.html`](how-shalomut-works.html) | The whole platform explained without code, in twelve chapters with diagrams; the illustrated companion to [`platform-handbook.md`](platform-handbook.md) |
| [`platform-handbook.md`](platform-handbook.md) | What the whole platform does, in language a non-developer reads; the source text every translated snapshot is released from |
| [`observability.md`](observability.md) | What this product counts, where those counts go, which four cross a threshold and who is told when they do |
| [`shalomut-tracker-handoff.md`](shalomut-tracker-handoff.md) | Current deployed/operational state, external blockers and approval gates |
| [`open-decisions.md`](open-decisions.md) | Every open owner decision and external input, in one index. Carries no reasoning — each entry points at the document that owns it, and the source wins on any disagreement |
| [`data-flow-and-subprocessors.md`](data-flow-and-subprocessors.md) | Who receives respondent data, what crosses each boundary and where it is hosted; the factual basis every future legal document rests on |
| [`../ai-analytics-service/README.md`](../ai-analytics-service/README.md) | Python service runtime, configuration and verification |
| [`../design.md`](../design.md) | Design-system tokens, typography and component rules the UI is built from |
| [`../NOTICE`](../NOTICE) | Copyright and licensing of this repository |
| [`../AGENTS.md`](../AGENTS.md) and [`.agents/skills/`](../.agents/skills/) | Canonical repository instructions for coding agents. `CLAUDE.md` and `GEMINI.md` are client adapters that point here and hold no rules of their own; `npm run lint:skills` fails if either stops routing here |

## Implemented specifications

These documents define behavior that remains testable, even when their rollout
sections are historical:

- [`dashboard-semantic-contract.md`](dashboard-semantic-contract.md) — semantic
  foundation introduced in `2.0`; current runtime extends it through `7.0`.
- [`dynamic-questionnaire-ai-contract.md`](dynamic-questionnaire-ai-contract.md)
  — dynamic-questionnaire foundation introduced in `3.0`.
- [`product-requirements-summary.md`](product-requirements-summary.md) — source
  summary for the original product and methodology.
- [`product-behaviour-backlog.md`](product-behaviour-backlog.md) — remaining
  user-behavior improvements; completed items stay marked completed.
- [`adr/`](adr/) — accepted architectural decisions. Later living docs may
  refine operational detail without rewriting the decision history.

Versioned machine-readable contracts live under `contracts/`; shared behavior
is indexed by `contracts/capabilities.json`. OpenAPI has one editable source,
[`openapi.yaml`](openapi.yaml); `public/openapi.json` is generated from it by
`npm run openapi:generate` and must never be edited by hand.

One section of a living document is generated the same way, and for the same
reason: the endpoint surface table in
[`ai-analysis-run-lifecycle.md`](ai-analysis-run-lifecycle.md) is written by
`npm run docs:endpoints` from the routes in `src/app/api` and the decorators in
`ai-analytics-service/src/main.py`, between its `generated:endpoint-surface`
markers. `npm test` fails when the two disagree, in either direction — a route
the table has lost, and a row whose route is gone. Everything outside those
markers is prose a person writes; an endpoint's *direction* and its answer codes
are declared in the script, because a machine can see that a route exists and
not who calls it.

Numbers are guarded rather than generated. `npm run lint:doc-numbers` reads the
configured default for a setting — `AI_JOB_POLL_INTERVAL_SECONDS` and its idle
ceiling, the heartbeat, the lease, the attempt ceiling — and compares it against
every place the documents state it: seventeen claims across
[`ai-analysis-run-lifecycle.md`](ai-analysis-run-lifecycle.md),
[`ai-analysis-jobs.html`](ai-analysis-jobs.html) and
[`ai-analysis-run-mechanics.html`](ai-analysis-run-mechanics.html), in tables and
in diagram labels alike. It runs inside `npm run verify:core`, and it fails in
three directions: prose that disagrees with the code, a setting renamed or
removed at the source, and a passage rewritten so that the check no longer finds
anything — because a gate whose anchor has slipped off passes forever and guards
nothing. Adding a claim means adding a line to
`scripts/check-doc-numbers.mjs`.

What it deliberately does not cover is prose that describes behaviour rather
than quoting a figure. On 2026-08-20 the hardest correction was a passage
claiming nobody had counted what idle polling costs; no checker would have
noticed it. Numbers no longer depend on an agent remembering. Meaning still
does, which is why the rule below is written out.

## Released snapshots

[`snapshots/`](snapshots/README.md) holds translations of a source document,
released at a date rather than kept continuously aligned. A snapshot is never
the place to add content: a correction found while reading one goes into its
source, and the snapshot is re-released. When a snapshot is older than its
source, the source wins — that is the normal state between releases.

Currently: [`snapshots/platform-handbook.ru.md`](snapshots/platform-handbook.ru.md)
and [`snapshots/platform-handbook.he.md`](snapshots/platform-handbook.he.md),
both released from [`platform-handbook.md`](platform-handbook.md). A snapshot may
also be published outside the repository for readers who do not use Git; the
constraints on doing so are in `snapshots/README.md`.

## Live plans

A plan belongs here while it is the current task queue, and moves to the
historical section below once it is delivered or abandoned. This section exists
because the two states are read differently: a live plan is meant to be acted
on, and a historical one explicitly is not.

- [`multi-tenancy-plan-2026-08-20.md`](multi-tenancy-plan-2026-08-20.md) —
  about four platform administrators who see everything, one user per school who
  sees only their own, and invitations issued by an administrator. Seven owner
  decisions taken on 2026-08-20, and phase 6's content decided on 2026-08-23.
  **Phases 0 through 6 are implemented**, each marked with its date and branch in
  the plan itself; the phases are the readable record of what landed and in what
  order, so read them rather than assuming the plan is still a proposal. What is
  still open is listed in the plan's own §6, and the one thing that blocks the
  deployed runtime is outside the code: the Google OAuth client and its four
  `OIDC_*` values are the owner's to create.
- [`methodologist-questions-2026-08-15-ru.md`](methodologist-questions-2026-08-15-ru.md)
  and [`methodologist-questions-2026-08-15-he.md`](methodologist-questions-2026-08-15-he.md)
  — the same six questions in Russian and Hebrew, written to be sent outside
  the repository. They ask what the eight dimensions rest on, for the
  item-to-dimension mapping that blocks phases 3, 5 and 6 of the plan above,
  where the scoring bands belong on a 1–5/1–7 scale, what the two allocation
  grids are for, who owns the intervention catalog, and — added 2026-08-17 —
  whether attention-check items belong in this instrument at all. Question 6
  states up front that exclusion is already closed, so that a positive answer
  cannot be read as reopening it; ADR-022 in `PROJECT_CONTEXT.md` is why. **Outgoing, not a
  specification**: nothing here may be implemented from, because every line of
  it is a question. Keep the two files in step — an answer that arrives against
  one version applies to both.
- [`methodologist-questions-analysis-2026-09-12.md`](methodologist-questions-analysis-2026-09-12.md)
  — the agent's proposed answers to those six questions, written in Russian
  because that is the letter's language. It reads the instrument itself for the
  first time and carries a full item-to-dimension table for the 108 Likert
  items with polarity and a confidence mark on every row, a reading of the
  scoring bands against the 1–5 and 1–7 anchors, and twelve source-document
  defects with a proposed resolution each. **A proposal the owner accepted as
  the working mapping on 2026-09-12**: `src/lib/research-instrument.ts` is
  authored from its §2 table, the methodologist may still correct any row, and
  `open-decisions.md` item 6 now waits for that confirmation rather than for
  the table.

## Historical plans and evidence

Dated plans and rollout records are evidence of decisions at that time, not a
current task queue. Do not mechanically update their old commands, test counts
or deployment snapshots. The one plan that *is* a current task queue is listed
under "Live plans" above:

- `*-plan*.md`, `completion-plan-*`, `manager-feedback-plan-*`,
  `provider-quota-plan-*`, `e2-step3-contract-version-rollout.md` and
  [`ai-insights-distribution-ui-proposal-2026-07-27.md`](ai-insights-distribution-ui-proposal-2026-07-27.md),
  which carries no `plan` in its name and so is named here rather than caught
  by the pattern above;
- [`default-research-instrument-plan-2026-08-14.md`](default-research-instrument-plan-2026-08-14.md)
  — the six phases that replaced the 24-question default with the owner's
  126-item research instrument. **Delivered 2026-09-12**: phases 1–4 landed in
  August, phase 5 is contract `7.0` (ADR-056) and phase 6 the swap (ADR-004 as
  amended). Its §4 defects and §7 open questions were answered in
  [`methodologist-questions-analysis-2026-09-12.md`](methodologist-questions-analysis-2026-09-12.md);
  its line citations are as of 2026-08-14 and have moved;
- [`questionnaire-modularity-audit-2026-08-16.md`](questionnaire-modularity-audit-2026-08-16.md)
  — dated read-only audit of whether a different questionnaire, several default
  templates, a Likert scale or a different dimension set cost data or code.
  Prices all four against `5c7b254`, names what is already right, and records
  three hypotheses that an adversarial pass refuted. Two of its findings were
  established by executing shipped code rather than reading it — including a
  1–7 round whose twelve midpoint answers are published as twelve "yellow".
  **Not for implementation**: three options with no winner declared, and a
  recommendation that is the agent's rather than an owner decision;
- [`organizational-domain-modules-research-2026-09-13.md`](organizational-domain-modules-research-2026-09-13.md)
  — dated read-only study, in Russian, of whether eight "organizational
  domain" modules — delivery risk, team overload, bottlenecks, organizational
  friction, onboarding, knowledge concentration, attrition indicators,
  wellbeing — can be built on the architecture as of `1cd6591`. Continues the
  modularity audit: prices three shapes of "module" (a block inside the eight
  dimensions, an index beside the map, a pluggable taxonomy) and establishes
  by executing both runtimes that the eight-dimension taxonomy is enforced at
  parse, activation, manifest load, payload and callback. Five of the eight
  fit an anonymous self-report under k ≥ 10, three do not. §9, added
  2026-09-14, prices the same question for a commercial audience: the
  taxonomy is not the barrier there either — the content pack, the
  organizational model and the language are. §10, same day, estimates an
  integration module that reads a client's systems and sends the signals to
  the AI service: months, and the cost is the privacy model, not the code.
  **Not for implementation**: the
  ranked recommendation is the agent's, the decisions it raises are items 23
  to 25 of [`open-decisions.md`](open-decisions.md), and the external
  evidence in its §4–§5 is labelled `[по исследованию]` and unconfirmed here;
- [`metrics-engine-research-2026-09-23.md`](metrics-engine-research-2026-09-23.md)
  — dated read-only study, in Russian, of the owner's question whether the
  product could be an engine — "give me the data, I compute the indicators" —
  indifferent to where the data was collected. Measured on `2835ccb`: the
  calculation is already a pure function over a questionnaire and a set of
  answer sheets, and four executed probes show it computing 300 respondents on
  the 126-item instrument with no database in 18.5 ms, accepting banded system
  metrics as readily as Likert answers, refusing at its own boundary, and —
  when called twice without state — giving back one respondent's whole answer
  sheet by subtraction. Prices three delivery shapes: a library, an import of
  externally collected sheets into an ordinary round, and a stateless hosted
  API; the cost is the trust model, not the code. §9, same day, answers where
  else the data could come from besides questionnaires: the product already
  takes school-level facts by hand and its own behavioural traces, records a
  school keeps belong beside the map as outcomes and context rather than
  inside a stone, and anything that reads a person directly stays closed by
  the promise rather than by the technique. **Not for implementation**:
  the recommendation (import first) is the agent's, and the decision it raises
  is item 27 of [`open-decisions.md`](open-decisions.md);
- [`critical-audit-2026-08-21.md`](critical-audit-2026-08-21.md) — dated
  read-only audit of scale, resilience, architecture and security, by six
  independent readers with an adversarial pass over every finding. Fifty
  findings survive in it, of which **one is closed** — the privacy leak
  `648465c..66707ae` fixed — and the seven high ones were re-read on `0a56f8c`
  and still hold. Written in Russian, because that is the language it was
  produced in; restored into the repository on 2026-08-22 from a private
  artifact that was its only copy. **Not for implementation**: no owner
  decision has been taken from any finding, three are flagged as unverified by
  the completeness critic, and every medium and low anchor is as of 2026-08-21;
- [`scientific-evidence-layer-research-2026-08-09.md`](scientific-evidence-layer-research-2026-08-09.md)
  — dated read-only study of where the AI pipeline lacks scientific evidence and
  which extension points exist. **Not for implementation**: material for a
  product discussion, with unranked alternatives and open owner decisions.
  §1.7 is **stale**: it reads as though no attribution reaches the manager, and
  one has since 2026-08-11 (`dashboard-goals-panel.tsx:136`);
- [`evidence-card-prototype-2026-08-09.md`](evidence-card-prototype-2026-08-09.md)
  — companion to that study: what one unit of research evidence would look like
  and what it costs to produce, measured by running probes against the shipped
  validators, statistics and eval corpus. **Not for implementation**: the card
  format is a probe, not a specification, and the scripts were deliberately kept
  outside the repository;
- [`product-strategy-axes-2026-08-10.md`](product-strategy-axes-2026-08-10.md) —
  dated 360° sweep of the product as a product, a system and a business, ranked
  against the owner's stated goal of a first pilot in a real school.
  **Not for implementation**: an agenda of analysis axes with seven open owner
  decisions, not a task queue. Code-level claims are labelled `[verified]` and
  checked in this repository; market, legal and psychometric claims are labelled
  `[researched]` and are unconfirmed leads;
- [`ai-service-incidental-findings-2026-08-09.md`](ai-service-incidental-findings-2026-08-09.md)
  — defects and drift found during that study. Deferred by owner decision on
  2026-08-09, then all seven fixed the same day; the file records what each one
  was and which branch closed it;
- `wellbeing-refactoring-plan-v4-review.md` (its section 6 is the final audit of
  the merged refactoring stack; remaining work is summarized in `ROADMAP.md`);
- `redesign-change-log.md`;
- [`archive/documentation-snapshots/`](archive/documentation-snapshots/) —
  explicitly labelled pre-compaction copies of substantially rewritten living
  documents;
- [`agent-tasks/archive/`](agent-tasks/archive/) and Git history.

Branch-local in-progress state belongs only in
[`agent-tasks/active/`](agent-tasks/active/) and follows
[`agent-tasks/README.md`](agent-tasks/README.md).

## Update rules

- Update a living document when its owned state changes. This includes the
  three HTML ones — `ai-analysis-run-mechanics.html`, `ai-analysis-jobs.html`
  and `how-shalomut-works.html`. They are documents, not exported artifacts, and
  a change to the AI-analysis pipeline updates them in the same task that
  changes the behaviour. Their published copies on claude.ai are snapshots —
  republish from these files when a link is needed, never edit a published copy
  and expect the repository to follow.
- **Publish with `npm run docs:publish -- docs/<page>.html`**, never by hand. A
  publishing platform supplies its own page skeleton and its own mermaid, so it
  wants the body without the runtime this repository ships for the offline case;
  the script takes it out whole, refuses a body that still reaches for
  `vendor/`, carries a second skeleton or has lost its `<title>`, and leaves the
  result in `tmp/published/`. The hand version of this cost something real:
  the 2026-08-20 pass removed the two `vendor/` script tags and left the
  `<style>` between the same markers, so two published pages carried that rule
  twice until the script republished them on 2026-09-17.
- The script opens each published body with a comment naming the repository file
  the page was generated from and warning that an edit made on the platform is
  lost — the one line that tells a reader of the published copy which of the two
  is the source. The `docs/` files do not carry it themselves; it is written on
  the way out, from the path given on the command line, and a file outside the
  repository is refused rather than named. The hand version wrote this comment
  and the script did not, so the 2026-09-17 republish dropped it from all three
  pages; a republish on 2026-09-18, for the comment and nothing else, put it back.
- Give a diagram label that mermaid draws as HTML, a flowchart's or a state
  diagram's, a font the reader already has. The publishing platform draws the
  diagrams without waiting for web fonts, a label's box is sized in the font
  present at that moment, and a label drawn later in a wider web font is clipped
  by that box. The pages set `.nodeLabel, .edgeLabel` to the local fallback of
  their body font.
- Keep exact numbers out of `how-shalomut-works.html`. It is the non-developer
  overview, and a figure repeated there is a second truth that goes stale in
  silence; name the order of magnitude or point at the living source.
- `vendor/mermaid.min.js` renders the diagrams in those pages from disk, so they
  open with nothing running and no network. It is vendored build output, shared
  by both pages, and nothing in it is ours to edit.
- Update an implemented specification only when its contract changes; keep
  older-version sections explicitly historical.
- Do not copy task evidence into `PROGRESS.md` or the operational handoff.
- Keep exact test counts in task evidence, not evergreen instructions.
- Never store secrets, credentials, respondent data, chats or private session
  URLs in documentation.
