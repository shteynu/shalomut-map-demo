# Restyle Shalomut Map to the Organic design system with instant rollback

## Metadata

- Branch: `feat/organic-design-system`
- Base branch: `origin/main`
- Base commit: `324e3995d4bdf115539642ad14a5d03ad65264d6`
- Current HEAD: `a5a69cc` (prior to archive commit)
- Status: completed & landed on `origin/main`
- Last updated: 2026-12-02
- Last agent/tool: Antigravity

## Objective

Adopt the Organic design system (`mockups/PLAN.md` and `mockups/Shalomut Organic.html`) across Shalomut Map without breaking any product functionality, accessibility invariants, privacy gates, or E2E guards, while keeping rollback trivial at both runtime (`SHALOMUT_DESIGN_SYSTEM=classic` / `NEXT_PUBLIC_DESIGN_SYSTEM=classic`) and Git levels (`git revert a5a69cc`).

## User-visible outcome

Every Shalomut Map screen renders in the warm Organic aesthetic (warm sand `#f5ead8`, surface `#ebddc5`, card `#f9f4ed`, charcoal ink `#201e1d`, terracotta accent, Sage/Honey/Rose OKLCH status ramps, Caprasimo + Varela Round display typography and Figtree + Assistant body typography, consolidated type scale fixing Survey Builder H1 83.2px → 42px, grouped map sidebar with status counts & collapsible data-details, 0–100 threshold strip, map/list view toggle, locked-map progress pebbles, side-by-side score card on dimension detail). Setting `SHALOMUT_DESIGN_SYSTEM=classic` or `NEXT_PUBLIC_DESIGN_SYSTEM=classic` restores the previous Classic theme immediately.

## Decisions made

- **Two-layer rollback**:
  1. Runtime toggle (`src/lib/design-system.ts`): defaults to `"organic"`; setting `SHALOMUT_DESIGN_SYSTEM=classic` (or `NEXT_PUBLIC_DESIGN_SYSTEM=classic`) switches `<html data-design-system="classic">` and turns off every rule in `src/app/organic-theme.css`, immediately restoring `src/app/globals.css`.
  2. Git rollback: single atomic UI-only commit `a5a69cc` with zero backend, Prisma, API, privacy, or AI contract changes (`git revert a5a69cc`).
- **WCAG AA terracotta button surface**: `#f5ead8` on `#c67139` measures 3.03:1 (fails AA). Reserved `#c67139` (`--color-accent`) for decorative graphics/rings/outlines and used `#a65520` (`--color-accent-surface`) with `#fffaf2` text (5.1:1 AA) / `#8c491a` hover (6.8:1 AA) for text-bearing primary buttons, active pills, and floating help badge.
- **Canonical red status label preserved**: kept `"נדרש טיפול מיידי"` to preserve methodology and AI contract alignment.
- **Local fonts only**: shipped `caprasimo-latin.woff2`, `varela-round-hebrew.woff2`, `figtree-latin-variable.woff2`, and `assistant-hebrew-variable.woff2` in `src/app/fonts/` loaded via `next/font/local`; zero Google Fonts network requests.

## Changed files

- `src/lib/design-system.ts`, `src/lib/__tests__/design-system.test.ts`
- `src/app/fonts/{caprasimo-latin,varela-round-hebrew,figtree-latin-variable,assistant-hebrew-variable}.woff2`, `src/app/fonts/README.md`
- `src/app/layout.tsx`, `src/app/organic-theme.css`
- `src/components/ui/score-ring.tsx`
- `src/components/dashboard/{dashboard-map-page,dashboard-threshold-strip,dashboard-map-locked,dashboard-dimension-page,dimension-identity-chip}.tsx`
- `src/components/dashboard/__tests__/dashboard-organic-enhancements.test.tsx`
- `e2e/dashboard-map.spec.ts`
- `design.md`

## Verification evidence

### Passed

- `npm run lint:fonts` — 10/10 gate tests + local font check passed.
- `shasum -a 256 src/app/fonts/*.woff2 .next/static/media/*.woff2` — all 5 built WOFF2 assets match repository files byte-for-byte.
- `npm run lint:doc-numbers` — 9/9 tests + 27 claims across 4 documents passed.
- Repository fitness gates (`lint:literals`, `lint:interpreter`, `lint:composition`, `lint:deploy-migrations`, `lint:tenant-chokepoints`, `lint:fixtures`, `lint:gate-inventory`, `lint:mutation-config`, `lint:contract-refusals`, `lint:audit-count`, `lint:error-bodies`, `lint:python-deps`, `lint:docs-publish`) — all passed.
- `npm run typecheck` — passed (`prisma generate && next typegen && tsc --noEmit`).
- `npm run lint` — ESLint passed with 0 errors / 0 warnings.
- `npm test` — 1702/1702 TypeScript tests passed (including 8 new unit tests).
- `npm run build` — production build succeeded (52/52 static pages).
- `npx playwright test` (Organic default) — 41/41 Playwright E2E tests passed.
- `SHALOMUT_DESIGN_SYSTEM=classic npx playwright test e2e/dashboard-map.spec.ts e2e/smoke.spec.ts` — 10/10 passed, proving Classic rollback parity.
- Visual & browser font inspection via Playwright: `document.fonts` loaded `caprasimo`, `varelaRound`, `figtree`, `assistant`; 0 requests to `fonts.googleapis.com` / `fonts.gstatic.com`; Survey Builder H1 measured `42px` (down from `83.2px`).

### Failed

- `npm run lint:skills` (local only, pre-existing unrelated): fails locally due to gitignored user-local `ai-history-sync` files (`.agents/skills/project-history/` and `.claude/skills/*`), not touched by this branch and absent in CI.

### Blocked or not run

- `verify:ai` (Python service untouched; no files under `ai-analytics-service/**`, `contracts/**`, `Dockerfile`, or `render.yaml` changed).

### Environment

- Local worktree `/Users/maxim.berenshtein/WebstormProjects/shalomut-map-demo` + deployed read-only smoke after push to `origin/main`.

### Residual risk

- Dimension detail screen with ready AI analysis was verified via unit tests and SSR rendering (local seeded closed round has no AI analysis run row).

## Next concrete step

None — branch landed on `origin/main` and verified on deployment.
