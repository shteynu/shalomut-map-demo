# Review of the external "Contract v7.1" draft

## Metadata

- Branch: `docs/contract-v7.1-addendum-review`
- Base branch: `main`
- Base commit: `2835ccb`
- Current HEAD: the commit that adds this file
- Status: ready for review; documentation only
- Last updated: 2026-09-30
- Last agent/tool: Claude Code (cloud session)

## Objective

Check how far an external draft addendum ("Contract v7.1 — Framework-anchored
output + Action chain") applies to this repository, and carry out what the
review found applicable.

## User-visible outcome

None in the product. A dated review document and two new owner questions.

## Scope

- `docs/contract-v7.1-addendum-review-2026-09-30.md` — the review.
- `docs/open-decisions.md` — items 27 and 28 added; item 14 removed from the
  open list because `product-behaviour-backlog.md` §5 records it answered on
  2026-08-09; the two goal decisions added to "Decided or conditional".
- `docs/README.md` — the review indexed under historical plans and evidence.

## Non-goals

- Any code change. See `Failed approaches`.
- Rewriting the external draft; it is not stored in the repository.

## Decisions made

- The goal "outcome check" is not shipped: it contradicts the owner decision
  of 2026-08-09 that no number is shown beside a goal.

## Completed

All of the scope above.

## Remaining

Owner answers to `open-decisions.md` items 27 and 28.

## Changed files

The three documents in `Scope` and this task file.

## Verification evidence

### Passed

- `npm run lint:doc-numbers`, `npm run lint:skills`, `npm run lint:audit-count`,
  `npm run lint:docs-publish`, `git diff --check`.
- Every relative link in the review and in `open-decisions.md` resolves.

### Blocked or not run

- `verify:core` was not run on the final diff: it is documentation only, and
  the selection matrix row for Markdown is what ran.

### Environment

Local cloud container.

## Failed approaches

- Showing, on `/goals`, the goal's dimension delta in the first round measured
  after the goal was chosen. Implemented with tests; `npm run typecheck`,
  `npm run lint` and `npm test` (1705 tests) passed on it. Withdrawn
  uncommitted on finding the 2026-08-09 decision; the review §5 describes it.

## Questions requiring an owner decision

`open-decisions.md` items 27 and 28.

## Next concrete step

The owner reads the review and answers items 27 and 28, or merges the branch
as a record if neither is wanted now.
