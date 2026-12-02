import assert from "node:assert";
import test from "node:test";
import { isRectInsideRoundedBox, resolveCornerRadii } from "../use-blob-fit";

test("resolveCornerRadii applies CSS overlap scaling when adjacent radii exceed box size", () => {
  const [tl, tr] = resolveCornerRadii("60% 60% 60% 60% / 60% 60% 60% 60%", 200, 100);
  // Sum of horizontal radii is 240 > 200 (scale = 200/240), vertical is 120 > 100 (scale = 100/120).
  // Both ratios equal 5/6, so tl.rx = 120 * 5/6 = 100, tl.ry = 60 * 5/6 = 50.
  assert.ok(Math.abs(tl.rx - 100) < 0.01);
  assert.ok(Math.abs(tr.rx - 100) < 0.01);
  assert.ok(Math.abs(tl.ry - 50) < 0.01);
});

test("isRectInsideRoundedBox detects text corners spilling outside deep organic border-radius", () => {
  // The old recommendation blob geometry: 72% vertical bottom radius with only 40px padding.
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

test("isRectInsideRoundedBox passes for capped organic stone radii with ellipse-safe padding across heights", () => {
  for (const [width, height] of [
    [580, 240],
    [580, 420],
    [380, 320],
    [380, 620],
  ]) {
    const padInline = Math.max(41.6, Math.min(0.115 * width, 68));
    const padTop = 45.6;
    const padBottom = 53.6;

    const rx = [
      Math.min(0.4 * width, 128),
      Math.min(0.48 * width, 152),
      Math.min(0.44 * width, 136),
      Math.min(0.38 * width, 120),
    ];
    const ry = [
      Math.min(0.34 * height, 72),
      Math.min(0.28 * height, 60),
      Math.min(0.42 * height, 86),
      Math.min(0.38 * height, 78),
    ];
    const borderRadius = `${rx.map((v) => `${v}px`).join(" ")} / ${ry.map((v) => `${v}px`).join(" ")}`;

    const fits = isRectInsideRoundedBox(
      {
        left: padInline,
        top: padTop,
        width: width - padInline * 2,
        height: height - padTop - padBottom,
      },
      { width, height, borderRadius },
    );

    assert.strictEqual(fits, true, `expected ${width}x${height} stone to keep all text inside`);
  }
});
