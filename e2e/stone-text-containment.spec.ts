import { expect, test } from '@playwright/test';
import { signIn } from './manager-session';

/**
 * Text inside an organic prose stone must stay inside the stone's curved corners.
 *
 * Prose stones (recommendations, dimension detail, metrics) used percentage
 * border-radii up to 72% vertically with fixed padding. Whenever a paragraph grew
 * taller than three lines, the bottom corner ellipses scaled with the height
 * and sliced right across the last lines of text. Capped organic radii paired
 * with ellipse-safe padding and `--blob-scale` keep every corner of the content
 * box strictly inside all four corner curves.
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

test('prose stones keep long Hebrew copy strictly inside their curved corners', async ({ page }) => {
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
                metrics: [],
              },
            ]),
          ),
        },
      }),
    });
  });

  const checkSelector = async (selector: string) =>
    page.evaluate((sel) => {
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
          W / (tlx + trx || 1),
          W / (blx + brx || 1),
          H / (tly + bly || 1),
          H / (try_ + bry || 1),
        );
        return [
          { rx: tlx * f, ry: tly * f },
          { rx: trx * f, ry: try_ * f },
          { rx: brx * f, ry: bry * f },
          { rx: blx * f, ry: bly * f },
        ];
      };

      const issues: string[] = [];
      document.querySelectorAll<HTMLElement>(sel).forEach((blob, idx) => {
        const W = blob.offsetWidth;
        const H = blob.offsetHeight;
        const [tl, tr, br, bl] = parseRadii(getComputedStyle(blob).borderRadius, W, H);
        const content = blob.firstElementChild as HTMLElement;
        const x1 =
          content.offsetParent === blob
            ? content.offsetLeft
            : content.offsetLeft - blob.offsetLeft;
        const y1 =
          content.offsetParent === blob
            ? content.offsetTop
            : content.offsetTop - blob.offsetTop;
        const x2 = x1 + content.offsetWidth;
        const y2 = y1 + content.offsetHeight;

        const checks = [
          ['TL', x1, y1],
          ['TR', x2, y1],
          ['BR', x2, y2],
          ['BL', x1, y2],
        ] as const;

        for (const [label, x, y] of checks) {
          let out = false;
          if (x < tl.rx && y < tl.ry && ((tl.rx - x) / tl.rx) ** 2 + ((tl.ry - y) / tl.ry) ** 2 > 1.001) out = true;
          if (x > W - tr.rx && y < tr.ry && ((x - (W - tr.rx)) / tr.rx) ** 2 + ((tr.ry - y) / tr.ry) ** 2 > 1.001) out = true;
          if (x > W - br.rx && y > H - br.ry && ((x - (W - br.rx)) / br.rx) ** 2 + ((y - (H - br.ry)) / br.ry) ** 2 > 1.001) out = true;
          if (x < bl.rx && y > H - bl.ry && ((bl.rx - x) / bl.rx) ** 2 + ((y - (H - bl.ry)) / bl.ry) ** 2 > 1.001) out = true;
          if (out) issues.push(`${sel} #${idx + 1} ${label} (${Math.round(x)},${Math.round(y)}) in ${W}x${H}`);
        }
      });
      return issues;
    }, selector);

  // 1. Recommendations screen (all 5 stones)
  await page.goto(`/dashboard/meaning/recommendations?round=${encodeURIComponent(closedRound!)}`, {
    waitUntil: 'networkidle',
  });
  await expect(page.locator('.dashboard-recommendation-blob')).toHaveCount(5, { timeout: 15_000 });
  expect(await checkSelector('.dashboard-recommendation-blob')).toEqual([]);

  // 2. Dimension detail screen (single blob + Organic score card)
  await page.goto(`/dashboard/meaning?round=${encodeURIComponent(closedRound!)}`, {
    waitUntil: 'networkidle',
  });
  await expect(page.locator('.dashboard-single-blob')).toBeVisible({ timeout: 15_000 });
  await expect(page.locator('.dashboard-detail-score-card')).toBeVisible();
  expect(await checkSelector('.dashboard-single-blob')).toEqual([]);
});
