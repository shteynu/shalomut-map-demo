"use client";

import { useEffect, useRef } from "react";

type RadiusToken = { value: number; isPercent: boolean };

function parseAxisTokens(raw: string): [RadiusToken, RadiusToken, RadiusToken, RadiusToken] {
  const parts = raw
    .trim()
    .split(/\s+/u)
    .filter(Boolean)
    .map((token): RadiusToken => ({
      value: Number.parseFloat(token) || 0,
      isPercent: token.endsWith("%"),
    }));
  const [a = { value: 0, isPercent: false }, b = a, c = a, d = b] = parts;
  return [a, b, c, d];
}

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
  const [rawH = "0", rawV] = borderRadius.split("/");
  const hTokens = parseAxisTokens(rawH);
  const vTokens = parseAxisTokens(rawV ?? rawH);

  const [tlx, trx, brx, blx] = hTokens.map((t) =>
    t.isPercent ? (t.value / 100) * width : t.value,
  );
  const [tly, try_, bry, bly] = vTokens.map((t) =>
    t.isPercent ? (t.value / 100) * height : t.value,
  );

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
 * Closed-form inscribed-rectangle solver for organic `border-radius` stones.
 *
 * Given a stone's width, horizontal padding, content height, and CSS
 * `border-radius` (in percentages or pixels), computes the minimum `paddingTop`
 * and `paddingBottom` in pixels so the stone expands vertically around its
 * content and all four corners of the content rectangle stay strictly inside
 * all four corner ellipses — preserving the exact original organic silhouette
 * without shrinking text or flattening the stone into a rectangle.
 */
export function computeInscribedVerticalPadding({
  borderRadius,
  width,
  contentHeight,
  paddingLeft,
  paddingRight,
  minHeight = 0,
  minPaddingTop = 24,
  minPaddingBottom = 28,
  safety = 0.94,
}: {
  borderRadius: string;
  width: number;
  contentHeight: number;
  paddingLeft: number;
  paddingRight: number;
  minHeight?: number;
  minPaddingTop?: number;
  minPaddingBottom?: number;
  safety?: number;
}): { paddingTop: number; paddingBottom: number; totalHeight: number } {
  if (width <= 0 || contentHeight <= 0) {
    return {
      paddingTop: minPaddingTop,
      paddingBottom: minPaddingBottom,
      totalHeight: Math.max(minHeight, contentHeight + minPaddingTop + minPaddingBottom),
    };
  }

  const [rawH = "0", rawV] = borderRadius.split("/");
  const hTokens = parseAxisTokens(rawH);
  const vTokens = parseAxisTokens(rawV ?? rawH);

  const rxRaw = hTokens.map((t) => (t.isPercent ? (t.value / 100) * width : t.value));
  const hScale = Math.min(
    1,
    rxRaw[0] + rxRaw[1] > 0 ? width / (rxRaw[0] + rxRaw[1]) : 1,
    rxRaw[3] + rxRaw[2] > 0 ? width / (rxRaw[3] + rxRaw[2]) : 1,
  );
  const rx = rxRaw.map((value) => value * hScale);

  const cornerFactor = (dx: number, rxi: number): number => {
    if (dx >= rxi || rxi <= 0) return 0;
    const xTerm = ((rxi - dx) / rxi) ** 2;
    const remaining = Math.max(0, safety * safety - xTerm);
    return 1 - Math.sqrt(remaining);
  };

  // Horizontal insets at each corner: TL=0, TR=1, BR=2, BL=3
  const factors = [
    cornerFactor(paddingLeft, rx[0]),
    cornerFactor(paddingRight, rx[1]),
    cornerFactor(paddingRight, rx[2]),
    cornerFactor(paddingLeft, rx[3]),
  ];

  // Separate percentage vertical radii (which scale with total height H) from
  // fixed pixel vertical radii (like mobile 28px).
  const vTokenNeed = (index: number) => {
    const token = vTokens[index];
    const factor = factors[index];
    if (token.isPercent) {
      return { frac: (token.value / 100) * factor, px: 0 };
    }
    return { frac: 0, px: token.value * factor };
  };

  const tlNeed = vTokenNeed(0);
  const trNeed = vTokenNeed(1);
  const brNeed = vTokenNeed(2);
  const blNeed = vTokenNeed(3);

  let topFrac = Math.max(tlNeed.frac, trNeed.frac);
  let bottomFrac = Math.max(blNeed.frac, brNeed.frac);

  // Guard against degenerate radii where top + bottom would leave no room.
  const maxCombinedFrac = 0.72;
  if (topFrac + bottomFrac > maxCombinedFrac) {
    const shrink = maxCombinedFrac / (topFrac + bottomFrac);
    topFrac *= shrink;
    bottomFrac *= shrink;
  }

  const fixedTop = Math.max(minPaddingTop, tlNeed.px, trNeed.px);
  const fixedBottom = Math.max(minPaddingBottom, blNeed.px, brNeed.px);

  // Solve H = max(minHeight, contentHeight / (1 - topFrac - bottomFrac),
  //               (contentHeight + fixedTop) / (1 - bottomFrac),
  //               (contentHeight + fixedBottom) / (1 - topFrac),
  //               contentHeight + fixedTop + fixedBottom)
  const totalHeight = Math.max(
    minHeight,
    contentHeight / Math.max(1 - topFrac - bottomFrac, 0.28),
    (contentHeight + fixedTop) / Math.max(1 - bottomFrac, 0.28),
    (contentHeight + fixedBottom) / Math.max(1 - topFrac, 0.28),
    contentHeight + fixedTop + fixedBottom,
  );

  const paddingTop = Math.ceil(Math.max(fixedTop, topFrac * totalHeight));
  const paddingBottom = Math.ceil(Math.max(fixedBottom, bottomFrac * totalHeight));

  return {
    paddingTop,
    paddingBottom,
    totalHeight: Math.max(totalHeight, contentHeight + paddingTop + paddingBottom),
  };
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

type LocalBox = { left: number; top: number; right: number; bottom: number };

function measureDirectInFlowChildren(
  container: HTMLElement,
  containerWidth: number,
  containerHeight: number,
): { box: LocalBox; observed: Element[] } | null {
  let minLeft = Number.POSITIVE_INFINITY;
  let minTop = Number.POSITIVE_INFINITY;
  let maxRight = Number.NEGATIVE_INFINITY;
  let maxBottom = Number.NEGATIVE_INFINITY;
  const observed: Element[] = [];

  let containerRect: DOMRect | null = null;
  let invTransform: DOMMatrix | null = null;

  for (const child of Array.from(container.children)) {
    const cs = getComputedStyle(child);
    if (
      cs.display === "none" ||
      cs.position === "absolute" ||
      cs.position === "fixed"
    ) {
      continue;
    }

    observed.push(child);

    if (child instanceof HTMLElement) {
      const w = child.offsetWidth;
      const h = child.offsetHeight;
      if (w <= 0 && h <= 0) continue;
      const left =
        child.offsetParent === container
          ? child.offsetLeft
          : child.offsetLeft - container.offsetLeft;
      const top =
        child.offsetParent === container
          ? child.offsetTop
          : child.offsetTop - container.offsetTop;
      minLeft = Math.min(minLeft, left);
      minTop = Math.min(minTop, top);
      maxRight = Math.max(maxRight, left + w);
      maxBottom = Math.max(maxBottom, top + h);
      continue;
    }

    // SVGElement (e.g. lucide icons directly inside a stone) lacks offsetTop/offsetHeight.
    const r = child.getBoundingClientRect();
    if (r.width <= 0 && r.height <= 0) continue;

    if (!containerRect) {
      containerRect = container.getBoundingClientRect();
      const transform = getComputedStyle(container).transform;
      if (transform && transform !== "none" && typeof DOMMatrix !== "undefined") {
        try {
          invTransform = new DOMMatrix(transform).inverse();
        } catch {
          invTransform = null;
        }
      }
    }

    const cx = containerRect.left + containerRect.width / 2;
    const cy = containerRect.top + containerRect.height / 2;
    const corners = [
      [r.left, r.top],
      [r.right, r.top],
      [r.right, r.bottom],
      [r.left, r.bottom],
    ] as const;

    for (const [px, py] of corners) {
      let lx: number;
      let ly: number;
      if (invTransform) {
        const pt = new DOMPoint(px - cx, py - cy).matrixTransform(invTransform);
        lx = pt.x + containerWidth / 2;
        ly = pt.y + containerHeight / 2;
      } else {
        lx = px - containerRect.left;
        ly = py - containerRect.top;
      }
      minLeft = Math.min(minLeft, lx);
      minTop = Math.min(minTop, ly);
      maxRight = Math.max(maxRight, lx);
      maxBottom = Math.max(maxBottom, ly);
    }
  }

  if (!Number.isFinite(minLeft) || !Number.isFinite(minTop)) {
    return null;
  }

  return {
    box: { left: minLeft, top: minTop, right: maxRight, bottom: maxBottom },
    observed,
  };
}

/**
 * Expands an organic `border-radius` stone's vertical padding around its text
 * content so the stone preserves its full asymmetric organic silhouette while
 * guaranteeing the inscribed text rectangle stays strictly inside all four
 * corner curves.
 *
 * Attach `containerRef` to the stone element. If `contentRef` is also attached
 * to a single inner wrapper, that wrapper is measured directly; otherwise the
 * hook measures the union box of all direct in-flow children so existing DOM
 * structure and direct-child CSS selectors remain untouched.
 */
export function useBlobFit(
  dependencyKey: string,
  options?: { minPaddingTop?: number; minPaddingBottom?: number },
) {
  const containerRef = useRef<HTMLDivElement | HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const minPaddingTop = options?.minPaddingTop;
  const minPaddingBottom = options?.minPaddingBottom;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let lastPaddingTop = -1;
    let lastPaddingBottom = -1;

    const adjust = () => {
      const width = container.offsetWidth;
      const height = container.offsetHeight;
      if (width <= 0) return;

      const style = getComputedStyle(container);
      const borderRadius = style.borderRadius;
      const cssPaddingLeft = Number.parseFloat(style.paddingLeft) || 0;
      const cssPaddingRight = Number.parseFloat(style.paddingRight) || 0;
      const minHeight = Number.parseFloat(style.minHeight) || 0;

      const content = contentRef.current;
      let contentHeight: number;
      let paddingLeft = cssPaddingLeft;
      let paddingRight = cssPaddingRight;

      if (content) {
        contentHeight = content.offsetHeight;
      } else {
        const measured = measureDirectInFlowChildren(container, width, height);
        if (!measured) return;
        contentHeight = measured.box.bottom - measured.box.top;
        paddingLeft = Math.max(cssPaddingLeft, measured.box.left);
        paddingRight = Math.max(cssPaddingRight, width - measured.box.right);
      }

      if (contentHeight <= 0) return;

      const { paddingTop, paddingBottom } = computeInscribedVerticalPadding({
        borderRadius,
        width,
        contentHeight,
        paddingLeft,
        paddingRight,
        minHeight,
        ...(minPaddingTop !== undefined ? { minPaddingTop } : {}),
        ...(minPaddingBottom !== undefined ? { minPaddingBottom } : {}),
      });

      if (paddingTop !== lastPaddingTop || paddingBottom !== lastPaddingBottom) {
        lastPaddingTop = paddingTop;
        lastPaddingBottom = paddingBottom;
        container.style.paddingTop = `${paddingTop}px`;
        container.style.paddingBottom = `${paddingBottom}px`;
      }
    };

    adjust();

    const resizeObserver = new ResizeObserver(adjust);
    resizeObserver.observe(container);
    if (contentRef.current) {
      resizeObserver.observe(contentRef.current);
    } else {
      for (const child of Array.from(container.children)) {
        const cs = getComputedStyle(child);
        if (
          cs.display !== "none" &&
          cs.position !== "absolute" &&
          cs.position !== "fixed"
        ) {
          resizeObserver.observe(child);
        }
      }
    }

    return () => {
      resizeObserver.disconnect();
      container.style.paddingTop = "";
      container.style.paddingBottom = "";
    };
  }, [dependencyKey, minPaddingTop, minPaddingBottom]);

  return { containerRef, contentRef };
}
