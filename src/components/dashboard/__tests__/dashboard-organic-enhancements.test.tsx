import assert from "node:assert";
import test from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { ScoreRing } from "@/components/ui/score-ring";
import { DashboardDimensionDetail } from "../dashboard-dimension-page";
import { DashboardMapLocked } from "../dashboard-map-locked";
import { DashboardThresholdStrip } from "../dashboard-threshold-strip";
import { DimensionIdentityChip } from "../dimension-identity-chip";
import type { DashboardStone } from "@/lib/dashboard/dashboard-insights";
import { getDimensionPresentation } from "@/lib/dashboard/dimension-presentation";
import { SCORING_BANDS } from "@/lib/scoring-bands";
import {
  surveyInstrument,
  type WellbeingDimensionId,
  type WellbeingStatus,
} from "@/lib/shalomut-source";

test("ScoreRing uses CSS custom properties for track and fill with classic fallbacks", () => {
  const html = renderToStaticMarkup(<ScoreRing value={72} />);

  assert.match(html, /var\(--score-ring-track,\s*rgba\(45, 48, 126, 0\.18\)\)/);
  assert.match(html, /var\(--score-ring-fill,\s*var\(--teal\)\)/);
});

test("DimensionIdentityChip exposes data-status for Organic status tinting", () => {
  const dimension = getDimensionPresentation("balance")!;
  const html = renderToStaticMarkup(
    <DimensionIdentityChip dimension={dimension} status="red" />,
  );

  assert.match(html, /data-status="red"/);
});

test("DashboardMapLocked renders progress pebbles up to the privacy threshold", () => {
  const html = renderToStaticMarkup(
    <DashboardMapLocked
      responseCount={7}
      minimumResponses={10}
      isCollecting={false}
    />,
  );

  const filled = html.match(/map-locked-pebble is-filled/g) ?? [];
  const total = html.match(/\bmap-locked-pebble\b/g) ?? [];
  assert.strictEqual(filled.length, 7);
  assert.strictEqual(total.length, 10);
});

test("DashboardMapLocked omits progress pebbles when threshold exceeds visual cap", () => {
  const html = renderToStaticMarkup(
    <DashboardMapLocked
      responseCount={12}
      minimumResponses={30}
      isCollecting={true}
    />,
  );

  assert.doesNotMatch(html, /map-locked-pebbles/);
});

test("DashboardThresholdStrip plots all eight dimensions against SCORING_BANDS boundaries", () => {
  const scores = surveyInstrument.dimensions.reduce(
    (acc, dimension, index) => {
      const averageScore = 40 + index * 7;
      const computedStatus: WellbeingStatus =
        averageScore >= 75 ? "green" : averageScore >= 50 ? "yellow" : "red";
      acc[dimension.id] = { averageScore, computedStatus };
      return acc;
    },
    {} as Record<
      WellbeingDimensionId,
      { averageScore: number; computedStatus: WellbeingStatus }
    >,
  );

  const html = renderToStaticMarkup(
    <DashboardThresholdStrip
      dimensionScores={scores}
      roundId="round-42"
      scoreResolution={3}
    />,
  );

  const yellowMin = SCORING_BANDS.find((band) => band.status === "yellow")!.min;
  const greenMin = SCORING_BANDS.find((band) => band.status === "green")!.min;

  assert.match(html, new RegExp(`גבולות ${yellowMin} ו־${greenMin}`));
  assert.match(html, /±3/);
  const markers = html.match(/map-threshold-marker/g) ?? [];
  assert.strictEqual(markers.length, surveyInstrument.dimensions.length);
});

test("DashboardDimensionDetail renders the score card alongside the summary blob", () => {
  const dimension = getDimensionPresentation("balance")!;
  const stone: DashboardStone = {
    dimensionId: "balance",
    score: 42,
    status: "red",
    summary: ["סיכום לדוגמה."],
    interpretationUnavailable: false,
    summaryIsDeterministic: false,
    metricNarrativesAreDeterministic: false,
    metrics: [
      {
        label: "שאלה 1",
        value: "42 מתוך 100",
        helper: "12 משיבים",
        distribution: { green: 2, yellow: 4, red: 6 },
      },
    ],
    recommendations: [],
  };

  const html = renderToStaticMarkup(
    <DashboardDimensionDetail
      dimension={dimension}
      stone={stone}
      roundId="round-1"
      organizationName="בית ספר אורנים"
      roundTitle="סבב אביב"
    />,
  );

  assert.match(html, /dashboard-detail-score-card is-red/);
  assert.match(html, />42</);
  assert.match(html, /1 מדדים מרכזיים בממד/);
});
