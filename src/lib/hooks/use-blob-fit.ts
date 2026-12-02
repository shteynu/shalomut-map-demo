"use client";

import { useEffect, useRef } from "react";

/**
 * Parse a CSS computed `border-radius` string (`tlx trx brx blx / tly try bry bly`)
 * into four resolved corner radii `[tl, tr, br, bl]` in pixels, applying the
 * CSS Backgrounds & Borders Level 3 overlap scaling factor `f`.
 */
export function resolveCornerRadii(
  borderRadius: string,
  width: number,
  height: number,
): [
  { rx: number; ry: number },
  { rx: number; ry: number },
  { rx: number; ry: number },
  { rx: number; ry: number },
] {
  const [rawH, rawV] = borderRadius.split("/").map((part) => part.trim());
  const expand = (raw: string, total: number): [number, number, number, number] => {
    const tokens = raw.split(/\s+/u).filter(Boolean);
    const values = tokens.map((token) =>
      token.endsWith("%")
        ? (Number.parseFloat(token) / 100) * total
        : Number.parseFloat(token) || 0,
    );
    const [a = 0, b = a, c = a, d = b] = values;
    return [a, b, c, d];
  };

  const [tlx, trx, brx, blx] = expand(rawH ?? "0", width);
  const [tly, try_, bry, bly] = expand(rawV ?? rawH ?? "0", height);

  const scale = Math.min(
    1,
    tlx + trx > 0 ? width / (tlx + trx) : 1,
    blx + brx > 0 ? width / (blx + brx) : 1,
    tly + bly > 0 ? height / (tly + bly) : 1,
    try_ + bry > 0 ? height / (try_ + bry) : 1,
  );

  return [
    { rx: tlx * scale, ry: tly * scale },
    { rx: trx * scale, ry: try_ * scale },
    { rx: brx * scale, ry: bry * scale },
    { rx: blx * scale, ry: bly * scale },
  ];
}

/**
 * True when all four corners of an inner rectangle (`left`, `top`, `width`, `height`
 * in the outer box's unrotated local coordinate space) stay strictly inside the
 * outer box and its four corner ellipses.
 */
export function isRectInsideRoundedBox(
  inner: { left: number; top: number; width: number; height: number },
  outer: { width: number; height: number; borderRadius: string },
): boolean {
  const { width: W, height: H, borderRadius } = outer;
  if (W <= 0 || H <= 0) return true;

  const [tl, tr, br, bl] = resolveCornerRadii(borderRadius, W, H);
  const points = [
    { x: inner.left, y: inner.top },
    { x: inner.left + inner.width, y: inner.top },
    { x: inner.left + inner.width, y: inner.top + inner.height },
    { x: inner.left, y: inner.top + inner.height },
  ];

  for (const { x, y } of points) {
    if (x < 0 || y < 0 || x > W || y > H) return false;

    if (tl.rx > 0 && tl.ry > 0 && x < tl.rx && y < tl.ry) {
      if (((tl.rx - x) / tl.rx) ** 2 + ((tl.ry - y) / tl.ry) ** 2 > 1.001) {
        return false;
      }
    }
    if (tr.rx > 0 && tr.ry > 0 && x > W - tr.rx && y < tr.ry) {
      if (((x - (W - tr.rx)) / tr.rx) ** 2 + ((tr.ry - y) / tr.ry) ** 2 > 1.001) {
        return false;
      }
    }
    if (br.rx > 0 && br.ry > 0 && x > W - br.rx && y > H - br.ry) {
      if (((x - (W - br.rx)) / br.rx) ** 2 + ((y - (H - br.ry)) / br.ry) ** 2 > 1.001) {
        return false;
      }
    }
    if (bl.rx > 0 && bl.ry > 0 && x < bl.rx && y > H - bl.ry) {
      if (((bl.rx - x) / bl.rx) ** 2 + ((y - (H - bl.ry)) / bl.ry) ** 2 > 1.001) {
        return false;
      }
    }
  }

  return true;
}

const SCALE_STEPS = [1, 0.94, 0.88, 0.84];

/**
 * Ensures text inside an organic `border-radius` stone never escapes its curved
 * boundary. Works in unrotated local coordinates (`offsetWidth`/`offsetHeight`)
 * and sets `--blob-scale` (used by `rem`-sized headings and paragraphs) as well
 * as `fontSize` in `em`.
 */
export function useBlobFit(dependencyKey: string) {
  const containerRef = useRef<HTMLDivElement | HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const content = contentRef.current;
    if (!container || !content) return;

    const adjust = () => {
      const W = container.offsetWidth;
      const H = container.offsetHeight;
      if (W <= 0 || H <= 0) return;

      const borderRadius = getComputedStyle(container).borderRadius;

      let chosen = SCALE_STEPS[SCALE_STEPS.length - 1];
      for (const scale of SCALE_STEPS) {
        content.style.setProperty("--blob-scale", String(scale));
        content.style.fontSize = `${scale}em`;

        const localLeft =
          content.offsetParent === container
            ? content.offsetLeft
            : content.offsetLeft - container.offsetLeft;
        const localTop =
          content.offsetParent === container
            ? content.offsetTop
            : content.offsetTop - container.offsetTop;

        const inner = {
          left: localLeft,
          top: localTop,
          width: content.offsetWidth,
          height: content.offsetHeight,
        };

        if (isRectInsideRoundedBox(inner, { width: W, height: H, borderRadius })) {
          chosen = scale;
          break;
        }
      }

      content.style.setProperty("--blob-scale", String(chosen));
      content.style.fontSize = `${chosen}em`;
    };

    adjust();

    const resizeObserver = new ResizeObserver(adjust);
    resizeObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
    };
  }, [dependencyKey]);

  return { containerRef, contentRef };
}
