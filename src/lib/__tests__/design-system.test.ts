import assert from "node:assert";
import test from "node:test";
import {
  DEFAULT_DESIGN_SYSTEM,
  resolveDesignSystem,
} from "../design-system";

test("resolveDesignSystem defaults to organic", () => {
  assert.strictEqual(DEFAULT_DESIGN_SYSTEM, "organic");
  assert.strictEqual(resolveDesignSystem(undefined), "organic");
  assert.strictEqual(resolveDesignSystem(""), "organic");
  assert.strictEqual(resolveDesignSystem("organic"), "organic");
  assert.strictEqual(resolveDesignSystem("unknown-theme"), "organic");
});

test("resolveDesignSystem switches cleanly to classic for instant rollback", () => {
  assert.strictEqual(resolveDesignSystem("classic"), "classic");
  assert.strictEqual(resolveDesignSystem("  CLASSIC "), "classic");
});
