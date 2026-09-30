# What still needs a human

Everything in this repository that no agent can finish alone, in one place. Two
kinds of thing are here and nothing else: a decision only the owner can take,
and an input that has to arrive from outside — a methodologist's answer, a
credential rotated in a dashboard, a school that says yes.

**This file carries no reasoning.** Every entry names what is wanted, who can
supply it, and what it unblocks, then points at the document that owns the
argument. When an entry and its source disagree, the source wins and this line
is the one to fix — the same rule the 2026-08-21 audit states for its own
abandoned feed, and for the same reason: two ledgers of one fact drift, and the
one nobody re-derives is the one that lies.

**It is not a queue.** Nothing here is ranked, and picking work means picking
which of these to ask for rather than which to start. Engineering work that an
agent can begin without any of this does not belong here; when there is any, it
is in the active task file or in `PROGRESS.md`.

Compiled 2026-08-25 by reading every source named below; items 27 and 28 and
the goal entries of the last section added 2026-09-30.

## Only the owner's hands, outside the repository

These need a dashboard, an account or a signature. Nothing in the repository can
do them and nothing in it can verify them either.

1. **Rotate `GEMINI_API_KEY`.** It was printed in full into an agent session
   transcript. This is the billed key, so the exposure is a spending risk as well
   as an access one. **Unblocks:** any paid analysis round.
   → handoff, *External blockers and approval gates* 1.
2. **Rotate the four credentials** exposed earlier in a private design-stage
   transcript. **Unblocks:** the first real respondents.
   → handoff, same section, 2.
3. **Create uptime monitors** on `/api/health`, `/api/health/ai-queue` and
   `/api/health/observability`. All three are anonymous for exactly this. The
   third answers `503` when a submission was lost, when the suggestion button
   keeps failing, when analyses are written without the model, or when the AI
   service returns a payload the contract refuses — and that `503` is the
   notification, so it reaches nobody until something watches it.
   **Unblocks:** noticing any of the above. → handoff, same section, 4 and 5.
4. **Read the provider tier**: does the real account allow more than 30 requests
   a minute? It is the ceiling above every pool number, and at the `6.0` round's
   rate raising lanes past three without raising the pace buys nothing; the
   `7.0` rate is unmeasured. **Unblocks:** any decision about analysis
   throughput. → handoff, same section, 9.
5. **The copyright line in `NOTICE`.** Whether personal ownership is the correct
   claim depends on an employment agreement no agent can read. A one-line change
   to a public file. **Unblocks:** nothing technical; it is a correctness claim
   about a public repository. → handoff, same section, 6.
26. **Top up the Gemini prepayment**, after rotating the key (item 1). It was
    found depleted on 2026-09-12, auto-reload is off, and a depleted account
    does not stop a round: it reports `success` on fallback copy. **Unblocks:**
    the first round analysed on the instrument through the deployment, the two
    `7.0` eval cases the 2026-09-12 run could not reach, and timing a `7.0`
    round, which item 4's pool arithmetic now waits on. → handoff, *Last read*
    and *Provider account*; *External blockers and approval gates* 7 and 9.

## Waiting on somebody outside the project

6. **The methodologist's item-to-dimension mapping and the reverse-scored list.**
   The largest single unblock in the repository: the machinery for the 126-item
   research instrument is built and its content does not exist. Six questions are
   written and ready to send in both languages, with a section saying which to
   answer first if answering in parts. **Unblocks:** phases 5 and 6 of the
   instrument replacement, and the instrument itself.
   → [`methodologist-questions-2026-08-15-ru.md`](methodologist-questions-2026-08-15-ru.md),
   [`-he.md`](methodologist-questions-2026-08-15-he.md),
   [instrument plan](default-research-instrument-plan-2026-08-14.md) §7.1.
   Since 2026-09-12 a proposed answer exists and the owner accepted it as the
   working mapping, so the instrument is authored under it in
   `src/lib/research-instrument.ts`. What this entry still waits for is the
   methodologist's confirmation or correction of that table — a correction is
   an edit to one row and to the module beside it — and it no longer blocks
   authoring. Contract `7.0` (ADR-056) and the swap of the default
   questionnaire both landed 2026-09-12, so a confirmed table now changes rows
   of an instrument that is already the default; what remains the owner's is
   the deployment of `7.0`.
   → [`methodologist-questions-analysis-2026-09-12.md`](methodologist-questions-analysis-2026-09-12.md) §2.
7. **Name a pilot school, with a date.** It converts half the 2026-08-10 strategy
   sweep from theory into a schedule. Two wordings travel with it and are
   editorial rather than engineering: the Chief Scientist directive (axis 1) and
   the fair-use commitment, including how small a staff room is too small to
   measure safely (axis 7). **Unblocks:** the strategy sweep, and bulk onboarding
   below. → [`product-strategy-axes-2026-08-10.md`](product-strategy-axes-2026-08-10.md).
8. **Which e-mail provider**, given it becomes a subprocessor that sees a school
   staff member's address. **Unblocks:** nothing — an invitation is an
   entitlement and needs no delivery, so this buys a notification rather than a
   mechanism. → [multi-tenancy plan](multi-tenancy-plan-2026-08-20.md) §6.2.

## Product decisions that are holding code

Each of these has an implementation waiting behind it — items 23 to 25 a
research document waiting for a direction. None can be guessed.

9. **Retention.** How long do `audit_events` rows, the full result JSON in
   `ai_analysis_runs`, and answer rows after a round closes actually live? The
   consent screen promises nothing about it. **Unblocks:** the remaining halves
   of two audit records. → `PROJECT_CONTEXT.md` ADR-049; audit records
   *«`ai_analysis_runs` хранит каждый полный результат вечно»* and *«События
   аудита и результаты ИИ-прогонов копятся вечно»*; strategy axis 6.
10. **Bind a submission to a server-issued signed attempt token?** The ceiling on
    answers per round shipped; binding is the other half, and it changes the
    respondent flow. Even bound, it bounds rows rather than the ratio of
    fabricated answers to real ones. **Unblocks:** the rest of that record.
    → `PROJECT_CONTEXT.md` ADR-039; audit record *«У анонимного сабмита нет
    серверной защиты от накрутки»*.
11. **Bulk onboarding** — a CSV or mass API path. The console no longer degrades
    as schools are added, but hundreds of schools are still hundreds of
    submissions. **Unblocks:** provisioning at scale; gated in practice on item 7.
    → `PROJECT_CONTEXT.md` ADR-052; audit record *«Онбординг сотен школ»*.
12. **Upstash, or not.** Without it the submission rate limiter's counter stays
    per-instance — a property of the module rather than a defect.
    **Unblocks:** the remainder of the IP-limit record. → audit record
    *«Лимит на IP может отказать большой школе»*.
13. **Is a printable report a product deliverable?** `הורדת דוח` on the map screen
    is `window.print()` and nothing else — verified in
    [`dashboard-map-page.tsx:284`](../src/components/dashboard/dashboard-map-page.tsx#L284)
    on 2026-08-25. If yes, it is the highest-value thing not yet built; if no,
    the button should go, because a broken one is worse than none.
    **Unblocks:** either building it or deleting it.
    → `product-strategy-axes-2026-08-10.md`, open decision 4.
15. **Attention-check items.** Until they exist, "let the manager exclude some
    respondents" stays refused: a round publishes on exactly one basis of
    calculation (owner decision 2026-08-17). **Unblocks:** any per-respondent
    exclusion. → [instrument plan](default-research-instrument-plan-2026-08-14.md),
    and question 6 of the methodologist letter.
16. **Should the overview banner fire on a fallback, not only on `unavailable`?**
    On contract `6.0` a silent provider does not raise: all three per-dimension
    generators fall back and label themselves, so the banner stays quiet through
    the failure that is actually common. Open and unrequested.
    **Unblocks:** disclosure on the most common AI failure.
    → `PROGRESS.md`, *AI analytics*.
17. **Preview deployments: mandate the identity provider, or keep the password
    door?** Production signs in with Google and refuses a password before reading
    it. The four `OIDC_*` values are Production-only because a preview URL is
    generated per build and cannot be registered with Google, so the password
    door is alive on Preview exactly as the audit describes, and
    `MANAGER_ADMIN_EMAIL` still defaults to a well-known address. This is
    environment scope, not code. **Unblocks:** the last half of that record.
    → audit record *«Временная дверь-пароль на деплое»*.
23. **Is "Organizational Domain" a second audience or a set of modules for
    schools?** A second audience means a pluggable taxonomy beside the eight
    dimensions — contract `8.0`, both runtimes, a catalog and prompts per
    domain, and the eight-dimension invariant revoked in six documents. A set
    of modules for schools means indexes computed in Core beside the map
    (burnout, intent to leave, demands, constraints) under the same threshold,
    with no contract change. Two smaller decisions ride on it: whether Core may
    publish a number beside the map that is not a stone, and whether intent
    to leave is shown as a group share at all. **Unblocks:** nothing built yet,
    and nothing should be until the answer exists; the first index is one
    slice on its own branch once it does.
    → [`organizational-domain-modules-research-2026-09-13.md`](organizational-domain-modules-research-2026-09-13.md)
    §2, §6, §7.
24. **A commercial audience: whether, when, in which language, and under which
    threshold.** The eight dimensions are not the barrier — their texts and the
    canonical 24 carry no school word — so a commercial version is a content
    pack (instrument, persona, catalog, lexicon, round context), an
    organizational model with departments and scoped managers, and a language
    decision, on the same pipeline. Four sub-decisions: Hebrew only or English
    too, the largest cost after the organizational model; keep the threshold
    at 10 as the differentiator or make it per-organization above a floor;
    department as an anonymous background question or attributes from an
    HRIS, which the market does and which stores identifiable data at the
    vendor; and timing against the school pilot, which the owner set as the
    binding goal on 2026-08-10. **Unblocks:** nothing yet, and nothing should
    start before the pilot; when it does, the first slice is a per-deployment
    content pack, which needs no contract change.
    → [`organizational-domain-modules-research-2026-09-13.md`](organizational-domain-modules-research-2026-09-13.md)
    §9.
25. **Does the product ever read a client's systems?** Reading Jira, Git, CI,
    an HRIS or a calendar means holding the first identifiable record the
    vendor has ever held: the events are per person by nature, the access
    token stays with the service even when only team aggregates are kept,
    and the product changes legal category — from an anonymous survey to
    employee monitoring under Amendment 13. The AI service accepts exactly
    one payload shape, so sending signals is contract `8.0` at minimum; Core
    has no scheduler and no storage for a third party's tokens. All five
    signal families are 20–30 engineering weeks plus content, a first slice
    10–15; no meta-analysis links system signals to wellbeing or leaving.
    "No" is compatible with everything in items 23 and 24; "yes" is
    narrowest as one family, the task tracker, aggregated on ingest with no
    raw rows kept, never bus factor or calendar, and only after the school
    pilot for a client who asked. **Unblocks:** nothing — an answer of "no"
    closes the question; an answer of "yes" opens an ADR that revokes the
    no-identifiable-record promise before the first connector is written.
    → [`organizational-domain-modules-research-2026-09-13.md`](organizational-domain-modules-research-2026-09-13.md)
    §10.
27. **Does a manager record that a recommendation does not fit?** Today only
    acceptance leaves a trace — a recommendation becomes a goal — and a
    rejected one leaves nothing, so offline evaluation has no human label to
    read. An explicit "not for us" with an optional reason is one table and
    one button beside the one that tracks a goal. **Unblocks:** the first
    human signal for `ai-analytics-service/evals`.
    → [`contract-v7.1-addendum-review-2026-09-30.md`](contract-v7.1-addendum-review-2026-09-30.md)
    §4.

## Methodology, for the owner together with the methodologist

These travel with item 6 and are listed separately because answering the
mapping does not answer them.

18. **Do the scoring bands stay as they are** once answers are normalised Likert
    values? → [instrument plan](default-research-instrument-plan-2026-08-14.md) §7.3;
    proposed answer (keep them, absolute, revisit on pilot data) in the
    [analysis](methodologist-questions-analysis-2026-09-12.md) §3.
19. **Do background (demographic) items cross the AI boundary?** → §7.4. The
    code already answers no (ADR-004 as amended 2026-08-14); what is open is
    recording it as a decision rather than a state — analysis §8.
20. **Are the allocation grids analysed at all**, or collected and shown without
    reaching a stone? → §7.5; proposed answer (descriptive, the paired
    difference is the diagnostic) in the analysis §4.
21. **The six defects in the source document.** → §7.2 and §4; a proposed
    resolution for each, and six more found on reading the instrument, in the
    analysis §7.
28. **Should the analysis name competing hypotheses rather than paragraphs?**
    Structured output per dimension — a demand or a resource moved, the
    questions that show it, an alternative reading — inside the eight
    dimensions and inside one round, since analysis across rounds is refused.
    It is new output semantics, so contract `8.0`, and it waits on item 6: the
    JD-R side of each dimension is the methodologist's to confirm.
    **Unblocks:** nothing yet; "no" closes it.
    → [`contract-v7.1-addendum-review-2026-09-30.md`](contract-v7.1-addendum-review-2026-09-30.md)
    §4.

## Decided or conditional — listed so they are not reopened

Nothing here is waiting for anyone. Each was decided, deferred on purpose, or
recorded as a considered hold, and each has cost a re-litigation at least once.

- **AI analysis across rounds** — refused by the owner 2026-08-04. Deterministic
  deltas yes, cross-round narrative no.
- **An owner, a due date or a plan of steps for a goal** — refused by the owner
  2026-08-09; revisit only on evidence from real schools.
  → `product-behaviour-backlog.md` §5.
- **A number beside a goal** — refused by the owner 2026-08-09: a dimension's
  delta is not the goal's result. Re-proposed on 2026-09-30 as an "outcome
  check" and withdrawn uncommitted for this reason.
  → `product-behaviour-backlog.md` §5;
  [`contract-v7.1-addendum-review-2026-09-30.md`](contract-v7.1-addendum-review-2026-09-30.md) §5.
- **Widening mutation scope to a second subject** — conditional, and nothing has
  asked for it. → `ROADMAP.md`, *Conditional, not scheduled*.
- **Repeat-measurement reminders** — future work, and the proposal names the
  manager as the only reachable party so that a reminder feature cannot quietly
  introduce respondent contact details. → `product-behaviour-backlog.md` §11.
- **More than one manager per school** — not requested. → §8.
- **A session revocation list.** A token already in a revoked person's browser
  outlives the revocation by at most fifteen minutes. Closing that is a different
  design from the one phase 5 asked for. → `PROJECT_CONTEXT.md` ADR-028.
- **The breakdown screen's second read of responses.** Closing it means passing
  responses out of `ManagerContextService.load`, widening a seam seven other
  screens use, for a case that is now conditional. → ADR-050.
- **A mutation score threshold in CI** — closed rather than conditional; the
  score moves under changes that leave test strength alone. → `ROADMAP.md`.
- **Own passwords** — superseded 2026-08-20: identity comes from the provider and
  no password hash is stored, so "replace SHA-256" is moot rather than pending.
- **Arabic localization** — closed by owner decision 2026-08-10.
- **A licence file** — deliberate. `NOTICE` states the repository is publicly
  readable and not open source; item 5 above is about attribution, not licensing.
