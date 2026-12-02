import Link from "next/link";
import {
  dimensionPresentations,
  statusLabels,
} from "@/lib/dashboard/dimension-presentation";
import { dashboardDimensionRoute } from "@/lib/navigation";
import { SCORING_BANDS } from "@/lib/scoring-bands";
import type { WellbeingDimensionId, WellbeingStatus } from "@/lib/shalomut-source";
import { clamp } from "@/lib/utils/math";

const STATUS_DOT_COLOR: Record<WellbeingStatus, string> = {
  green: "var(--status-green-dot, var(--green))",
  yellow: "var(--status-yellow-dot, var(--yellow))",
  red: "var(--status-red-dot, var(--red-strong))",
};

/**
 * 0–100 threshold strip showing where every dimension sits relative to the
 * configured scoring-band boundaries and how far one respondent's answers can
 * move a score (`±scoreResolution`).
 */
export function DashboardThresholdStrip({
  dimensionScores,
  roundId,
  scoreResolution,
}: {
  dimensionScores: Record<
    WellbeingDimensionId,
    { averageScore: number; computedStatus: WellbeingStatus }
  >;
  roundId: string;
  scoreResolution: number;
}) {
  const yellowBand = SCORING_BANDS.find((band) => band.status === "yellow");
  const greenBand = SCORING_BANDS.find((band) => band.status === "green");
  const yellowMin = yellowBand?.min ?? 50;
  const greenMin = greenBand?.min ?? 75;
  const redWidth = yellowMin;
  const yellowWidth = Math.max(greenMin - yellowMin, 0);
  const greenWidth = Math.max(100 - greenMin, 0);

  const items = dimensionPresentations
    .map((dimension) => {
      const entry = dimensionScores[
        dimension.id as WellbeingDimensionId
      ] as (typeof dimensionScores)[WellbeingDimensionId] | undefined;
      if (!entry) return null;
      return {
        dimension,
        score: clamp(entry.averageScore, 0, 100),
        status: entry.computedStatus,
      };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null)
    .sort((left, right) => left.score - right.score);

  if (items.length === 0) {
    return null;
  }

  return (
    <section
      className="map-threshold-strip"
      aria-label="מיקום הממדים על סולם 0 עד 100 ביחס לגבולות הקטגוריות"
    >
      <div className="map-threshold-header">
        <strong>מיקום הממדים ביחס לגבולות {yellowMin} ו־{greenMin}</strong>
        <span>
          הטווח החיוור = השפעת משיב אחד (±{scoreResolution})
        </span>
      </div>

      <div className="map-threshold-track-wrap">
        <div className="map-threshold-track" aria-hidden="true">
          <span
            className="map-threshold-band-red"
            style={{ width: `${redWidth}%` }}
          />
          <span
            className="map-threshold-band-yellow"
            style={{ width: `${yellowWidth}%` }}
          />
          <span
            className="map-threshold-band-green"
            style={{ width: `${greenWidth}%` }}
          />
        </div>

        <span
          className="map-threshold-tick"
          style={{ insetInlineStart: `${yellowMin}%` }}
          aria-hidden="true"
        />
        <span
          className="map-threshold-tick"
          style={{ insetInlineStart: `${greenMin}%` }}
          aria-hidden="true"
        />

        {items.map((item, index) => {
          const halfSpread = Number.isFinite(scoreResolution)
            ? clamp(scoreResolution, 0, 25)
            : 0;
          const spreadStart = clamp(item.score - halfSpread, 0, 100);
          const spreadEnd = clamp(item.score + halfSpread, 0, 100);
          const dotColor = STATUS_DOT_COLOR[item.status];
          const label =
            item.status === "green"
              ? "חוזקה לשימור"
              : statusLabels[item.status];

          // Gently separate tied or near-tied scores on the same row so every
          // dimension pebble stays visible and clickable.
          const row = index % 2;
          const sameRowTies = items.filter(
            (other, otherIndex) =>
              otherIndex % 2 === row && Math.abs(other.score - item.score) <= 2,
          );
          const tieSlot = sameRowTies.indexOf(item);
          const visualPosition = clamp(
            item.score + (tieSlot - (sameRowTies.length - 1) / 2) * 3.4,
            2,
            98,
          );

          return (
            <span key={item.dimension.id}>
              {halfSpread > 0 ? (
                <span
                  className="map-threshold-spread"
                  style={{
                    insetInlineStart: `${spreadStart}%`,
                    width: `${Math.max(spreadEnd - spreadStart, 1)}%`,
                    backgroundColor: dotColor,
                  }}
                  aria-hidden="true"
                />
              ) : null}
              <Link
                href={dashboardDimensionRoute(item.dimension.id, roundId)}
                className={`map-threshold-marker ${row === 0 ? "is-top" : "is-bottom"}`}
                style={{
                  insetInlineStart: `${visualPosition}%`,
                  borderRadius: item.dimension.conceptPosition.radius,
                  backgroundColor: dotColor,
                }}
                title={`${item.dimension.conceptLabel}: ${item.score} (${label})`}
                aria-label={`${item.dimension.conceptLabel}: ציון ${item.score}, ${label}`}
              >
                {item.score}
              </Link>
            </span>
          );
        })}
      </div>

      <div className="map-threshold-axis" aria-hidden="true">
        <span style={{ insetInlineStart: "0%" }}>0</span>
        <span style={{ insetInlineStart: `${yellowMin}%` }}>{yellowMin}</span>
        <span style={{ insetInlineStart: `${greenMin}%` }}>{greenMin}</span>
        <span>100</span>
      </div>
    </section>
  );
}
