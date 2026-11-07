# Shalomut Tracker — operational handoff

This document owns only cross-task operational and deployed state, external
blockers and approval gates. Product milestones belong in `PROGRESS.md`; branch
work and exact verification belong in `docs/agent-tasks/{active,archive}/`;
stable architecture belongs in `PROJECT_CONTEXT.md`. It is a snapshot of what is
true now, not a journal — when a fact here is superseded, replace it rather than
appending below it.

Until 2026-08-20 it was a journal, and the cost was concrete: thirty-seven dated
session entries had accumulated above the first heading, the newest was appended
2988 lines down, and the top of the file named an `origin/main` four commits
stale. The session history those entries carried is preserved verbatim in
[`archive/documentation-snapshots/2026-08-20-handoff-compaction/`](archive/documentation-snapshots/2026-08-20-handoff-compaction/README.md)
and in Git; what was durable in them is below.

## Now

Verified on 2026-08-23, in this worktree and on both deployed endpoints, except
where a later date says otherwise:

- **The last commit that changed deployed behaviour is `19c70ec`**, landed on
  2026-09-18 with `5e75154` behind it, and all four workflows on that commit —
  `Core verification`, `Browser smoke`, `Vercel Deployment & Pipeline Checks`
  and `CodeQL` — finished green. A school user reading a round whose analysis is
  missing or failed is no longer offered «יצירת ניתוח עכשיו» /
  «הפעלת ניתוח מחדש» on any of the four dashboard screens. The button's only
  gate had been "do we know the round id", which every one of those screens
  always does, so pressing it earned the 403 that `trigger-ai` owes the
  `manager` role and the button rendered that as «שירות הניתוח אינו זמין כרגע» —
  the provider blamed for a decision about the reader. The «בדיקה חוזרת» /
  «ניסיון נוסף» re-checks stay for both roles, because re-reading a round is a
  read. **The deployed dashboard was not read**: it is behind sign-in and no
  session was open. What stands behind the claim instead is a local signed-in
  walk in a real browser as both roles, on a closed round with zero
  `ai_analysis_runs` — the school user saw «הניתוח עדיין לא נוצר» with the
  re-check alone on all four screens and the administrator saw the same text
  with the button — plus `Browser smoke` against a production build in CI.

  Before it, `7ad7b81`, which Core answered over HTTPS on 2026-08-25,
  forty-five seconds after the push. The
  floating header card and the content below it are now sized by one pair of
  tokens, `--shell-width` and `--shell-gutter`, instead of four declarations in
  three media blocks: on a phone the content used to finish two pixels outside
  the header on each side, and four below 430px. The survey builder's history
  list, which sat sixteen pixels inside the columns above it, joins them. **The
  edges were not compared on the deployment** — every screen with a header is
  behind sign-in and the session had expired — so the reading there is the
  stylesheet's bytes and `Browser smoke`, which now runs the four measuring
  tests in `e2e/shell-width.spec.ts` against a production build.

  Before it, `0ddc721`. A sixteen-pixel slot sits between the top of the window
  and the sticky header, and the page scrolled through it in full — on the round
  screen the share link slid across the top of the window above the header. A
  band fixed to `main` paints it in the page's own colour. Read on the
  deployment, signed in, scrolled: 1376 hit tests across that slot returned
  nothing, and `scrollWidth − clientWidth` is 0 where the first attempt at the
  fix had made it 7 by measuring in `100vw`, which counts the scrollbar. That
  batch also gave the local seed two background questions, thirty responses and
  three goals, so `/breakdown` and `/goals` can be read with content in them for
  the first time, and fixed a 3px sideways scroll the new content exposed.

  Before those, `c16f834`, and Core answered `fafc50a` — that branch's tip —
  over HTTPS on 2026-08-25, fifty seconds after the push. It swaps two `background-position` values: the caret
  on every round, school and breakdown switcher was drawn from two diagonal
  gradients put the wrong way round, so its halves met at their outer corners
  and the control wore an M the size of a pair of quotation marks. The sweep
  that found it walked every manager screen at three widths and the respondent
  questionnaire at two, and returned that one defect; eleven things that look
  like defects to a script and are not are written down in the archived task
  file, so the next sweep does not spend a session on them again. **The caret
  itself was not seen on the deployment** — the only selects wearing it are
  behind the manager door and the session had expired — so the reading there is
  the stylesheet's bytes and `Browser smoke`, where the guard runs against a
  production build.

  Before it, `56ea232`. Two visible changes, on the two screens the batch
  before it could not reach: on the שלומות map every stone's ordinal badge and
  "+" now land on the stone instead of on the page behind it, and a dimension's
  blob is a stone rather than a 3.7:1 lens with the text in a thin band down
  its middle. Both are the same defect as the batch before — a decoration
  anchored to the corner of a bounding box, which is a place an organic
  `border-radius` has already curved away from — and both were found by the
  walk that batch recorded as the one thing it could not do. That batch ended
  at `434a255` and is deployed; it fixed the KPI stones, the privacy panel, the
  header, the progress ring and a 30px sideways scrollbar at 390px. Both kinds
  of reading are recorded on purpose: **a commit here going stale is not news,
  a behaviour change is**, and this entry has three times been rewritten
  because it chased the hash instead of naming what moved. If Core answers
  something later than `c16f834`, ask `git log c16f834..` what landed rather
  than assuming a deploy was missed.

  **The manager screens were walked on the deployment, signed in, on
  2026-08-25** — home, round, map, dimension, survey builder, setup, breakdown,
  goals and activity, at 1560px and at 500px, which is as narrow as a Chrome
  window goes. No console errors, no sideways scroll anywhere, and the
  geometry the new spec asserts re-run in the deployed page: eight stones, zero
  stray corners, at both layouts. Identity and content agree with it: `GET
  /api/health/` answers `90ed6a2` and the stylesheet it serves —
  `/_next/static/chunks/0p7fzeacfbziu.css` — is byte-for-byte the local build
  of that commit. Two things that walk still cannot see. A phone: the window
  floors at 500px, so 390px is Playwright's to prove and it does, in `Browser
  smoke`. And a dimension screen with a *real* analysis — every reading of that
  blob so far has been of the seeded three paragraphs or of a long text pasted
  in by hand, because producing a real one is a paid provider call. The
  AI
  service answers `8760e62`, which is the resting gap rather than a missed
  deploy: nothing pushed since `ce6d1b0` has touched its `buildFilter` paths —
  `ai-analytics-service/**`, `contracts/**`, `Dockerfile`, `render.yaml` — and
  this push touched none of them either. **Both screens were walked signed in on
  the deployment on 2026-08-24**, in the connected Chrome named `Browser 2`,
  which did hold a platform administrator's Google session — an earlier check
  the same day found none in either browser, so an absent session is worth
  re-reading rather than inheriting. Core answered `0b57ec3` at the time of the
  walk and the AI service `8760e62`, the same resting gap. The anonymous refusal
  was read first and is unchanged: `GET /activity/` and `GET /admin/activity/`
  answer `307` to `/login`, carrying `next=%2Factivity` and
  `next=%2Fadmin%2Factivity`. What the walk found is in the next entry.
- **The audit log has readers on the deployment, and both had rows to show.**
  Walked signed in on 2026-08-24. `/activity` on `בית ספר הדגמה` rendered 22
  rows — all `ADMINISTRATOR_SCHOOL_VISIT`, newest first, the top one being the
  visit that opening the page had just recorded, two of them naming
  `סבב הדגמה`. That is fewer than the page size, so no pager link appeared,
  which is correct and means **the pager is still proven only locally**, where it
  was walked with 30 seeded rows. `/admin/activity` was **not** empty: it holds
  one `ADMINISTRATOR_INVITED` row — `klyachkina.sasha@gmail.com`, invited by
  `shteynumaks@gmail.com` on 21 באוג׳ 2026 at 17:07 — and the console lists both
  addresses as platform administrators. The earlier expectation that the
  bootstrapped administrator would leave that log empty was wrong: a second
  administrator had in fact been invited through the route. Both links between
  the console and the platform log were followed in both directions, and
  `/activity/?after=not-a-cursor` rendered the newest page rather than an error.
  ADR-054 records both screens; ADR-055 records that a school may not read its
  own.
- **Ten commits landed on 2026-08-24 before those, and none was walked on the
  deployment.** Each was proved locally, and the two that changed runtime
  behaviour cannot be walked there at all — the manager password floor is
  Preview's door, and the migration step runs inside a build, where it *was*
  observed: the build of `bd3fae4` carries `[deploy-migrate] applying pending
  migrations before the build` … `No pending migrations to apply.` in its own
  log.
- **`origin/main` was `8760e62` and both endpoints answered it.** Read over
  HTTPS on 2026-08-23, after the push that carried the worker-pace change. The
  matching commits are the exception rather than the rule, and the rule is what
  to compare against next time: Core auto-deploys every push; the AI service
  rebuilds only when a push touches its `buildFilter` paths —
  `ai-analytics-service/**`, `contracts/**`, `Dockerfile`, `render.yaml`. This
  push touched the first of those, which is why the two commits match today.
  **A service commit behind Core's is the expected resting state, not a missed
  deploy**; compare the two endpoints against that rule rather than against each
  other. Still unconfirmed on the deployment: that the pool is actually running
  its three lanes. `/health` does not report `AI_JOB_POOL_SIZE`, and the proof
  is Render's log line *"Polling with 3 concurrent slot(s)"*, which needs the
  dashboard. The only
  unrelated modified file in this worktree is `next-env.d.ts`, which is
  generated, belongs to the owner, and flips between `.next/dev/types` and
  `.next/types` depending on whether `next dev` or `next build` ran last.
- **Six scale findings of the 2026-08-21 audit landed on `main` on 2026-08-23**,
  in the order `99a896c → eb46b87 → 23180d5 → 75d6e7b → bad1f75`, and all of them
  are deployed by the reading above. In sequence: error bodies stopped carrying
  internal messages (ADR-048); retention ceilings on the two tables that only
  grow (ADR-049); a fill-time report that asks for three columns instead of
  every answer (ADR-050); a school's round list that stopped carrying every
  questionnaire it ever ran (ADR-051); and the administrator console reading a
  page of schools instead of the platform (ADR-052). **None of the five was
  walked on the deployment** — each was proved locally against a disposable
  PostgreSQL, and three of them are invisible from outside because what changed
  is how much a query returns, not what a screen says. **The audit's count now
  lives in the audit and is checked by `npm run lint:audit-count`** — read its
  `Счёт` section for the four numbers. This bullet used to carry them too, and
  went stale within days: it still said one finding was open after the password
  door closed on 2026-08-24. A number quoted in two documents is a number one of
  them will contradict.
- **The AI worker's pace is a share of one quota, and both halves are
  deployed.** `c6635ea` and `a56132d`, landed as part of `8760e62`. Read over
  HTTPS on 2026-08-23 after the push: `GET
  https://shalomut-map-demo.vercel.app/api/health/` → `commit: 8760e62`, and
  `GET https://shalomut-ai-analytics.onrender.com/health` → `commit: 8760e62`,
  `jobPollingEnabled: true`. **The two endpoints are at the same commit, which
  is unusual and expected here**: the push touched `ai-analytics-service/**`, so
  Render rebuilt rather than staying at its resting gap. Core answered the old
  commit for a few minutes first — Vercel builds before it swaps, and the AI
  service takes longer still, so a health read taken immediately after a push
  reports the previous commit rather than a failure.

  What is *not* proved by that: nothing about the division itself, which needs
  two processes to be visible at all. The deployment runs one, so its behaviour
  is unchanged — one worker divides by one. The first thing that would exercise
  it is a second instance — the pool's three lanes share one limiter inside one
  process and always did — and no instance was added.

- **Two retention questions are the owner's and are not decided.** Both surfaced
  while `eb46b87` put ceilings on the tables that only grow, and both were left
  rather than invented: whether `audit_events` rows are ever deleted, and whether
  a superseded AI run's stored `result` is nulled once a newer successful run for
  the same round exists. The reading side is bounded either way — the log is
  paged with a cursor and no product path loads every run — so this is a question
  about disk and about how long a record should live, not about a screen that
  breaks. `operationalEventRepo.prune` off the observability endpoint is the
  existing precedent for a runner if the answer is yes.
- **`e2e/administrator-console.spec.ts` leaves 25 schools in whatever database
  the browser suite runs against**, with fixed ids so repeated runs reuse them
  rather than adding 25 more. It targets the local Playwright server only.
  Anyone reading a local `/admin` and wondering where the schools came from is
  reading those.
- **All seven hygiene findings of the 2026-08-21 audit are on `main`, and the
  audit has no fully open record left.** Six landed by `57c9e58`: the share
  code's uniformity claim, a rate limit on the funnel beacon, one
  `isDeployedRuntime` behind the machine-to-machine door plus a constant-time
  comparison, `db:clear` covering the whole schema, subresource integrity on the
  Swagger UI bundle, and a warning under the background-note field saying the
  text reaches the model verbatim. **None of the six was walked on the
  deployment** — each was proved locally, and the one that could be walked there
  would cost six hundred fabricated funnel rows to watch the six hundred and
  first be refused. The seventh, the temporary password door, closed on
  2026-08-24 with the owner's approval: a deployed runtime now refuses a
  password under 16 characters, with fewer than 8 distinct ones, or on a value
  this repository published, and answers `503 UNCONFIGURED` instead. Local
  development keeps `admin123`.
- **The password-door record is closed in part, and the remainder is
  configuration, not code.** The door exists only on Preview, because all four
  `OIDC_*` variables are scoped to Production; that was read in the dashboard on
  2026-08-24, not inferred. Two things are still true there and both are env
  scopes the owner owns: `MANAGER_ADMIN_EMAIL` is Production-only, so the
  Preview login e-mail is the `admin@shalomut.edu.il` this repository publishes,
  and OIDC is not mandated on a deployment. Neither is worth much against a
  generated password. Preview itself sits behind Vercel Authentication —
  verified from outside with no session: `GET /login` answers `302` to
  `vercel.com/sso-api`, and `POST /`, `/api/health` and `/api/auth/login` answer
  `401` — with one caveat worth remembering: the Protection Bypass for
  Automation secret this project has held since 2026-08-02 is handed to every
  deployment as `VERCEL_AUTOMATION_BYPASS_SECRET` and is accepted as a query
  parameter as well as a header.
- **Every connection to the deployed database verifies its certificate, the
  build's migration step included.** The runtime pool has since 2026-08-22;
  `prisma migrate deploy` followed on 2026-08-24, and it needed a different
  mechanism because Prisma ignores `sslrootcert` and silently downgrades an
  unrecognised `sslmode` — `verify-full` connects to a decoy authority without
  complaint. `scripts/deploy-migrate.mjs` now writes the pinned root to a
  temporary file and points the spawned process's `SSL_CERT_FILE` at it, which
  is an OpenSSL lever: on any platform that is not Linux the step refuses to
  migrate rather than migrating unverified. Proven in a Linux container against
  the deployed database — pinned root applies, decoy root refused, missing
  certificate refused before connecting — and then **run for real by the build
  of `bd3fae4`**, which reached `Ready` in 40 s with `[deploy-migrate] applying
  pending migrations before the build` … `No pending migrations to apply.` in its
  own log. What can still fail here is the authority rotating before this
  repository does; the fix is `DATABASE_CA_CERT` or a new pinned root, and
  `npm run db:migrate:deploy` is the manual path while that is diagnosed.
- **`npm run db:clear` has not been run since it was rewritten.** The table
  list is derived from Prisma's model metadata and tested against the schema,
  but the script itself has never printed its new closing message. Someone
  should run it once against the local database.
- **The four audit entries that were stranded on a branch are on `main` and
  deployed.** `git reflog show origin/main` records the push that moved the
  branch onto `main`, `5b7f3cc → 8af02ab`, and the four are its linear content:
  a breakdown cell that says how many people are behind it (`91f4c8b`,
  `b78a9fb`), a login redirect checked after the browser would parse it
  (`92d8cc2`, `f906406`), an anonymous submission that carries a session and
  meets a ceiling (`bfbfdf9`, `25858a9`), and a verified database certificate
  (`5309de9`, `3fed143`). One thing was checked on the deployment itself, and it
  is the one that could have taken the site down: the deployed runtime still
  reaches its database now that the pool verifies the certificate.
  `GET /api/survey/ZZZZZZZZ/` answers `404` with `Survey round with code
  'ZZZZZZZZ' not found` — that is a query result, where a refused TLS handshake
  would have been the route's `500`. **The other three are present in the
  deployed tree and were proved locally; none of them has been walked on the
  deployment.** Branches land here with `git push origin <branch>:main`; a plain
  `git push origin <branch>` publishes the branch and lands nothing.
- **A round status write that failed now says which failure it was.** The write
  is conditional on the status the request read, so a transition validated
  against a stale read is refused by the database rather than applied over
  whatever happened since, and `RoundStatusWrite` names the five outcomes the
  old `null` collapsed. The audit row and the closing analysis are now
  consequences of a confirmed write — before this, a failed `active → closed`
  still queued the analysis and produced a map for a round that was still
  collecting. ADR-032 records it, including what it deliberately leaves
  non-atomic.
- **A collecting round no longer publishes its numbers, on the deployment too.**
  `648465c..66707ae` closed the critical finding of the 2026-08-21 audit: an
  open round republished its full per-question aggregates on every read, so two
  reads taken either side of one submission could be subtracted to recover that
  respondent's answer sheet. The gate sits in
  `calculateDynamicRoundAnalytics`, so all seven consumers inherit it; ADR-030
  records it and amends ADR-022. Walked on the deployed endpoint on 2026-08-22
  with the demo round set to `active` and back to `closed`: locked while
  collecting, full map once closed. Detail in
  `docs/agent-tasks/archive/fix--results-open-when-the-round-closes.md`.
- **Deployed reads can be served by the Next.js client router cache.** The first
  `/dashboard` load after a status change showed the previous render; a fresh
  URL showed the truth. When checking a deployed behaviour change, vary the URL
  rather than trusting a repeat navigation.
- **The old `feat/what-the-administrator-sees` ref on `origin` is gone**, deleted
  2026-08-21. It had stopped at `2576b99` while `main` moved on, so it held no
  work of its own — `main` already contained it — and a future agent reading it
  would have found a tree 27 files behind. Branches on this project land with
  `git push origin <branch>:main`, so a same-named remote branch is a leftover,
  not a target.
- **Two commits of the day changed runtime; the rest did not.** `179600c` is
  the one the tenancy evidence below was taken against, re-checked on `d4b6039`
  anyway. `6bf0757` moved the eight dimensions' Hebrew texts into
  `contracts/wellbeing-dimensions.json` and deleted the drifted second copy of
  the names — one string changes on screen, `management-support` on the
  breakdown table. Everything else since `179600c` is documentation, tests and
  check scripts.
- **No migration was needed for any deploy since.** `54881c5..bbcc41b` touches
  no file under `prisma/`. The deployed schema is the one applied earlier the
  same day — 18 migrations, `Database schema is up to date!` The identity tables
  are no longer empty: `managers` holds **1** row (the bootstrapped platform
  administrator), `organization_memberships` **0**, `organizations` 1 and
  `survey_rounds` 1. `audit_events` is not a fixed number and should not be
  quoted as one — every walk of a manager screen adds an
  `ADMINISTRATOR_SCHOOL_VISIT`, all of them naming the demo school. It stood at
  1 before the fix and at 7 by the end of the day. **The deployed audit log records
  again**; before those migrations every manager write had been failing on the
  missing table and logging `[audit] … was not recorded` while the action itself
  proceeded.
- **Sign-in on Production is Google, not a password (2026-08-21).** All five
  identity variables are set and the whole flow was walked on the deployed
  endpoint. The approval-gate entry below carries the evidence and the client's
  configuration. The walk also produced a finding — an administrator's reading
  of a school went unrecorded whenever exactly one school existed — which is
  fixed, deployed and proved on the deployment; the two rows below are that
  proof.
- **An administrator's plain reading of a school is now a row, on the
  deployment.** The original observation was reproduced against `179600c`:
  signed in with Google, landed on `/setup/` with no `?school=`, saw the demo
  school's name, city, type and round — and `audit_events` went from 1 to 2, the
  new row naming the demo school with no round, at 11:38:06Z. Then the case that
  tells the two versions apart: `/setup/?school=00000000-0000-0000-0000-`
  `000000000000`, a school that does not exist. The screen fell back to the demo
  school, and the row written names **the demo school**, not the id that was
  asked for. The version before the fix would have filed that reading under a
  school nobody has ever had. A third row appeared 72 seconds after the second
  for the same administrator and school, which is the fifteen-minute window
  being process-local across two instances — documented behaviour, and the log
  holding a visit twice rather than missing it.
- **The deployed database has all 19 migrations**, `Database schema is up to
  date!`, read 2026-08-22 after applying
  `20260822120000_one_index_per_lookup_on_question_answers` by hand through
  `DIRECT_URL` from `.env.deployed.local`. `question_answers` there now carries
  `question_answers_pkey` and `question_answers_response_id_question_id_key` and
  nothing else, with its 288 answer rows across 12 responses untouched. The
  table is far too small for the planner to choose an index on its own — a
  `response_id` lookup seq-scans 288 rows — so the check that means anything
  there is that the composite *can* serve it: with `enable_seqscan = off` the
  plan is an index scan on
  `question_answers_response_id_question_id_key`, 3 buffers. The cost comparison
  was made locally, where the table has 4576 rows.
- **The AI service rebuilt on the dependency lock and serves `262583a`.** It
  had sat at `e69a5eb` for weeks, correctly — nothing had touched its
  `buildFilter` paths. The lock changes `Dockerfile` and
  `ai-analytics-service/**`, which are two of them, so landing it triggered a
  Render build, and that build is the thing worth recording: Render's own
  builder resolved the hashed lock and installed it, not just a development
  machine. `/health` answers `online` in under half a second, so the container
  is awake as well as built. **A push that touches none of those four paths —
  `ai-analytics-service/**`, `contracts/**`, `Dockerfile`, `render.yaml` — does
  not rebuild this service and costs no downtime.**
- **Phase 5 is deployed and the signed-in path was walked there.** That walk
  used the password door, which Production no longer has; it stands as evidence
  for renewal, not as a way in. Signed in as `admin@shalomut.edu.il`
  (`mgr-admin-001`, a school admin, `isPlatformAdministrator: false`), the
  session read
  `09:45:05 → 10:00:05` — fifteen minutes, ADR-028 alive on the real endpoint.
  `SessionRenewal` fired its own `POST /api/auth/session/renew` on page arrival
  and got **`200`** with `renewAfterSeconds: 300`; the window moved to
  `09:45:13 → 10:00:13`, the length unchanged, and `/api/auth/me` still answered
  `authenticated: true` afterwards. No console errors. This is exactly the path
  phase 5's first version broke — renewal signed the password-door manager
  straight back out — so it is the check that had to happen here rather than
  only locally.
- **Refusals hold on the deployed endpoint, signed in and anonymous.** Anonymous:
  `POST /api/auth/session/renew/` → `401 NO_SESSION` with a `Max-Age=0` cookie
  clear, `/admin/` → `307` to `/login`, `/api/admin/people/` → `401`. Signed in
  as a school admin: `/admin` redirects away and `/api/admin/people/` answers
  **`404 Not found.`** rather than `403` — the deliberate non-disclosure, since a
  `403` would confirm the screen exists.
- **Phase 4 has not been exercised on the deployed endpoint**, and cannot be
  usefully: the deployed `managers` table is empty, so the only account there is
  the environment-built school admin, and `/admin` is unreachable through it by
  design. The administrator screen was walked locally against a stand-in identity
  provider — see
  [`archive/feat--what-the-administrator-sees.md`](agent-tasks/archive/feat--what-the-administrator-sees.md).
  Setting the four `OIDC_*` values is what makes it reachable there.
- **The local database has all 18 migrations** and carries the walks' leftovers:
  extra schools, an invited-then-revoked person, and `audit_events` rows.
  Disposable.
- **The suite was green at `2576b99`**, the last commit that carried code: `npm test` 1342 passed, `npm run
  typecheck`, `npm run lint` and `npm run build` clean, and `lint:composition`,
  `lint:doc-numbers`, `lint:literals`, `lint:skills`, `openapi:check` and
  `docs:endpoints:check` all pass. `verify:core` was not run whole; `verify:ai`,
  `lint:interpreter`, `lint:mutation-config`, `lint:contract-refusals` and
  `lint:fixtures` were not run, because nothing in this work touched the AI
  contract or the Python service.

**The queue now says when nobody is consuming it (2026-08-23).** That is the
audit's medium on liveness, and it closed on the branch
`feat/a-stalled-queue-says-so` rather than as the audit proposed: an age
threshold alone cannot tell a dead worker from a busy one, so the verdict needs
takeable work past the threshold *and* no live lease. `GET /api/health/ai-queue`
is anonymous, carries no numbers and answers `503` on `stalled` so a free
monitor can alert on it; `GET /api/ai-analysis-runs/queue` carries the depth and
the wait behind `AI_CALLBACK_SECRET`. No migration, no write, no new secret.

The endpoints are live: `GET /api/health/ai-queue` on the deployment answered
`{"status":"idle","commit":"27ce0bb"}` on 2026-08-23, anonymously, which is the
first proof the monitor path works there. One operational consequence stands
anyway: **nothing watches it yet** — the UptimeRobot account has one keyword
monitor on the Python service's `/health`, and until a second one points at
Core's queue endpoint the stall is readable but unread, which is half the
finding. The same sentence now applies to a second Core endpoint, below.

**The counters reach a table, and four of them can now alert (2026-08-23).**
That is the audit's medium on telemetry going to an uncollected stdout, closed
on the branch `fix/the-counters-reach-a-place-that-can-warn-someone`. The
receiver was an owner decision and the owner took it: this product's own
Postgres rather than Sentry or an equivalent — no account, no secret, no first
third-party SDK — with the store left as a sink so that choice can be revisited
in one function. Both families, the eighteen operational counters and every
caught request error, now write to `operational_events` alongside the `console`
lines, which stay because the error family's worst case is a failure caused by
the database itself.

**This one carries a migration and an owner action.** The migration
(`20260823120000_the_counters_reach_a_place_that_can_be_read`) is applied by the
Vercel build itself (ADR-031), so pushing is enough; the owner action is the
monitor. `GET /api/health/observability` answers `503` on a breached threshold
and names which, anonymously, and `GET /api/observability` carries the numbers
behind `AI_CALLBACK_SECRET`. No new secret and no new environment variable —
the shared secret is the one the queue endpoint already uses. Until a monitor
points at it the alert is exactly as unread as the queue's, which is the same
half-finding twice.

**A round closed by its successor is analysed after all (2026-08-23).** That is
the audit's medium on the dispatch, closed on the branch
`fix/a-superseded-round-still-gets-its-analysis`. «One active round per school»
was quietly eating a result: activating a new round closed the previous one
without asking for its analysis, and a closed round cannot ask twice, so the map
of a finished round disappeared because of an action taken on a different round.
Both doors that close a round implicitly now dispatch, and they dispatch from
the route handlers rather than from the service, because the composition root
says only entrypoints resolve repositories. No endpoint, no secret, no
migration.

**A manager's scope stopped reading the organizations table (2026-08-23).** That
is the audit's medium on the cheapest finding it had, closed on the branch
`perf/the-scope-asks-for-the-schools-it-needs`. Both authorization chokepoints
went through `resolveOrganizationId`, and it began with `findAll()`: a manager of
one school paid for every school in the system on every screen and every API
call, and the bill grew with each school onboarded. The organization port gained
two bounded reads, the resolver asks for the session's own schools by id, and the
setup screen's switcher narrows in the query instead of in memory. Nothing about
the product's behaviour changes — the fourteen scope tests are unedited — so
there is nothing to walk on the deployment and nothing for an operator to do.
No endpoint, no secret, no migration.

**A reset erases nothing until the round has stopped collecting (2026-08-23).**
That is the audit's medium on the reset's six sequential writes, closed on the
branch `fix/the-reset-stops-collecting-before-it-erases` — the last of the four
the owner picked that day, and the only one of them about data integrity rather
than cost or observability. The status write moved to the front and commits
before anything is deleted, so the share code refuses submissions first; the five
deletes became one transaction through a new composition-root seam,
`runInTransaction`, which the composition lint now guards under the same
entrypoint rule as `resolveCoreRepositories`. No endpoint, no secret, no
migration.

**One window is left, deliberately.** A submission already past its status check
can still commit beside the erasure; one idempotent sweep catches the ordinary
case, and closing it completely needs a share lock on the round row inside the
respondent's write — a transaction on the product's only unauthenticated write,
to serialise it against something a manager does by hand. Not paid. **If real
respondents arrive, this is the entry to re-open**, and it is written down in
that branch's task file rather than only here.

**All four of those branches are now on `main` and deployed.** `origin/main`
is `124f661` on 2026-08-23 and `GET /api/health/` answers with that same commit,
read over HTTPS the same day. The reset branch, unpushed when the sentence above
was first written, landed the same day.

The migration arrived with them: `GET /api/health/observability/` answers
`{"status":"ok","alerting":[]}` anonymously on the deployment, which it could
not do if `operational_events` were missing — the tally would throw and the
verdict would be `unknown` with a `503`. That is the first proof the counters'
path works there. **The monitor is still not pointed at it**, so the alert
remains readable and unread, exactly like the queue's.

An earlier version of this paragraph said all three branches were unpushed. It
was written from the task files and never checked against the remote, and it was
wrong the moment it was written. Branches reach `origin` without this worktree
hearing about it: ask `git fetch` before writing down what is unpushed.

**The deployed runtime has been serving a bypassable share code, and the fix is
unpushed (2026-08-23).** `GET /api/survey/%` returns a school's round to anyone
— the public lookup compared the code with `ILIKE`, which reads `%` and `_` in
the value as wildcards. Reproduced over HTTP locally; **not** reproduced against
the deployment, deliberately, because doing so means opening a real school's
questionnaire. The deployed database holds one round, so the exposure there is
one school's questionnaire and the anonymous submissions someone could post into
it, not a fleet.

The fix is on `perf/the-share-code-finds-its-own-index` and is **the reason to
push sooner rather than at the end of the day**. It carries a migration that
normalizes stored codes; on the deployed database that touches nothing — 1
round, 0 not uppercase, 0 collisions, read before writing this. `PROJECT_CONTEXT.md`
ADR-044 owns the reasoning.

**A school user reads, and nothing on the deployment can show it yet
(2026-08-23).** Phase 6 of the multi-tenancy plan is implemented and on `main`
as `5089fb2`. A `manager`-role session gets four tabs
instead of seven and a `403` on every write; an administrator sees no change.
The deployed runtime holds one administrator session and no school user, so
**the change is invisible there by construction** and there is nothing to walk
on the deployment until a school user exists. It was walked locally against a
real session on `:3000`. `PROJECT_CONTEXT.md` ADR-042 owns the reasoning.

That closes the last of the multi-tenancy plan's phases. What still blocks the
deployment is unchanged and outside the code: the Google OAuth client and its
four `OIDC_*` values are the owner's to create, and until they exist the
deployment keeps the password screen.

**The AI service will analyse three rounds at once, not one (2026-08-23).**
`AI_JOB_POOL_SIZE` moves from `1` to `3` in `render.yaml`, so a burst of ten
closures drains in about ten minutes instead of about thirty. Pushing it
rebuilds the Python service — `render.yaml` is in its own `buildFilter` — and
the deployed proof is one line in Render's log: *"Polling with 3 concurrent
slot(s)"*.

**And the pace this deployment actually runs at is 30 a minute, not 60.** The
limiter counts per model name and takes the stricter tier when one name sits on
both, and `LLM_MODEL_HEAVY` is the same `gemini-3.5-flash` as the fast model.
Every document had said the useful ceiling was `60/11 ≈ 5` lanes; it is
`30/11 ≈ 2.7`, which is why the pool is three. Four files were corrected. The
only lever for more than three lanes is separating the two tiers, and that is an
owner decision about the heavy pace, not a config bump. **Nothing enforces the
agreement between those four files and the dashboard** — repointing
`LLM_MODEL_HEAVY` there would make all four wrong at once.

**And the manager's screen now waits instead of the manager (2026-08-23).**
That closes the last stretch of the same queue: everything from closure to
callback was durable, retried and monitored, and none of it reached the browser.
While a run is in flight the dashboard re-reads on a widening ladder — 5 s, 10,
20, then every 30 — pauses on a hidden tab, looks immediately when the tab comes
back, and announces the map when it lands. It gives up after twenty minutes of
*visible* waiting and says so, which it can afford to do because the operator
now has the stall detector above. There is no push channel and no plan for one;
this is polling from the page, and it is the only channel Vercel-hosted static
screens have. No endpoint, no secret, no migration.

Two things this deliberately is not. It is **not a notification** — no e-mail,
no browser permission prompt, nothing that needs an address — because the owner
chose in-app self-refresh and that keeps the privacy model untouched. And it
does **not** help a manager who closed the tab; nothing here pretends to.

It is on `main` as `a93c535` and `27ce0bb` and Core serves it, but **no manager
screen was walked on the deployment** — the behaviour was proved locally, in
Playwright, because the Browser pane reports its own tab as hidden and the watch
correctly pauses there.

**Next concrete step:** push
`fix/the-reset-stops-collecting-before-it-erases`, the one branch above that is
not on `main`. All four findings the owner picked on 2026-08-23 are then closed
and deployed, and the next engineering step is a conversation rather than a
branch: twenty-nine audit records remain open and none has an owner decision
behind it. For
*product* work the answer is unchanged: ask the owner for the methodologist's
item-to-dimension mapping, because without it there is no substantial product
work an agent can start. The identity work that used to stand in its way is
finished — the multi-tenancy plan is closed, the deployment signs in with
Google, and the one defect the sign-in walk found is fixed, deployed and proved
there. The standing alternative,
[`product-behaviour-backlog.md`](product-behaviour-backlog.md) §12, is not
startable: its machinery landed on 2026-08-15 and both halves that remain — the
126 items and contract `7.0` — wait on that mapping.

Engineering work, unlike product work, is no longer blocked, and that changed on
2026-08-22: the 2026-08-21 audit is in the repository as
[`critical-audit-2026-08-21.md`](critical-audit-2026-08-21.md). It had existed
only in a session and a private artifact, and what the repository held of it was
one sentence naming a count. Forty-nine of its fifty findings are open, seven of
them high and re-read on `0a56f8c` — analytics recomputed on every manager
screen, the administrator overview at ~3 sequential queries per school, a
heartbeat blip that terminally fails a paid run, three write paths that report
success on a failed write, a re-analysis that hides an already-saved map, and no
deploy path that applies migrations. None has an owner decision behind it, so
picking one is a conversation before it is a branch.

The owner picked the two cheap ones on 2026-08-22 and both are closed —
`f7da423` and `4392c34`, four of the audit's fifty entries, since the pool
appeared in it three times. The Prisma client now caches on `globalThis` rather
than per module graph, its pool is bounded at two connections with a finite wait,
the three scripts build their pools from the same function, and the duplicate
index on `question_answers` is gone.

Then the migrations one, which is why the hand step above existed at all: a
deployed build now applies its pending migrations before it builds anything and
fails rather than shipping when it cannot (ADR-031).

Then the fail-open cluster on the round status write, `12980ca` — two entries
and five findings, because four of them met on one path. The write is now
conditional on the status the request read, its outcome is named instead of
collapsed into `null`, and audit rows, analysis dispatches and `success: true`
are consequences of a confirmed write (ADR-032).

Then the one where a re-analysis hid the round's map, `85ad5dd`: the map a
manager reads is the newest result the round has, and a run that is queued,
running or failed now qualifies it on screen instead of replacing it with an
empty state (ADR-033).

Then the worker's resilience entry: a heartbeat that could not be sent is
retried, the lease Core granted — not the beat — decides when to stop analysing,
and a run the worker has to let go is released for its remaining attempts rather
than failed terminally. The same rule covers a finished map whose delivery ran
out of attempts against an unreachable Core (ADR-034).

That one changes the AI service, not Core. Pushing it rebuilds Core on Vercel and
changes nothing about the running worker: `ai-analytics-service` deploys on
Render on its own, so until that service is redeployed the deployed run loop
still fails a paid run on the first blip.

Then the per-screen analytics recompute, the audit's oldest high finding. A round
that is still collecting now reads no answer rows at all, and a round that has
stopped collecting keeps the numbers it published in a new
`survey_rounds.published_analytics` column and is read back from it while its
basis of calculation is unchanged (ADR-035). **This one carries a migration** —
`20260822180000_a_closed_round_keeps_the_numbers_it_published` — which a deployed
build applies on its own since ADR-031; nothing to do by hand, but the first
build after this push is the one that adds the column.

Then the last high finding, the administrator overview's N+1 — closed in the half
it named as the mechanism. The screen asks five queries for the whole list
instead of three per school in a loop, rounds arrive as summaries without their
questionnaires, and response counts come back from one `GROUP BY` (ADR-036). It
carries a migration too: an index on `survey_rounds(organization_id)`, added
because the planner was asked rather than because the finding said "unscannable"
— measured at 5 000 rounds, it does nothing for the overview and takes one
school's rounds from 0.50 ms to 0.034 ms, which is the per-school read every
manager screen makes. **The second half of that entry stays open and is an owner
decision**: the console still renders every school with no pagination and no
server-side search.

Then the breakdown's cell privacy, the first of the mediums. A group past the
size threshold was publishing a dimension average for every dimension it
answered at all, and analytic questions may be optional — so a group of twenty
could bring four people to one dimension and print their average beside a group
size that said nothing about it. Cells now go through the same
`suppressFrequency` as the group sizes, computed across the row because the
round's own map publishes each dimension's average and a lone blank is
recoverable from it by subtraction, and every published cell states how many
people it stands on (ADR-037). No migration; Core only.

Two more entries were closed in the same pass without new code. The dashboard
comparison's four full response loads per render were closed by ADR-035 — the
path never changed, but three closed candidates now cost three row reads. And
the missing `survey_rounds(organization_id)` index was closed in its index half
by ADR-036, with its summary-read half still open for `findByOrganizationId`.
Then the login screen's open redirect. `resolveLoginRedirect` decided whether a
destination was inside the product by reading the first two characters of the
string, and browsers strip ASCII tab, line feed and carriage return from
anywhere in a URL before parsing it — so `/login?next=/<LF>/elsewhere` passed the
check and landed on `elsewhere`. The candidate is now resolved by a URL parser
against a host that cannot exist and honoured only if it still names that
origin, and the OIDC callback re-checks the destination where it builds the
`Location` header instead of trusting its unsigned handshake cookie (ADR-038).
No migration; Core only.

Then the anonymous submission's missing floor, closed in the half that was a
defect and left open in the half that is a design question. The attempt token
hash was an optional field, so not sending it skipped the duplicate guard
entirely — the defence against a round being stuffed was something the caller
could leave out. It is now required and must be the shape the product hashes,
and a round refuses answers past three times its school's staff count with a
floor of one hundred (ADR-039). **The open half is an owner item**: binding a
submission to a token this server issued changes the respondent flow, and even
that bounds the rows rather than the ratio — a ceiling a real round can reach
still leaves room for fabricated answers beside real ones. No migration; Core
only.

Then the unverified TLS to the deployed database. Every connection to it — the
serverless runtime and every administrative script — used
`rejectUnauthorized: false`, so it was encrypted to whoever answered. Supabase's
root now ships in the repository and is checked on every connection, its
provenance confirmed from two directions, and this was verified against the live
deployed database rather than reasoned about: `select 1` succeeds with
verification on, and the same connection is refused when a different real
authority is supplied (ADR-040). **The migration path stays open**: `prisma
migrate deploy` reaches `DIRECT_URL` through Prisma's own engine on the
session-mode port, which is not reachable from the environment this was made in,
and an unverified change there fails the whole build rather than one request. No
migration and no environment variable; `DATABASE_CA_CERT` exists as an override
and is deliberately unset.

**The count is not kept here.** It is re-derived from the status line of each
record by `npm run lint:audit-count`, which fails when the audit's own summary
disagrees with its records — precisely so that a second ledger in this document
cannot go stale unnoticed, which is what the sentence this replaces had done. As
of 2026-08-24 the audit holds fifty records: forty-two closed, eight closed in
part, none open in full. Every one of the eight names its own remainder, and none
of the eight remainders is engineering work waiting to be picked up.

**The remaining entries were re-checked against current code on 2026-08-22**,
after the owner suspected some had been fixed in passing. Twelve anchors were
opened and read — the per-screen analytics recompute (closed since, above), the
administrator overview's N+1, the worker's missing retry (closed since, above),
the unpinned Python dependencies,
breakdown cell suppression, the login open redirect, the unverified TLS to the
database (closed since, above), the shared secret's fail-open branch, the unlimited attempt beacon,
the share-code alphabet, `clear-db.ts`, and Swagger's unpinned unpkg script.
None had closed on its own; the code at each anchor is what the audit described.
The entries marked `ЗАКРЫТА` in the file are the closed ones, and they are the
only ones. Three of the twelve have since been closed by the slices above —
breakdown cell suppression, the login open redirect and the database's
unverified TLS — and the dashboard comparison and the index half were closed
after that re-check by work that had already landed.

**One owner item, outside the repository.** Rotating `GEMINI_API_KEY` before any
paid round blocks nothing and is still open. The unused Google client secret was
deleted on 2026-08-21 and is no longer an item.

**`DIRECT_URL` has been set on the Vercel project since 2026-08-22**, so the
pipeline that stopped for a few hours that day is running again. It was added
scoped to Production *and* Preview, which is wider than the step needs and
harmless: the step keys on `VERCEL_ENV === 'production'`, so a preview build
skips it and never touches the deployed schema. Two details are worth keeping,
because both are how that afternoon actually went. The value is the `5432`
string, not `DATABASE_URL`, whose `6543` pooled string the build refuses by port
on purpose — that mistake otherwise surfaces as an advisory-lock error about the
database rather than as a wrong variable. And **adding the variable rebuilds
nothing**: two pushes had already failed by the time it existed, and each had to
be redeployed by hand from the dashboard.

Two coverage gaps were found while reviewing what the multi-tenancy work is
tested by, and **both are closed.** The first: `npm run lint:tenant-chokepoints`
now pins both chokepoints, and it is in `verify:core`. Routing every manager path
through `loadManagerContext` or `authorizeManagerRound` had been convention
alone, and `check-composition-root.mjs` explicitly permits a page to resolve the
wiring, so a new page could have read a school unrecorded with no test failing.
Its three rules were each proved against the real tree by breaking it and
watching the check fail. The second: multi-tenancy had no browser-level coverage
— no Playwright spec opened a second school or signed in as an administrator —
so every proof of it was a unit or route test plus the manual walks recorded
above. `a16406f` closed it on 2026-08-21 with `e2e/tenant-boundary.spec.ts`,
which needs a second Playwright server on 3101 and two minted sessions, because
a runtime with no identity provider reads its directory from the password
accounts and cannot hold an administrator at all. Four checks, each watched
failing against a deliberately broken middleware, one mutation per check:
detail in
[`archive/test--multi-tenancy-in-the-browser.md`](agent-tasks/archive/test--multi-tenancy-in-the-browser.md).

That defect, for the record, was that **a platform administrator who belongs to
no school read that school's screens unrecorded whenever exactly one school
existed.** `loadManagerContext` recorded from the request rather than from the
answer — the school had to arrive in `MANAGER_ORGANIZATION_HEADER`, which the
middleware sets from `?school=`, while `resolveOrganizationId` hands back the
only school there is to a request that named none. Most manager requests name
none: a school is chosen once and the other screens carry a round in the URL.
`recordManagerScreenVisit` now takes the school from the loaded context, which
is what `authorizeManagerRound` already did with the resolved round and the
reason the round routes were never affected. The record is therefore taken after
the context resolves, so a page that is then refused has already paid for its
reads — the price of naming the school that was actually read.

**Every phase of
[`multi-tenancy-plan-2026-08-20.md`](multi-tenancy-plan-2026-08-20.md) that was
not deferred is now written and deployed** — 0, 1, 2, 3, 4 and 5. Phase 6, what a
school user may not do, was the one the owner had deferred; he decided it on
2026-08-23 — a school user reads, and every action on a round belongs to the
administrator — and it was implemented the same day (`5089fb2`). Phase 2 needed
no e-mail provider in the end: an invitation is an entitlement, so the
administrator tells the invitee out of band and they sign in. Who may read
`audit_events`, and whether a school sees the visits made to it, was the one
product question these phases deliberately left open; the owner answered it on
2026-08-24 and ADR-055 records the answer as no. With the plan closed, the next
substantial work is no longer in it —
[`product-behaviour-backlog.md`](product-behaviour-backlog.md) §12, the research
instrument, is the standing alternative.

## Deployed state

Two environments exist and no others: local (`docs/local-environment.md`) and
deployed. The Vercel alias named `Production` is an operational staging endpoint.
No real respondents, no production data; database contents are disposable.

### Core (Vercel)

`shalomut-map-demo.vercel.app`. Vercel builds **every** push to `main` on its own,
without anyone asking — observed many times, and the reason a "deployed lags
main" claim is usually a stale document rather than a missing deploy.

**The site is down, and the cause is the plan rather than the code.** Read
2026-11-07: every request answers `402 Payment Required` with
`X-Vercel-Error: DEPLOYMENT_DISABLED`. The account events say the scope went
Hobby → Pro on 2026-10-11 (spend budget $50, set to pause projects) and back to
Hobby by the owner on 2026-10-27; on Hobby an exhausted monthly allowance
disables the deployment instead of billing for it. Which allowance ran out is
on the dashboard's Usage page and was not read. The account also hosts
`ngx-json-render`, which draws on the same allowance. A push does not bring the
site back — the allowance resetting or a paid plan does — and until then the AI
service cannot claim work either, since its claims go to this deployment.
What this repository could do about it was the AI worker's idle polling, about
17 000 invocations a day across three lanes at a 30 s ceiling: the ceiling is
300 s since branch `perf/idle-polling-fits-hobby`, which takes effect on the
Render build that push triggers.

`GET /api/health/` is public and answers `status`, `commit` and
`producedContractVersion`. Since `ca1c6c8` that makes "is the deployed code what
I pushed?" one anonymous request instead of a dashboard reading, and
`VERCEL_GIT_COMMIT_SHA` is confirmed populated on this project. It is a liveness
and identity reading, not a content one.

Environment variables, read 2026-08-17 in the owner's signed-in Chrome, names
only — every value is marked `Sensitive` and none was opened: `AI_SERVICE_URL`,
`DATABASE_URL`, `AI_SERVICE_TIMEOUT_MS`, `AI_WEBHOOK_SECRET`,
`AI_CALLBACK_SECRET`, `MCP_SHARED_SECRET`, `SESSION_SECRET`,
`MANAGER_ADMIN_PASSWORD`, `MANAGER_ORGANIZATION_ID`,
`AI_ANALYTICS_CONTRACT_VERSION`. **`AI_SERVICE_TIMEOUT_MS` is dead** as of
2026-08-20 — nothing in the repository reads it, and the webhook dispatch it
bounded was replaced by the durable job queue. It can be deleted from the
dashboard whenever someone is there.

### AI service (Render)

`shalomut-ai-analytics.onrender.com`, service `srv-d9i8vhnavr4c73ad298g`, Docker,
Frankfurt, free plan, *Blueprint managed*. `GET /health` is public and answers
`commit`, `env`, `privacyThreshold`, `supportedContractVersions` and
`jobPollingEnabled`.

**Reading its commit correctly, because the obvious reading raises false alarms.**
`render.yaml` carries a `buildFilter` over `ai-analytics-service/**`,
`contracts/**`, `Dockerfile` and `render.yaml`, so a Core-only or docs-only push
does not rebuild the service. And when it does build, Render builds the **tip of
`main` as of the push whose contents touched those paths** — not the commit inside
that push which did the touching. On 2026-08-19 the service served `2ad95e9`
while the last commit under `ai-analytics-service/` was `057ce1b`, four commits
below it in the same push; anyone expecting `057ce1b` would have gone looking for
a broken deploy. So: **a service commit behind Core's is the normal resting
state.** Read the two halves as two independent questions.

Two more readings that look like faults and are not. A commit one behind the tip
within a minute or two of a push means a build in flight — poll rather than
conclude. And Render *can* miss a push: on 2026-08-17 a GitHub outage meant
nothing was queued, and `Manual Deploy → Deploy latest commit` fixed it. When a
push that touches the service's paths does not appear, check the deploy list
before rereading the diff.

Environment: sixteen variables, read on the dashboard 2026-08-19, with no linked
environment groups and no secret files, so there is nowhere else a value can come
from — `AI_CALLBACK_SECRET`, `AI_JOB_POLLING_ENABLED`, `AI_JOB_POOL_SIZE`,
`AI_WEBHOOK_SECRET`, `DATA_LAYER_CALLBACK_URL`, `DATA_LAYER_MCP_URL`, `ENV`,
`GEMINI_API_KEY`, `LLM_MAX_REQUESTS_PER_MINUTE`,
`LLM_MAX_REQUESTS_PER_MINUTE_HEAVY`, `LLM_MODEL_FAST`, `LLM_MODEL_HEAVY`,
`MAX_TOKENS_PER_DIMENSION`, `MCP_SHARED_SECRET`, `ONLY_LLM_FOR_PROBLEMATIC`,
`USE_MOCK_MCP`. `LLM_REASONING_EFFORT=low` was read there on 2026-08-20.

Three things that reading settled and are worth not re-deriving. Neither
`LLM_REQUEST_TIMEOUT_SECONDS` nor `LLM_RETRY_BUDGET_SECONDS` is set, so the
deployment runs the code defaults — 90 s inside 300 s. `render.yaml`'s env block
**does** reach the dashboard on deploy. And two variables `render.yaml` marks
`sync: false` are not on the dashboard at all — `LLM_MAX_CONCURRENT_REQUESTS`
(code default `2`) and `VERCEL_PROTECTION_BYPASS`: `sync: false` records an
intention, not a fact.

### Last read

**Both halves serve contract `7.0`, read anonymously on 2026-09-13.** Core
answers `commit: a0e245d` — the tip of `origin/main` — with
`producedContractVersion: 7.0`, source `configured`, and
`producibleContractVersions` `3.0`–`7.0`. The service answers
`commit: effd7b1`, `env: production`, `jobPollingEnabled: true`, and lists
`7.0` among `supportedContractVersions`. `effd7b1` is not stale: the two
commits after it on `main` touch only `docs/`, which the `buildFilter` ignores.

The switch was made the same day in the owner's signed-in Chrome:
`AI_ANALYTICS_CONTRACT_VERSION` went from `6.0` to `7.0` on the Production
entry and on the Preview entry (values are write-only secrets on that project,
so the old value was not read, it was known from `/api/health/`), and
Production was redeployed from the dashboard because a variable change does
not rebuild on its own. The health reading above is that redeploy. **No round
on the instrument has been analysed through the deployment yet** — the
provider's prepayment credit was found depleted on 2026-09-12 (see *Provider
account*), so a round now would return the deterministic fallback with real
provenance saying so, which proves the `7.0` handshake but not the prose.

**The idle poll backoff was read in Render's logs at the moment it changed**, on
2026-08-20 (times GMT+3). The outgoing instance `6tl48` posted
`/api/ai-analysis-runs/claim/` every three seconds — the flat two-second interval
plus the round trip to Vercel. The incoming `7hprp` posted at gaps of 3, 5, 11,
19, 32, 32, 32 s: the 2/4/8/16/30 ladder holding at its ceiling, every answer
`204`. Its startup line reads `Polling with 1 concurrent slot(s), every 2.0s and
up to 30.0s while the queue is empty`. No environment variable was needed;
`AI_JOB_POLL_MAX_INTERVAL_SECONDS` defaults to the ceiling. **The reset is still
unobserved** — no round has been analysed on the deployed service since, so
nothing has snapped the interval back from 30 s to 2 s there.

### Database

Supabase PostgreSQL, region `aws-1-ap-northeast-2` (**Seoul**).

**Nineteen migrations, `Database schema is up to date!`**, read 2026-08-22. The
most recent, `20260822120000_one_index_per_lookup_on_question_answers`, was
applied that day *after* the push carrying its code, which is safe only because
it drops an index; the 2026-08-19 migration before it was applied *ahead of* its
push, which is the order every column change needs.

**Migrations were a hand step, every time, until 2026-08-22.** `npm run build`
now begins with `scripts/deploy-migrate.mjs`, so every Vercel build applies
pending migrations first and fails instead of shipping when it cannot — ADR-031.
**Both directions are proved on the real deployment**, on the same day and in
that order. Without `DIRECT_URL` the build refused in 7 s and the previous
deployment kept serving. With it, the build logged `19 migrations found in
prisma/migrations` against `…pooler.supabase.com:5432` — the direct port, not the
`6543` one — then `No pending migrations to apply.`, and went on to build and
alias in 53 s. Nothing else needs changing, and no other deploy path needs its
own step, because every path ends in a Vercel build.

What the old behaviour cost is worth keeping, because the new rule is shaped by
it. A schema change had to reach the deployed database before or immediately
after its push; in between, Prisma selects the model's columns by name and every
read of the changed table fails rather than falling back. The discriminating
symptom: the previous deployment's own URL still answers correctly while the
Production alias returns 500 — same database, so the difference is the schema
the new build expects. This cost a broken deployment on 2026-08-04. The window
now runs the other way and is shorter — the schema moves ahead of the alias, so
the *previous* code briefly meets the *new* schema — which is why additive-first
is a rule now.

**`npm run db:migrate:deploy` targets the local database**, not the deployed one:
it reads `.env`, which points at local PostgreSQL on purpose. The deployed
database is reached by passing `DIRECT_URL` from `.env.deployed.local` as
`DATABASE_URL`.

The deployed database was last counted **empty** — 0 organizations, 0 rounds, 0
responses, 0 answers, 0 AI runs — on 2026-08-17. One seeded round,
`SHALOM-DEPLOYED` in school `בית ספר הדגמה` with twelve responses, was written
there on 2026-08-19 for the per-dimension re-run walk; its numbers are real and
its Hebrew prose is placeholder shaped to pass the validators, so it is fine for
looking at screens and useless as evidence about wording. `scripts/seed-local.ts`
still refuses any non-loopback host.

### Geography, and the window that closes with the first school

The deployment runs in three places at once: functions in **Washington**
(`X-Vercel-Id` reads `fra1::iad1::…`), the database in **Seoul**, the AI service
in **Frankfurt**. The users are in Israel. Measured 2026-08-15: **one database
query costs ~180 ms**, medians of ten samples. A submit makes several in sequence,
which is where its ~2 s comes from.

**Owner decision 2026-08-15: change nothing for now.** The time-sensitive half is
that the deployed database is empty, so moving its region today is a new project
and a new `DATABASE_URL`; after the first pilot school answers, the same decision
becomes a migration of real answers. The cheap window closes with that school, not
with a date.

## Monitoring

Three UptimeRobot monitors in the owner's own account, free plan, `3 of 50` used.
Nothing in this repository can create or read them; the keyword literals are a
contract with something outside it, and `tests/test_provider_health.py` pins all
six words — a rename would not break anything visibly, it would just stop a
monitor finding its word and leave it reporting Up forever.

| Monitor | Watches | Keyword |
| --- | --- | --- |
| `803671546` — keep-alive | the service's `/health` | `"status":"online"` |
| `803761399` — dead model | `/api/v1/provider-status` | `failing` |
| `803766551` — half-written map | `/api/v1/fallback-status` | `degraded` |

All three are keyword monitors on a five-minute interval, *Start incident when
keyword exists*, e-mail to the account address, no credential of any kind — the
free plan offers no request headers, which is why the status words are published
anonymously (owner decision 2026-08-17, of four options, taken over paying for
the header or adding a second service). The endpoints publish only the word; the
reason, model, counts and timing stay behind `AI_WEBHOOK_SECRET` on
`/api/v1/provider-health`, because *whether the account behind the key has credit*
is exactly the class of fact Core's `/api/health` refuses to publish.

Both watchdogs are proved end to end, not argued: on 2026-08-17 a refused model
reached the owner's inbox in **2m 27s**, and on 2026-08-18 the fallback ratio did
it in **46s**, each incident keeping the response body as its own evidence.

**Three ways to misread these**, all of which have happened:

- **`unknown` is silent by design.** The state lives in process memory, a deploy
  restarts it, and a green monitor after a deploy means nobody has asked the
  model — not that it answered. On 2026-08-18 an incident that had been open for
  **14h 59m** closed itself that way, and the dashboard read as though the outage
  had ended.
- **They watch a provider that fails in use, not one that fails while unused.**
  On a deployment nobody is touching, a dead provider reads `unknown`.
- **The keep-alive's alerts are usually deploys.** A free instance has no
  zero-downtime swap, so any rebuild produces a 502 window. Its one genuine
  incident, 2026-08-07 at 05:01, lasted 5m 5s — exactly one check interval, and
  either a transient timeout or a slept container paying its own cold start. Do
  not upgrade it to a known sleep.

**Still the owner's to create: monitors on Core's anonymous endpoints.** There
are three of them now — `/api/health`, `/api/health/ai-queue` and, since
2026-08-23, `/api/health/observability`. Each was opened anonymously for exactly
this, and nothing walks through any of them yet.

The free plan's fifteen-minute sleep timer is reset by an inbound `GET /health`,
which the service's own outbound polling does not do — scale-to-zero alone is not
a reliable worker. GitHub Actions was tried as the pinger on 2026-08-05 and
measured as unreliable: ten cron windows passed with no scheduled run, while
`workflow_dispatch` finished green in 9s. The `schedule` block is gone; the
workflow remains as a manual wake before a demo or a round. An always-awake
instance would cost nearly the whole 750 free instance-hours a month, so a second
free service does not fit beside it.

## Provider account

Gemini, project `Default Gemini Project`, billing tier `Paid 1`, **prepaid with
auto-reload Off**. That last fact is the operational one: the balance empties, the
API answers `429 RESOURCE_EXHAUSTED` — *"Your prepayment credits are depleted"* —
and whoever notices tops it up. It has depleted three times: on 2026-08-17, on
2026-08-19, and a third time found on 2026-09-12, when the credit ran out during
the first `7.0` eval run. A round ran successfully on 2026-08-20, so the account
had credit then; the owner reported it still depleted on 2026-09-17, and nothing
in this repository can read the balance.

Rate limits are not what causes this and have been ruled out by reading: the
28-day peak for `gemini-3.5-flash` is `27/1K` requests per minute and `160/10K`
per day, two orders of magnitude below the ceiling.

**A depleted account does not stop a run** — it fills the report with this
service's own fallback copy and reports `success`. Check the balance *before*
starting a corpus run, not after.

**A free tier is not a way out**, read from AI Studio's own comparison on
2026-08-19: `gemini-3.5-flash` gets 5 RPM / 250K TPM / **20 RPD** free. That was
first weighed against a round of about 28 calls, and that round was `6.0`: the
two live rounds measured that day sent 27 and 28 requests against a structural
25. The deployment produces `7.0` since 2026-09-13 (*Last read*),
and a `7.0` round is smaller:

- **17 requests on a clean pass, the fewest a round written wholly by the model
  can send** — 8 structured summaries, 1 overall summary, 8 adaptation batches,
  each answered the first time. The 8 metric-insight batches that made a `6.0`
  first pass 25 are not sent, because `7.0` declares
  `usesNarrativeMetrics: false`. Read from `psychologist_node.py`,
  `intervention_nodes.py` and `graph.py`, and counted through the real graph
  with `urlopen` stubbed and no real key — on 2026-09-16 on a synthetic
  research-instrument round, and on 2026-09-17 on each contract's test fixture:
  17 on `7.0`, 25 on `6.0`.
- **51 on a first pass at most.** Each call sends up to `LLM_MAX_ATTEMPTS`
  requests — 3 by default, and `render.yaml` does not set it. Counted the same
  way, a provider whose every answer is refused spends all 51, and the round
  still reports `success` on fallback copy. Replays come on top: the graph
  re-sends what the safety validator or the outgoing check refused, on the heavy
  tier, up to three times and at most the whole round each time, so the code's
  ceiling is four passes of 51 — 204. That is a bound, not an estimate.
- **Its retry share and its rate per minute are unmeasured.** As of 2026-09-17
  no `7.0` round has been analysed through the deployment (*Last read*).

**The conclusion survives, on a narrower reason.** A `7.0` round that retries
nothing fits in the day with three requests to spare — about what each `6.0`
round above sent beyond its 25. On a key nothing else uses that day, the fourth
retry or replayed request, in any mix, is past twenty, and a replay is no way
around it, because both tiers are the same model (below). Past twenty the provider refuses, and a refused call does
not stop a `7.0` round: it ends `success` with fallback copy wherever the model
never answered, which is the depleted account above by another road. Staying
clean also means pacing that key at its own 5 a minute rather than the
deployment's 30, or its `429`s become the retries. So the free tier can finish a
clean `7.0` round on the model whose Hebrew this project verified, and cannot be
counted on to. The only free-tier model with room for retries is the one measured
on 2026-08-09 as splicing Arabic letters into Hebrew words. Enabling billing also
moves a project to the paid tier permanently, so a free-tier key means a
different project rather than a different key.

Both model tiers are `gemini-3.5-flash` since 2026-08-09. **A probe that wants to
reproduce deployed behaviour must read `LLM_MODEL_FAST` first** — `config.py`'s
defaults (`gemini-flash-latest`, `gemini-pro-latest`) are not what the deployment
calls.

Worth deciding at some point: the local `.env`, the eval corpus and
`scripts/local-unlocked-pipeline.ts` all bill the same key as the deployment.

### What a round costs

₪50 was topped up on 2026-08-05 and consumed by 2026-08-17 — ₪50.82 of usage over
28 days, across three days rather than as a slope: ~₪9 on 08-05, ~₪17 on 08-09,
~₪21 on 08-11. That implies roughly ₪0.13 a call and ₪3–4 a round, which is an
inference from two dashboard figures.

The measurement that checked it: same fixture, both settings, at a 40 s request
timeout inside a 90 s budget — unset costs $1.12 a round (₪4.1),
`LLM_REASONING_EFFORT=low` costs $0.37 (₪1.35), **67% less**, with all eight
stones written by the model either way. Read 67% as a floor: the deployment now
waits 90 inside 300, which can only widen the gap.

**Two caveats on that number.** The single-round cost figures came from
`local-unlocked-pipeline.ts` while it still pinned contract `5.0`, so they
describe a round whose adaptation was failing on every dimension rather than the
round the deployment produces; the quality half is measured separately, on
the eval corpus, which runs `7.0` since 2026-09-12. **A `6.0` cost run is still unmade**, and it should be taken
off a round run for some other reason, after the key is rotated.

## Contract and AI runtime

Runtime contract details and the rollout rule are canonical in
`docs/ai-contract-version-matrix.md`; do not reconstruct them from old rollout
plans. What belongs here is the operational reading.

- Contract `7.0` completed its consumer-first rollout on 2026-09-13. Deployed
  Core explicitly produces `7.0`; unset configuration remains `5.0`, the rollback
  value, which refuses to analyse a round on the research instrument. Core can
  produce `3.0`–`7.0`; callback and parser support spans `1.0`–`7.0` on both
  deployed health endpoints, read 2026-09-17.
- **A silent provider does not fail a dimension on `6.0` or `7.0`.** The
  structured summary — and on `6.0` the metric narratives — fall back to
  aggregate-derived copy and the round reports `success`. Read
  `ai_deterministic_summary_ratio_sample` **before** reading any round as evidence
  about the prompts: on a rate-limited key it is close to 1 while
  `ai_jobs_succeeded` looks healthy. On a `6.0` round read
  `ai_deterministic_metric_narrative_ratio_sample` *beside* it, not instead — a key
  that answers the short prompt and times out on the longer one shows a healthy
  summary ratio with derived narratives underneath. A `7.0` round has no metric
  narratives and emits no such sample.
- **`ai_jobs_rearmed` no longer exists.** It counted re-arms of the automatic
  analysis path, removed on 2026-08-17 when analysis moved to round closure. Point
  anything that watched it at
  `ai_jobs_failed{failureCode="round_validation_failed"}`, which measures the
  residual race from the other end. A dashboard built on the old counter reads as
  a metric that stopped rather than one that was retired.
- **`failureReason` is a prefix, not a value.** Since 2026-08-09 a provider
  failure appends its reason — `provider_unavailable_missing_api_key`,
  `_http_429`, `_retry_budget_exhausted`. A query matching the old single value
  must group by prefix.
- **A per-dimension re-run is not a contract change.** Since 2026-08-19 a run may
  name the dimensions it rewrites; the service asks the provider for those only
  and starts the rest from the stored map, and the callback is an ordinary
  eight-stone payload of the round's contract with every number recomputed.
  There is no partial-payload shape and no merge step, and
  `verifyAiResultAgainstRound` is untouched. An empty list still means the whole
  round. `PROJECT_CONTEXT.md`
  ADR-024 owns it. Exercised on the deployed stack 2026-08-19: a re-run of
  `balance` came back `succeeded` with eight stones, `balance` at `attempts: 3`
  and the other seven carrying the previous paragraphs verbatim at `attempts: 1`.
- **The immutable input snapshot no longer has this justification.** A durable run
  refetches the round's aggregates rather than owning a snapshot, so a response
  landing mid-analysis fails the callback with `round_validation_failed`. Since
  analysis starts at closure and a closed round refuses submissions, the ordinary
  way responses moved under a run is gone. Anyone reviving that plan needs a
  different reason.

**Deployed but never exercised through a deployed round:** the 90 s request
timeout, the 300 s budget, `scope=` on the provider log lines, the error-level
`token_budget_exhausted`, the map's deterministic-summary notice and the
dimension screen's re-run button. The last two are behind the manager login and
need the owner signed in to the connected Chrome. The numbers behind the first
four come from local rounds, where the slowest call differed by roughly 2x
across two otherwise identical rounds — so 90 s is 1.8x a maximum that is itself
unstable. If a round ever exceeds it, `LLM_REQUEST_TIMEOUT_SECONDS` can raise it
without a code change; that, more than the number, is what changed.

## Operational invariants

- Confirm the database and environment before any write, so work does not land on
  the wrong target. Clearing, reseeding, resetting and migrating need no
  data-preservation ritual at the design stage.
- Keep respondent identity and sub-threshold detail out of every manager and AI
  boundary.
- Deployed manager auth requires `SESSION_SECRET`, `MANAGER_ADMIN_PASSWORD` and
  `MANAGER_ORGANIZATION_ID` while it still signs in with a password. Once the
  four `OIDC_*` variables are set the password stops being a way in at all and
  `MANAGER_ADMIN_EMAIL` becomes the seed for the first platform administrator;
  machine boundaries use their own shared secrets either way.
- The deployed producer switch is configuration, not a silent fallback. Unknown
  contract versions fail closed.
- Parallel agents use separate branches, worktrees and active task files.

## External blockers and approval gates

This section owns the operational ones — secrets, monitors, provider account,
deployment configuration — and the reasoning for each stays here.
[`open-decisions.md`](open-decisions.md) indexes these together with the product
decisions and methodology questions that live in other documents, so that "what
is waiting on a human" can be read in one place. It copies no reasoning from
here; when the two disagree, this section wins.

**Open, and the owner's own hands:**

1. **Rotate `GEMINI_API_KEY`, 2026-08-20.** It was printed in full into an agent
   session transcript and a scratch file — a shell presence-check written as
   `${VAR:-fallback}`, which expands to the value when the variable is set. The
   scratch copy was redacted; the transcript cannot be. This is the billed key, so
   the exposure is a spending risk as well as an access one, and it is more
   current than the four credentials below. Do this before any paid round.
2. **Rotate the four credentials previously exposed in a private design-stage
   transcript**, before the first real respondents. An accepted deferred gate, not
   a blocker for local or documentation work.
3. **Generate `MANAGER_ADMIN_PASSWORD` with `openssl rand -hex 32`** during that
   rotation, and do not choose one by hand. This replaced the Upstash gate on
   2026-08-10. **Nothing in the code enforces it, by decision** —
   `ManagerAuthenticationService` requires the variable to be non-empty and would
   accept `123`. That is why it is written here and in `.env.example` rather than
   left to judgement.

   **Re-read this gate once the OAuth client exists (2026-08-20).** On a runtime
   with an identity provider the variable is not a credential and not a way in:
   `/api/auth/login` refuses before it looks at any password. What still matters
   there is `MANAGER_ADMIN_EMAIL`, which decides who becomes the first platform
   administrator, and which is a name rather than a secret — anyone who can set
   it can already grant themselves everything, so it is protected by the
   deployment's own access and not by its entropy.

   **The Google OAuth client exists as of 2026-08-21.** *Shalomut Map —
   deployed*, a Web application client in the `Default Gemini Project`
   (`gen-lang-client-0236547395`), created by the owner from a form an agent
   filled in. Its consent screen is *Shalomut Map*, **External** and in
   **Testing**, with `shteynumaks@gmail.com` as the single test user — in that
   state no other address can sign in at all, whoever they are. Redirect URIs:
   the deployment's callback plus ports 3000, 3210 and 3212 on `localhost`, each
   listed both with and without a trailing slash. The local half is documented
   in
   [`local-environment.md`](local-environment.md).

   **All five variables are set and the deployment signs in with Google
   (2026-08-21).** Walked end to end: `/login/` offers only the organizational
   account, `POST /api/auth/login/` answers `403 PROVIDER_REQUIRED` before
   reading a password, `GET /api/auth/oidc/start/` redirects to Google carrying
   the registered `redirect_uri` with its trailing slash, and the callback
   returns signed in. The bootstrap fired once: `managers` holds exactly one
   row, `shteynumaks@gmail.com`, `is_platform_administrator: true`, created
   11:17:43 — five seconds before the session it issued — and no membership. The
   fifth value, `OIDC_CLIENT_SECRET`, was added by the owner; Google no longer
   shows a client secret after creation, so it came from `+ Add secret` and the
   original `****CrUr` was left unused and **was disabled and then deleted on
   2026-08-21**, in that order and with a full sign-in between the two steps, so
   the client now holds exactly one secret and the console's
   more-than-one-secret warning is gone. Signing in was walked again after the
   deletion and still works. Google warns that a secret change takes five
   minutes to a few hours to take effect, so neither walk proves by itself which
   secret the runtime holds; what does is that the deployment has been
   authenticating since the owner added `****whGu` and redeployed. The other
   four, on
   Vercel, scoped to **Production only** and **not** marked Sensitive:
   `OIDC_ISSUER=https://accounts.google.com`,
   `OIDC_CLIENT_ID=921662152966-oqth23ooibkr1cs3vvvqbpjbsq40pacg.apps.googleusercontent.com`,
   `OIDC_REDIRECT_URI=https://shalomut-map-demo.vercel.app/api/auth/oidc/callback/`
   and `MANAGER_ADMIN_EMAIL=shteynumaks@gmail.com`. Two deliberate choices
   there. **Production only**, because a preview deployment's URL is generated
   per build and cannot be registered with Google, so previews keep the password
   door — which is also why `MANAGER_ADMIN_PASSWORD` stays. **Not Sensitive**,
   unlike every older variable here, because none of the four is a secret and a
   Sensitive value cannot be read back — and the one failure this setup invites,
   `redirect_uri_mismatch`, is diagnosed by reading exactly this string.

   **The trailing slash in `OIDC_REDIRECT_URI` is not a typo** —
   `next.config.ts` sets `trailingSlash: true`, the unslashed spelling answers
   `308`, and Google matches the string byte for byte in both the authorize
   request and the token exchange.

   **The password door is closed on Production and `MANAGER_ADMIN_PASSWORD` no
   longer opens anything there.** It still opens Preview, which keeps the
   password because a preview URL cannot be registered with Google. The consent
   screen is still **External / Testing** with one test user, so no address but
   `shteynumaks@gmail.com` can sign in to Production at all — that is the
   current access control, ahead of any manager row.

   Phase 1 of the multi-tenancy plan is now verified against the real provider
   rather than a stand-in, and phase 4's administrator screen has run on the
   deployed endpoint for the first time: one school, its round named and its
   status shown, `12 תשובות · התוצאות פתוחות`, and the platform-administrator
   list naming the bootstrapped row.
4. **Create uptime monitors on Core's three anonymous endpoints** —
   `/api/health`, `/api/health/ai-queue` and `/api/health/observability`. All
   three were opened anonymously for exactly this, and nothing walks through any
   of them yet. The third is the one that grew teeth on 2026-08-23: it answers
   `503` when a submission was lost, when the suggestion button keeps failing,
   when analyses are being written without the model, or when the AI service
   returns a payload the contract refuses.
5. **Decided 2026-08-23, and what is left of it is item 4.** Where the
   observability lines land was an open question on this list; the answer is
   this product's own Postgres rather than a third party, and both the counters
   and the caught errors now reach `operational_events` with a thirty-day
   retention (ADR-041, `docs/observability.md`). What that does not do is
   notice — the `503` is the notification, and it reaches nobody until a monitor
   is pointed at the endpoint.
6. **The copyright line in `NOTICE`.** It reads `Copyright (c) 2026 Maxim
   Berenshtein`, taken from the Git author of 692 of 806 commits; 88 commits
   between 2026-06-16 and 2026-07-25 were authored from a `zoominfo.com` address —
   the same person under an email inherited from another machine, which `.mailmap`
   now reports as one contributor without rewriting anything. Whether personal
   ownership is the correct claim depends on an employment agreement no agent can
   read. It is a one-line change to a public file.
7. **The methodologist's item-to-dimension mapping**, which blocks phases 5 and 6
   of `docs/default-research-instrument-plan-2026-08-14.md`. It blocked phase 3
   too until 2026-08-15, when the respondent gained every widget the new
   instrument needs; the plan still marks that phase as waiting and is a dated
   plan, so it is `PROGRESS.md` that says what shipped. The questions are written
   and ready to send in both languages —
   `docs/methodologist-questions-2026-08-15-{ru,he}.md`, six of them since
   2026-08-17. Since 2026-09-12 a proposed answer to all six exists —
   `docs/methodologist-questions-analysis-2026-09-12.md` — and the owner
   accepted its §2 mapping as the working one, so the instrument is authored in
   `src/lib/research-instrument.ts` under it. The methodologist's confirmation
   is still wanted and no longer blocks authoring; what it would change is a
   row of that table and the module beside it. Contract `7.0` — the one
   `6.0` could not be amended into — is published and accepted by both
   runtimes in `main` since 2026-09-12 (ADR-056), with a complete local round
   proven across the boundary; the swap landed 2026-09-12 (ADR-004 as
   amended): every new round is born with the instrument. Deployed 2026-09-13:
   both runtimes serve `7.0` and Core produces it (*Last read* above). What
   stands between it and a school is now one analysed round on the instrument
   through the deployment, which waits on the provider credit top-up.
8. **Naming a pilot school with a date**, which is what still gates the 2026-08-10
   strategy sweep, and the wording of its axis 1 (Chief Scientist directive) and
   axis 7 (fair-use commitment, and how small a staff room is too small to measure
   safely). Both are legal and editorial judgement, not engineering.
9. **How many rounds the deployed service analyses at once — answered in the
   code, and what is left of it is the provider tier and a timed `7.0`
   round.** This entry said `AI_JOB_POOL_SIZE` was `1` until 2026-08-23; it has
   been `3` in `render.yaml` since `ce6d1b0` the same day, and the entry was
   simply stale — the `Now` section above knew about the three-lane pool while
   this one still described the world before it. Three is not a guess, but its
   divisor was measured on `6.0`: a round of that contract was about 28 calls
   over three minutes, near 11 a minute, and the deployment's real pace is **30,
   not 60**, because `render.yaml` points `LLM_MODEL_HEAVY` at the fast model
   and one name means one queue at the stricter tier. 30/11 is three. Read the
   pace off `requests_per_minute_for`, never off `LLM_MAX_REQUESTS_PER_MINUTE`.

   **On `7.0` the arithmetic keeps its form and loses its divisor.** Lanes are
   still the pace over one round's requests a minute, and the pace is still 30.
   The round is what changed: 17 requests on a clean pass where `6.0` sent 25,
   and up to 51 on a first pass that retries every call (*Provider account*).
   Fewer requests need not mean fewer a minute. The eight metric-insight batches
   `7.0` stopped sending were a phase of their own — the graph waits for every
   summary, then every batch, then the round sentence, then the adaptations —
   so the round lost minutes along with requests; and a new round's calls now
   carry the research instrument, which no `6.0` round could. The rate can have
   moved either way, no `7.0` round has been timed, and 17 over the old three
   minutes would be an invented divisor. **Three stays as deployed** — derived
   for `6.0`, not shown wrong for `7.0` — and waits to be re-derived from the
   first `7.0` round the deployment analyses: its requests over its duration.

   **What is still the owner's:** whether the real provider tier allows more
   than 30 a minute. Nothing in the repository can read it, and it is the
   ceiling above every number here. On the `6.0` divisor, raising the pool past
   three without raising the pace buys nothing — a fourth lane queues behind the
   pace while still holding a lease and polling on its own.

   **A second Render instance stopped being forbidden on 2026-08-23**, and that
   is a change of fact rather than of advice. It used to be unsafe because
   `provider_rate_limiter` was per-process, so two containers kept two private
   counters and together exceeded the quota — the `429` that killed every early
   live round. Core now names every worker holding a live lease and each process
   divides the pace by how many processes those ids stand for (ADR-053), so two
   containers spend one quota. Lanes remain the cheaper knob, because they share
   one queue where instances divide it: a second instance buys resilience and a
   second cold start, not more provider throughput. Nothing about the deployment
   was changed by that work — three lanes, one instance, before and after.

**Standing rule:** explicit bounded approval is required before changing secrets,
credentials, authentication configuration or deployment aliases.

## Decisions that are closed, recorded so they are not reopened

- **A goal gains no owner, due date or plan of steps, and no number beside it** —
  owner, 2026-08-09, both as "no". Fields would make this task management rather
  than measurement, and a number beside a goal would assert through layout the
  causal link the AI copy is forbidden to assert. Reasoning in backlog §5 and
  ADR-015.
- **Excluding respondents from a published basis is closed** on the number of
  published bases — `PROJECT_CONTEXT.md` ADR-022 — and no methodologist answer
  reopens it. Question 6 of the methodologist files says so up front, so that a
  positive answer about attention checks cannot be read as permission.
- **Upstash is prepared, stays off, and is not a pre-pilot gate** — owner,
  2026-08-10, revised the same day. Its code path was exercised against a stub
  speaking the REST pipeline API and fails open in both shapes. Switching it on is
  two environment variables and no code change; doing so makes Upstash a fourth
  processor and a subprocessor-list entry. The reasoning for the swap: a shared
  counter rescues a weak password and does not make one safe, so the password is
  the gate that actually protects a school's answers.
- **Password-strength enforcement was built and withdrawn**, owner 2026-08-10, and
  waits on a second manager. It refused a deployed runtime a password under
  sixteen characters, with fewer than eight distinct ones, or a well-known value,
  and was verified in both directions over HTTP against a production build. The
  code sits unpushed on the local branch `fix/manager-password-must-be-strong` —
  **this worktree only**, on no remote. If that branch is lost, backlog §8 is the
  record and the work is a couple of hours.
- **`fix/refuse-asserted-causes` is a decided no**, owner 2026-08-05, not a
  deferral. The rule refused asserted causes at runtime, worked, and cost 8–14% of
  the map's model-written prose — eight of its eleven refusals were the model's own
  caveats about the sample. The branch stays as the measurement. If ever
  revisited, its own note says fix the subject rather than the mechanism: refuse a
  cause attributed to the school or to people, allow one attributed to the data.
- **A published contract may gain an optional additive field and nothing else** —
  owner 2026-08-05, settled as an explicit clause in ADR-002 rather than by opening
  `7.0`. The load-bearing conditions are that absence keeps the version's previous
  meaning and that the consumer accepts before the producer emits. The rule rests
  on validation that checks known fields without enumerating keys, so a validator
  that ever starts rejecting unknown keys revokes it.
- **The respondent consent wording is approved**, owner 2026-08-17. What stays
  open is not the wording but what it commits to: the "no per-question timing"
  half describes what is *collected*, so any later feature that measures per step
  re-opens the sentence rather than merely extending a schema.
- **Two CI gates were considered and declined on 2026-08-07**: a mutation-score
  threshold (the score moves for reasons unrelated to test strength) and a
  line-coverage threshold (it would have been green throughout the period when
  ~90 validator rules could be deleted silently). A nightly full mutation run was
  declined as a number nobody would read.

## Lessons that have each cost a session

- **Ask the remote for `main`, never a tracking ref.** Work reaches `main` in this
  repository without an agent running `git push` — seven separate observations,
  and once a written claim about what was unpushed became false between being
  written and being committed. Ask as late as possible, and ask again before
  calling anything unpushed.
- **Ask before trusting a branch's numbers, not only before pushing them.** Two
  sessions fixed the same request timeout from different evidence and neither
  knew; the same happened to a dropped log line and to the usage line. A branch
  published and left for a day is the shape that produces this.
- **A push refused with `fetch first` means `main` moved.** Rebase and push again;
  it is the ordinary case here, not a fault.
- **A `cancelled` browser smoke on `main` means a later push arrived.** The
  workflow declares `concurrency: browser-smoke-${{ github.ref }}` with
  `cancel-in-progress`. Look for the workflow's own concurrency group before
  reading it as a break.
- **Probe gated paths with `-I`, not `-L`.** Every gated path answers `307` to
  `/login?next=…`, so `curl -sL … | grep` reads the login page and reports a
  build that has not landed. This produced a false negative for a dozen polls.
- **The CSS-hash trick for identifying a deployed build is dead.** Use the
  `commit` field on either half's health endpoint, or a route that exists only in
  the new build.
- **Outbound reachability to `*.vercel.app` varies by container.** Treat a failed
  request as a fact about the container, not about the deployment.
- **`git status` can hide untracked files here** — the untracked cache has gone
  stale once. Confirm with `git ls-files -o --exclude-standard`.
- **`.env.local` overrides `.env`**, in `scripts/local-stack.mjs` and in Next.js
  both. It once pinned `AI_ANALYTICS_CONTRACT_VERSION=5.0` silently, so a local
  run was exercising a lighter contract than the deployment produces. The stack
  banner prints the version it resolved; read that line after changing any env
  file.
- **A stale dev server can fake a layout bug.** Verify signed-in screens against a
  production build on its own port rather than against `next dev`.
- **A TLS parameter a library does not recognise is silently ignored, not
  refused.** Prisma's PostgreSQL connector accepts only `prefer`, `disable` and
  `require` for `sslmode`, so `verify-full` — which Supabase's own documentation
  suggests — falls back to `prefer` and connects happily to a decoy authority.
  `sslrootcert` and `sslcert` are read by nothing. A "fix" written from the
  documentation alone would have shipped as a placebo that reads as verification.
  Prove a security parameter from both sides — with the right certificate and
  with a wrong one — or it proves nothing.
- **A Playwright read is not a Playwright assertion.** `toHaveURL` resolves when
  the address bar agrees, not when the new document has rendered, and
  `allInnerTexts()` does not retry. Three assertions in the administrator-console
  spec read the page in that gap and failed once every several runs. Assert
  through a locator; `expect(await …)` in an e2e spec is the shape to look for.
- **Every worktree needs its own `ai-analytics-service/.venv`**, created with
  `pip install -e ".[dev]"` — plain `-e .` installs no pytest. `npm test` drives
  the real Python pipeline through it, and `npm run lint:interpreter` fails on a
  `python3` spawned by name anywhere.

## Next operational check

Before the next deployment-sensitive task, compare `origin/main` with deployed
Core and the Python service, then record only fresh read-only evidence in the new
branch task file. Both halves are one anonymous request each; the rules for
reading the service's commit without raising a false alarm are under
**Deployed state** above.

The last such comparison was made on 2026-09-13, after the contract `7.0`
switch: Core answered `a0e245d` — the head of `main`, so the deployment was
current — and the service `effd7b1`, the expected resting gap rather than a
missed deploy: the two commits after it touch only `docs/`.

**What an agent starting here should know about what is left.** Read
[`open-decisions.md`](open-decisions.md) first: since 2026-08-25 it indexes every
open owner decision and external input, and this paragraph is the argument for
why that index is where the answer lives rather than here. As of 2026-08-25
`docs/agent-tasks/active/` holds nothing — the last file, the index itself,
landed on `main` as `ecb388c` and is archived — and the 2026-08-21 audit has no
fully open record: fifty findings, forty-two closed and eight closed in part. Every one of
the eight names its own remainder, and **none of the eight remainders is
engineering work waiting to be done** — each is either an owner decision (what
the product retains, what a respondent flow costs, whether Upstash goes on), an
environment scope only the owner can change, a product feature gated on the
first pilot school (bulk onboarding), or a considered hold recorded as such (the
breakdown's second read). The one large product outcome — replacing the default
questionnaire with the owner's research instrument — has its machinery built
through phase 4 and waits on the methodologist's item-to-dimension mapping. So
the honest next step is not on this list: it is a decision or an external input,
and picking work here means picking which of those to ask for.

That was tested on 2026-08-25 by looking for work that needed nobody, and it
held: what turned up was three small items and no fourth — documents that had
outrun the code, a publishing transformation nobody had written down, and the one
caller ADR-051 had missed. All three are done. The answer to "what is left to do
in code" is still a question for the owner or the methodologist.

## Published documents

The three HTML documents under `docs/` also exist as artifacts on claude.ai. They
were republished through the script below on **2026-09-18**, the last date the
two sides are known to have been level, from the pages as committed in `42abc5b`
on `docs/html-pages-catch-up` — which `main` has held since `6c06ceb`, and which
the documents still match byte for byte. That stops being true the moment a
document changes without a republish. `docs/README.md` owns the rule.

**Publishing is `npm run docs:publish -- docs/<page>.html` since 2026-08-25**,
and was an undocumented hand transformation before that. A repository document is
a whole HTML page; the platform wraps content in its own skeleton and injects its
own mermaid, so publishing means handing over the body alone, without
`<!doctype>`/`<html>`/`<head>`/`<body>`, without the `claude-mermaid-runtime`
block, and with `<title>` inside the first 8 KB. The script does that, opens the
body with a comment naming the repository file the page came from, and refuses
the ways it can go wrong; `scripts/publish-doc.test.mjs` is a gate in
`verify:core`, so a document that stops publishing fails before anyone tries.

**The 2026-09-17 republish ended what the hand version left behind.** The
2026-08-20 pass dropped the two `vendor/` script tags but not the `<style>`
between the same markers, so two published pages carried that rule twice. Read
back after the republish, each of those two pages carries one runtime block, the
platform's own.

**The source comment is back, in the script and in all three pages.** The hand
version opened each body with a comment naming the page's repository file and
warning that an edit made on claude.ai is lost; the script never wrote it, so the
2026-09-17 republish dropped it from all three pages. Since 2026-09-18
`scripts/publish-doc.mjs` writes it, deriving the path from the input file and
refusing a file outside the repository rather than publishing somebody's home
directory. The three pages were republished the same day for that comment and
nothing else — the documents had not changed — and read back afterwards, each
carries the comment naming its own file.

**The platform's mermaid is not the repository's.** Read from the stored pages on
2026-09-17, it loads mermaid `11.16.1` where `docs/vendor/` ships `11.15.0`, takes
each diagram's text, so an escaped `<br/>` arrives as a line break, and draws
without waiting for web fonts. The last is why a page that looks right from disk
can clip labels once published; `docs/README.md` carries the rule that follows.
