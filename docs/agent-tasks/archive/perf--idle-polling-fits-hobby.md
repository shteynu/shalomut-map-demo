# The AI worker's idle polling fits Vercel Hobby

## Metadata

- Branch: `perf/idle-polling-fits-hobby`
- Base branch: `main`
- Base commit: `2835ccb`
- Current HEAD: `5807fb4` on `main`, plus the commit that archives this file
- Status: landed — the owner pushed `5807fb4` to `main` on 2026-11-07
- Last updated: 2026-11-07
- Last agent/tool: Claude Code

## Objective

Cut what the AI service's idle job polling costs Core on Vercel, because the
project is on the Hobby plan since 2026-10-27 and the deployment answers `402
DEPLOYMENT_DISABLED` — on Hobby an exhausted monthly allowance disables the site.

## User-visible outcome

None while the site is disabled. Once it is back, a round closed after a quiet
stretch may wait up to five minutes (was thirty seconds) before a worker claims
it; the manager's screen keeps re-checking every 30 s meanwhile.

## Context

Billing read through the Vercel MCP for 2026-10-25 (Pro, quiet day): ~3.8
GB-hours of provisioned memory, ~8k CDN requests, ~$0.010 of function
invocations (≈17k at list price) and ~$0.014 of active CPU (≈0.11 h). That is
three lanes of `AI_JOB_POOL_SIZE` polling at a 30 s ceiling. Which Hobby
allowance actually ran out was not read: billing records stop at the downgrade,
and the Usage page is dashboard-only.

## Scope

- `AI_JOB_POLL_MAX_INTERVAL_SECONDS` default 30 → 300 in `config.py` (the
  existing clamp is 300, so no new range), its test, both `.env.example`.
- Prose that quotes the ceiling: service README, `ai-analysis-run-lifecycle.md`,
  `ai-analysis-jobs.html`, `ai-analysis-run-mechanics.html`, and the stall
  threshold's comment in `src/lib/server/ai-analysis-worker.ts`.
- Handoff: the Core (Vercel) section records the 402 and its cause.

## Non-goals

- Choosing the plan (Pro vs Hobby) — the owner's billing decision.
- Idle lanes waiting on one leader lane; at 300 s three lanes are ~870 polls a
  day, which did not justify new coordination code.
- Republishing the HTML documents as artifacts.

## Decisions made

- Change the code default rather than set an override in `render.yaml`: the
  doc-number gate reads the default from `config.py`, so the documents and the
  deployed value stay one number.
- `AI_ANALYSIS_QUEUE_STALL_AFTER_MS` stays at 10 minutes: a live worker is now
  at most 5 minutes late, and the sleeping-instance path (≈6.5 min) is unchanged
  because a woken worker starts at the 2 s base.

## Completed

- Code, test, env examples and documents as in Scope, in `5807fb4`, now on
  `main`.

## Remaining

- Not yet observed at archive time: the four GitHub Actions runs on `5807fb4`
  were still in progress, and Render's `/health` still answered `commit:
  3037cc7` — the rebuild the push triggers had not landed.
- After the site is back: read Render's startup line, which should say `up to
  300.0s while the queue is empty`, and the Vercel Usage page a few days later.

## Verification evidence

### Passed

- `.venv/bin/python -m pytest -q` in `ai-analytics-service` (no
  `GEMINI_API_KEY`): 639 passed.
- `npm run typecheck`: exit 0.
- `npm run lint:doc-numbers` (gate and its tests): exit 0, 27 claims across 4
  documents.
- `git diff --check`: exit 0.

### Failed

- None.

### Blocked or not run

- Deployed check: the Vercel deployment is disabled (`402`), so nothing deployed
  can be observed.
- `npm test`, `npm run build`, `npm run lint`: the TypeScript change is one
  comment line.

### Environment

local

### Residual risk

- The 17k-invocations figure is derived from cost at list price, not read as a
  count.
- If the exhausted allowance is not one polling drives (bandwidth, build
  minutes, `ngx-json-render`), this change alone does not keep the site up.

## Approval gates

- Plan/billing on Vercel and the push to `main` are the owner's.

## Next concrete step

None on this branch. Outside it: confirm Render's `/health` reads `5807fb4`, and
read the Vercel Usage page to see which allowance ran out.
