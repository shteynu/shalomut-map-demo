import { expect, test, type Page } from '@playwright/test';
import { signIn } from './manager-session';

/**
 * Every organic stone in the app must keep all rendered text strictly inside
 * its curved `border-radius` silhouette — preserving original organic shapes
 * while dynamically expanding vertical padding around the inscribed text box.
 *
 * Uses `Range.getClientRects()` mapped through the inverse of each stone's
 * computed CSS transform (`DOMMatrix`) so rotated stones (`.stat-stone`,
 * `.metric-card`, `.dashboard-map-blob`, `.dashboard-recommendation-blob`) are
 * checked against their true unrotated corner ellipses.
 */

const LONG_BODY =
  'המשפט הזה נשמר כדי שהמסך יוצג במלואו ואינו קריאה של מודל על הנתונים. ' +
  'המשפט הזה נשמר כדי שהמסך יוצג במלואו ואינו קריאה של מודל על הנתונים. ' +
  'המשפט הזה נשמר כדי שהמסך יוצג במלואו ואינו קריאה של מודל על הנתונים. ' +
  'המשפט הזה נשמר כדי שהמסך יוצג במלואו ואינו קריאה של מודל על הנתונים.';

const DIMS = [
  'self-expression',
  'professional-competence',
  'social-resource',
  'balance',
  'management-support',
  'certainty',
  'organizational-climate',
  'meaning',
] as const;

async function auditStoneTextContainment(page: Page, selector: string) {
  return page.evaluate((sel) => {
    const parseRadii = (radius: string, W: number, H: number) => {
      const [hRaw, vRaw] = radius.split('/').map((s) => s.trim());
      const expand = (raw: string, total: number) => {
        const nums = raw.split(/\s+/u).map((t) =>
          t.endsWith('%') ? (parseFloat(t) / 100) * total : parseFloat(t) || 0,
        );
        const [a = 0, b = a, c = a, d = b] = nums;
        return [a, b, c, d];
      };
      const [tlx, trx, brx, blx] = expand(hRaw, W);
      const [tly, try_, bry, bly] = expand(vRaw ?? hRaw, H);
      const f = Math.min(
        1,
        tlx + trx > 0 ? W / (tlx + trx) : 1,
        blx + brx > 0 ? W / (blx + brx) : 1,
        tly + bly > 0 ? H / (tly + bly) : 1,
        try_ + bry > 0 ? H / (try_ + bry) : 1,
      );
      return [
        { rx: tlx * f, ry: tly * f },
        { rx: trx * f, ry: try_ * f },
        { rx: brx * f, ry: bry * f },
        { rx: blx * f, ry: bly * f },
      ];
    };

    const issues: string[] = [];
    const els = Array.from(document.querySelectorAll<HTMLElement>(sel));

    els.forEach((stone, idx) => {
      const W = stone.offsetWidth;
      const H = stone.offsetHeight;
      if (W <= 0 || H <= 0) return;

      const cs = getComputedStyle(stone);
      const [tl, tr, br, bl] = parseRadii(cs.borderRadius, W, H);
      const rect = stone.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const inv =
        cs.transform && cs.transform !== 'none'
          ? new DOMMatrix(cs.transform).inverse()
          : new DOMMatrix();

      const toLocal = (px: number, py: number) => {
        const pt = new DOMPoint(px - cx, py - cy).matrixTransform(inv);
        return { x: pt.x + W / 2, y: pt.y + H / 2 };
      };

      const checkPoint = (x: number, y: number) => {
        if (x < -1 || y < -1 || x > W + 1 || y > H + 1) return false;
        if (tl.rx > 0 && tl.ry > 0 && x < tl.rx && y < tl.ry) {
          if (((tl.rx - x) / tl.rx) ** 2 + ((tl.ry - y) / tl.ry) ** 2 > 1.02) return false;
        }
        if (tr.rx > 0 && tr.ry > 0 && x > W - tr.rx && y < tr.ry) {
          if (((x - (W - tr.rx)) / tr.rx) ** 2 + ((tr.ry - y) / tr.ry) ** 2 > 1.02) return false;
        }
        if (br.rx > 0 && br.ry > 0 && x > W - br.rx && y > H - br.ry) {
          if (((x - (W - br.rx)) / br.rx) ** 2 + ((y - (H - br.ry)) / br.ry) ** 2 > 1.02) return false;
        }
        if (bl.rx > 0 && bl.ry > 0 && x < bl.rx && y > H - bl.ry) {
          if (((bl.rx - x) / bl.rx) ** 2 + ((y - (H - bl.ry)) / bl.ry) ** 2 > 1.02) return false;
        }
        return true;
      };

      const walker = document.createTreeWalker(stone, NodeFilter.SHOW_TEXT);
      let node: Text | null;
      while ((node = walker.nextNode() as Text | null)) {
        if (!node.textContent || !node.textContent.trim()) continue;
        const parent = node.parentElement;
        if (!parent) continue;
        if (
          parent.closest('.visually-hidden, .sr-only, .custom-tooltip-panel') ||
          getComputedStyle(parent).display === 'none' ||
          getComputedStyle(parent).visibility === 'hidden'
        ) {
          continue;
        }

        const range = document.createRange();
        range.selectNodeContents(node);
        for (const r of Array.from(range.getClientRects())) {
          if (r.width <= 0 || r.height <= 0) continue;
          const corners = [
            toLocal(r.left, r.top),
            toLocal(r.right, r.top),
            toLocal(r.right, r.bottom),
            toLocal(r.left, r.bottom),
          ];
          const bad = corners.find((pt) => !checkPoint(pt.x, pt.y));
          if (bad) {
            issues.push(
              `${sel} #${idx + 1} (${W}x${H}): "${node.textContent.trim().slice(0, 32)}" corner (${Math.round(bad.x)},${Math.round(bad.y)}) outside curve`,
            );
            break;
          }
        }
      }
    });

    return { count: els.length, issues };
  }, selector);
}

test('prose stones keep long Hebrew copy strictly inside their curved corners across viewports', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await signIn(page, '/dashboard');

  const switcher = page.locator('#round-switcher-select');
  await expect(switcher).toBeVisible({ timeout: 15_000 });
  const closedRound = await switcher.evaluate((select) =>
    [...(select as HTMLSelectElement).options].find((o) => o.textContent?.includes('סגור'))?.value,
  );
  expect(closedRound).toBeTruthy();

  await page.route('**/api/rounds/*/ai-insights*', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        run: { id: 'run-visual', state: 'succeeded' },
        result: {
          contractVersion: '1.0',
          roundId: closedRound,
          processedAt: '2026-08-25T12:00:00.000Z',
          isLocked: false,
          status: 'success',
          overallPsychologicalSummary: 'סיכום ארגוני לדוגמה.',
          stones: Object.fromEntries(
            DIMS.map((dimensionId) => [
              dimensionId,
              {
                dimensionId,
                dimensionNameHebrew: dimensionId,
                status: 'green',
                score: 92,
                psychologicalInterpretation: `${LONG_BODY}\n\n${LONG_BODY}`,
                recommendedInterventions: [1, 2, 3, 4, 5].map((n) => ({
                  id: `${dimensionId}-rec-${n}`,
                  dimensionId,
                  source: 'קטלוג התערבויות',
                  title: `צעד ${n} עבור משמעות`,
                  summary: LONG_BODY,
                  actionable_steps: ['לקבוע פגישה צוותית', 'לבחור אחראי', 'לקבוע מועד בדיקה'],
                })),
                metrics: [
                  {
                    questionId: `${dimensionId}-q1`,
                    label: 'שאלה מרכזית ראשונה',
                    value: '92.0',
                    averageScore: 92,
                    responseCount: 15,
                    insightText: LONG_BODY,
                  },
                  {
                    questionId: `${dimensionId}-q2`,
                    label: 'שאלה מרכזית שנייה',
                    value: '88.0',
                    averageScore: 88,
                    responseCount: 15,
                    insightText: LONG_BODY,
                  },
                ],
              },
            ]),
          ),
        },
      }),
    });
  });

  const viewports = [
    { width: 1440, height: 900 },
    { width: 820, height: 1080 },
    { width: 390, height: 844 },
  ];

  // 1. Recommendations screen (all 5 stones)
  await page.goto(`/dashboard/meaning/recommendations?round=${encodeURIComponent(closedRound!)}`, {
    waitUntil: 'networkidle',
  });
  await expect(page.locator('.dashboard-recommendation-blob')).toHaveCount(5, { timeout: 15_000 });
  for (const vp of viewports) {
    await page.setViewportSize(vp);
    await page.waitForTimeout(150);
    const res = await auditStoneTextContainment(page, '.dashboard-recommendation-blob');
    expect(res.count).toBe(5);
    expect(res.issues, `recommendations @ ${vp.width}px`).toEqual([]);
  }

  // 2. Dimension detail screen (single blob + Organic score card)
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`/dashboard/meaning?round=${encodeURIComponent(closedRound!)}`, {
    waitUntil: 'networkidle',
  });
  await expect(page.locator('.dashboard-single-blob')).toBeVisible({ timeout: 15_000 });
  await expect(page.locator('.dashboard-detail-score-card')).toBeVisible();
  for (const vp of viewports) {
    await page.setViewportSize(vp);
    await page.waitForTimeout(150);
    const res = await auditStoneTextContainment(page, '.dashboard-single-blob');
    expect(res.count).toBe(1);
    expect(res.issues, `detail @ ${vp.width}px`).toEqual([]);
  }

  // 3. Highlighted metrics screen (metric blobs)
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`/dashboard/meaning/metrics?round=${encodeURIComponent(closedRound!)}`, {
    waitUntil: 'networkidle',
  });
  await expect(page.locator('.dashboard-metric-blob').first()).toBeVisible({ timeout: 15_000 });
  for (const vp of viewports) {
    await page.setViewportSize(vp);
    await page.waitForTimeout(150);
    const res = await auditStoneTextContainment(page, '.dashboard-metric-blob');
    expect(res.count).toBeGreaterThanOrEqual(1);
    expect(res.issues, `metrics @ ${vp.width}px`).toEqual([]);
  }
});

test('all other organic stones across the app keep text strictly inside their curves', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await signIn(page, '/');

  const viewports = [
    { width: 1440, height: 900 },
    { width: 820, height: 1080 },
    { width: 390, height: 844 },
  ];

  // 1. Home KPI stat stones (.stat-stone, organic-shape-1..4) + dynamic growth stress
  await expect(page.locator('.stat-stone')).toHaveCount(4, { timeout: 15_000 });
  for (const vp of viewports) {
    await page.setViewportSize(vp);
    await page.waitForTimeout(150);
    const res = await auditStoneTextContainment(page, '.stat-stone');
    expect(res.count).toBe(4);
    expect(res.issues, `home .stat-stone @ ${vp.width}px`).toEqual([]);
  }

  // Stress dynamic growth: lengthen helper text inside a .stat-stone and verify useBlobFit expands it
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.evaluate(() => {
    const thirdHelper = document.querySelector('.stat-stone.organic-shape-3 small');
    if (thirdHelper) {
      thirdHelper.textContent =
        'טקסט ארוך במיוחד שנועד לוודא שהאבן מתרחבת אנכית ושומרת על הצורה האורגנית שלה בלי שהמילים יחצו את הקימור';
    }
  });
  await page.waitForTimeout(200);
  const stressedStat = await auditStoneTextContainment(page, '.stat-stone');
  expect(stressedStat.issues, 'stressed .stat-stone').toEqual([]);

  // 2. Round screen metric stones (.metric-card) & progress ring (.progress-ring)
  await page.goto('/round', { waitUntil: 'networkidle' });
  await expect(page.locator('.metric-card')).toHaveCount(4, { timeout: 15_000 });
  const shareUrl = await page.locator('input[aria-label="לינק אנונימי לשאלון"]').inputValue();
  const answerPath = new URL(shareUrl, 'http://localhost:3100').pathname;

  for (const vp of viewports) {
    await page.setViewportSize(vp);
    await page.waitForTimeout(150);
    const metrics = await auditStoneTextContainment(page, '.metric-card');
    expect(metrics.count).toBe(4);
    expect(metrics.issues, `/round .metric-card @ ${vp.width}px`).toEqual([]);

    const ring = await auditStoneTextContainment(page, '.progress-ring');
    expect(ring.count).toBe(1);
    expect(ring.issues, `/round .progress-ring @ ${vp.width}px`).toEqual([]);
  }

  // 3. Survey builder metric stones (.survey-builder-metric-stone)
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/survey', { waitUntil: 'networkidle' });
  await expect(page.locator('.survey-builder-metric-stone')).toHaveCount(4, { timeout: 15_000 });
  for (const vp of viewports) {
    await page.setViewportSize(vp);
    await page.waitForTimeout(150);
    const res = await auditStoneTextContainment(page, '.survey-builder-metric-stone');
    expect(res.count).toBe(4);
    expect(res.issues, `/survey .survey-builder-metric-stone @ ${vp.width}px`).toEqual([]);
  }

  // 4. Dashboard locked stone (.map-locked-stone) & unlocked 8-stone map (.dashboard-map-blob)
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/dashboard', { waitUntil: 'networkidle' });
  const switcher = page.locator('#round-switcher-select');
  await expect(switcher).toBeVisible({ timeout: 15_000 });
  const { openRound, closedRound } = await switcher.evaluate((select) => {
    const opts = [...(select as HTMLSelectElement).options];
    return {
      openRound: opts.find((o) => !o.textContent?.includes('סגור'))?.value,
      closedRound: opts.find((o) => o.textContent?.includes('סגור'))?.value,
    };
  });

  if (openRound) {
    await page.goto(`/dashboard?round=${encodeURIComponent(openRound)}`, {
      waitUntil: 'networkidle',
    });
    await expect(page.locator('.map-locked-stone')).toBeVisible({ timeout: 15_000 });
    for (const vp of viewports) {
      await page.setViewportSize(vp);
      await page.waitForTimeout(150);
      const res = await auditStoneTextContainment(page, '.map-locked-stone');
      expect(res.count).toBe(1);
      expect(res.issues, `/dashboard .map-locked-stone @ ${vp.width}px`).toEqual([]);
    }
  }

  expect(closedRound).toBeTruthy();
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`/dashboard?round=${encodeURIComponent(closedRound!)}`, {
    waitUntil: 'networkidle',
  });
  await expect(page.locator('.dashboard-map-blob')).toHaveCount(8, { timeout: 15_000 });
  for (const vp of viewports) {
    await page.setViewportSize(vp);
    await page.waitForTimeout(150);
    const res = await auditStoneTextContainment(page, '.dashboard-map-blob');
    expect(res.count).toBe(8);
    expect(res.issues, `/dashboard .dashboard-map-blob @ ${vp.width}px`).toEqual([]);
  }

  // Stress every map stone with the longest status label ("נדרש טיפול מיידי")
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.evaluate(() => {
    document.querySelectorAll('.dashboard-map-blob-status').forEach((pill) => {
      const textNode = Array.from(pill.childNodes).find(
        (n) => n.nodeType === Node.TEXT_NODE && n.textContent?.trim(),
      );
      if (textNode) textNode.textContent = 'נדרש טיפול מיידי';
    });
  });
  await page.waitForTimeout(150);
  const stressedMap = await auditStoneTextContainment(page, '.dashboard-map-blob');
  expect(stressedMap.issues, 'stressed .dashboard-map-blob').toEqual([]);

  // 5. Respondent answer stones (.answer-stone)
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(answerPath, { waitUntil: 'networkidle' });
  const startBtn = page.getByRole('button', { name: /הבנתי, אפשר להתחיל|התחלת השאלון|מתחילים/i });
  if (await startBtn.isVisible().catch(() => false)) {
    await startBtn.click();
  }
  await expect(page.locator('.answer-stone').first()).toBeVisible({ timeout: 15_000 });
  for (const vp of viewports) {
    await page.setViewportSize(vp);
    await page.waitForTimeout(150);
    const res = await auditStoneTextContainment(page, '.answer-stone');
    expect(res.count).toBe(3);
    expect(res.issues, `/answer .answer-stone @ ${vp.width}px`).toEqual([]);
  }
});
