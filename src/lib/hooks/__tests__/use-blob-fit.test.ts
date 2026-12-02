import assert from "node:assert";
import test from "node:test";
import {
  computeInscribedVerticalPadding,
  isRectInsideRoundedBox,
  resolveCornerRadii,
} from "../use-blob-fit";

test("resolveCornerRadii applies CSS overlap scaling when adjacent radii exceed box size", () => {
  const [tl, tr] = resolveCornerRadii("60% 60% 60% 60% / 60% 60% 60% 60%", 200, 100);
  assert.ok(Math.abs(tl.rx - 100) < 0.01);
  assert.ok(Math.abs(tr.rx - 100) < 0.01);
  assert.ok(Math.abs(tl.ry - 50) < 0.01);
});

test("isRectInsideRoundedBox detects text corners spilling outside deep organic border-radius", () => {
  const fitsOld = isRectInsideRoundedBox(
    { left: 40, top: 35, width: 500, height: 250 },
    {
      width: 580,
      height: 320,
      borderRadius: "42% 58% 48% 52% / 38% 28% 72% 62%",
    },
  );
  assert.strictEqual(fitsOld, false);
});

test("computeInscribedVerticalPadding expands original organic stones so text stays strictly inside", () => {
  const originalShapes = [
    { name: "rec-top-left", borderRadius: "42% 58% 48% 52% / 38% 28% 72% 62%", width: 580 },
    { name: "rec-top-right", borderRadius: "38% 62% 43% 57% / 36% 32% 68% 64%", width: 580 },
    { name: "rec-bottom-left", borderRadius: "39% 61% 45% 55% / 42% 30% 70% 58%", width: 380 },
    { name: "rec-bottom-center", borderRadius: "42% 58% 40% 60% / 34% 30% 70% 66%", width: 380 },
    { name: "rec-bottom-right", borderRadius: "37% 63% 41% 59% / 36% 32% 68% 64%", width: 380 },
    { name: "rec-generic", borderRadius: "40% 60% 42% 58% / 37% 32% 68% 63%", width: 420 },
    { name: "single-blob", borderRadius: "36% 64% 40% 60% / 28% 28% 72% 72%", width: 720 },
    { name: "metric-blob", borderRadius: "42% 58% 38% 62% / 38% 34% 66% 62%", width: 560 },
    { name: "map-locked-stone", borderRadius: "36% 64% 40% 60% / 30% 30% 70% 70%", width: 680 },
    { name: "stat-stone-1", borderRadius: "40% 60% 70% 30% / 40% 50% 60% 50%", width: 260 },
    { name: "stat-stone-2", borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%", width: 260 },
    { name: "stat-stone-3", borderRadius: "50% 50% 20% 80% / 25% 80% 20% 75%", width: 260 },
    { name: "stat-stone-4", borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70%", width: 260 },
    { name: "metric-card-navy", borderRadius: "34% 66% 42% 58% / 38% 34% 66% 62%", width: 260 },
    { name: "metric-card-teal", borderRadius: "40% 60% 47% 53% / 46% 34% 66% 54%", width: 260 },
    { name: "metric-card-orange", borderRadius: "43% 57% 36% 64% / 40% 36% 64% 60%", width: 260 },
    { name: "metric-card-green", borderRadius: "38% 62% 48% 52% / 34% 36% 64% 66%", width: 260 },
    { name: "answer-stone", borderRadius: "40% 60% 55% 45% / 42% 46% 54% 58%", width: 240 },
  ];

  for (const shape of originalShapes) {
    for (const contentHeight of [90, 220, 420]) {
      const padInline = shape.width * 0.16;
      const { paddingTop, paddingBottom, totalHeight } =
        computeInscribedVerticalPadding({
          borderRadius: shape.borderRadius,
          width: shape.width,
          contentHeight,
          paddingLeft: padInline,
          paddingRight: padInline,
          minHeight: 220,
        });

      const fits = isRectInsideRoundedBox(
        {
          left: padInline,
          top: paddingTop,
          width: shape.width - padInline * 2,
          height: contentHeight,
        },
        {
          width: shape.width,
          height: totalHeight,
          borderRadius: shape.borderRadius,
        },
      );

      assert.strictEqual(
        fits,
        true,
        `${shape.name} at contentHeight=${contentHeight} should contain all 4 corners`,
      );
    }
  }
});

test("computeInscribedVerticalPadding handles fixed-pixel mobile radii without bloating padding", () => {
  const { paddingTop, paddingBottom } = computeInscribedVerticalPadding({
    borderRadius: "28px",
    width: 350,
    contentHeight: 200,
    paddingLeft: 22,
    paddingRight: 22,
  });

  assert.ok(paddingTop <= 30, `expected compact mobile top padding, got ${paddingTop}`);
  assert.ok(paddingBottom <= 32, `expected compact mobile bottom padding, got ${paddingBottom}`);
});
