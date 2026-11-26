# Scale factory — staging research materials

## Metadata

- Branch: `claude/brave-lamport-j5pflg`
- Base branch: `main`
- Base commit: `324e399`
- Current HEAD: the commit that adds this file
- Status: staging committed; waiting for the owner to create the separate repository
- Last updated: 2026-11-26
- Last agent/tool: Claude Code (cloud session)

## Objective

Keep the first materials of a separate project — a catalog of
workplace-wellbeing scales and an agent pipeline that writes questionnaire
items — safe in Git until that project has its own private repository.

## User-visible outcome

`docs/scale-factory-research-2026-11-26/` exists on this branch with its own
README; `docs/README.md` indexes it as staging; `docs/open-decisions.md` carries
item 27 (SMBM commercial licence).

## Context

The owner discussed, in a chat session, an engine that assembles questionnaires
from validated scales for schools and businesses, then a pipeline where agents
write their own items. Research agents produced 16 scale cards and two source
lists; the session produced a 35-skill plan and a diagram.

## Scope

- Add the staging folder, its README, the index entry and open decision 27.

## Non-goals

- No Shalomut code, contract, schema or skill changes.
- No implementation of the scale factory in this repository.

## Acceptance criteria

- The folder carries no item texts of any scale, no secrets and no private AI
  session URLs.
- `npm run lint:skills` and `npm run lint:doc-numbers` still pass.

## Relevant repository instructions

`AGENTS.md` (documentation lifecycle, no private AI URLs), `docs/README.md`.

## Relevant architecture and contracts

None touched. The SMBM finding refers to `src/lib/research-instrument.ts`
without changing it.

## Decisions made

- Staging inside `docs/` with a dated folder name, indexed under historical
  plans and evidence, marked "not for implementation in this repository".
- The private artifact link in `skills-plan.md` was replaced by a relative link
  to `agent-pipeline.html`.

## Assumptions

- The owner will create a separate private repository; the folder moves there
  whole.

## Completed

- Folder, README, index entry, open decision 27, this task file.

## In progress

None.

## Remaining

- Move the folder to the new repository once it exists, then remove it here
  and archive this task file.

## Changed files

- `docs/scale-factory-research-2026-11-26/**` (new; includes the draft ADR for the retrieval contract)
- `docs/README.md`
- `docs/open-decisions.md`
- `docs/agent-tasks/active/claude--brave-lamport-j5pflg.md` (new)

## Verification evidence

### Passed

Recorded in the commit message of the commit that adds this file.

### Failed

None.

### Blocked or not run

`verify:core` as a whole was not run: the change is documentation only.

### Environment

Cloud container, Node from the repository.

### Residual risk

Card facts rest on web sources an agent opened; none has been reviewed by a
methodologist.

## Failed approaches

None.

## Known risks

The folder is staging; if the new repository is never created it becomes an
orphan here.

## Approval gates

None for this change.

## Questions requiring an owner decision

- Name of the separate private repository.

## Next concrete step

When the owner names the new repository: attach it to the session, move
`docs/scale-factory-research-2026-11-26/` there in one commit, then remove it
from this branch together with the `docs/README.md` entry, keep open decision 27
pointing at the card's new location, and archive this file.
