/**
 * Active visual design system for the application shell.
 *
 * Defaults to `"organic"` (warm sand, terracotta, Sage/Honey/Rose OKLCH
 * status ramps, Caprasimo/Varela Round + Figtree/Assistant typography).
 *
 * Instant rollback without a code revert: set `NEXT_PUBLIC_DESIGN_SYSTEM=classic`
 * in the deployment or local environment. Every Organic CSS rule in
 * `src/app/organic-theme.css` is scoped under
 * `html[data-design-system="organic"]`, so switching to `"classic"` restores
 * the original `src/app/globals.css` theme immediately while keeping all
 * product behaviour intact.
 */
export type DesignSystemId = "organic" | "classic";

export const DEFAULT_DESIGN_SYSTEM: DesignSystemId = "organic";

export function resolveDesignSystem(
  value: string | undefined =
    process.env["SHALOMUT_DESIGN_SYSTEM"] ??
    process.env["NEXT_PUBLIC_DESIGN_SYSTEM"],
): DesignSystemId {
  const normalized = value?.trim().toLowerCase();
  if (normalized === "classic") {
    return "classic";
  }
  return DEFAULT_DESIGN_SYSTEM;
}
