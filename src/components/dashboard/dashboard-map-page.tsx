"use client";

import Link from "next/link";
import { useState } from "react";
import { Download, Info, List, Map as MapIcon, MousePointer2, Move } from "lucide-react";
import { DimensionIcon } from "@/components/ui/dimension-icon";
import { ScoreRing } from "@/components/ui/score-ring";
import {
  dimensionPresentations,
  getDimensionSurface,
  statusLabels,
} from "@/lib/dashboard/dimension-presentation";
import type { DimensionDivision } from "@/lib/dashboard/dimension-division";
import {
  isNearBandEdge,
  minimumReadableDelta,
  type RoundComparison,
} from "@/lib/dashboard/round-comparison";
import { dashboardDimensionRoute } from "@/lib/navigation";
import type { RoundSwitcherOptions } from "@/lib/rounds/round-options";
import type { AiInsightsUiState } from "@/lib/hooks/use-ai-insights";
import {
  useAiInsights,
  type AiInsightsWatchStatus,
} from "@/lib/hooks/use-ai-insights";
import type { WellbeingDimensionId, WellbeingStatus } from "@/lib/shalomut-source";
import { clamp } from "@/lib/utils/math";
import {
  DashboardAiArrivedNotice,
  DashboardAiInsightsState,
  DashboardAiRefreshNotice,
} from "./dashboard-ai-insights-state";
import { DashboardMapInteractive } from "./dashboard-map-interactive";
import { DashboardHeading } from "./dashboard-heading";
import { DashboardHomeLink } from "./dashboard-home-link";
import { DashboardMapLocked } from "./dashboard-map-locked";
import { DashboardDividedDimensionsNotice } from "./dashboard-divided-dimensions-notice";
import { DashboardPartialMapNotice } from "./dashboard-partial-map-notice";
import { DashboardRoundComparison } from "./dashboard-round-comparison";
import { DashboardThresholdStrip } from "./dashboard-threshold-strip";
import { RoundSwitcher } from "@/components/round/round-switcher";

type DashboardMapPageProps = {
  roundId: string;
  organizationName: string;
  roundTitle: string;
  responseCount: number;
  minimumResponses: number;
  overallScore: number;
  dimensionScores: Record<
    WellbeingDimensionId,
    { averageScore: number; computedStatus: WellbeingStatus }
  >;
  roundOptions: RoundSwitcherOptions;
  roundSwitcherAction: string;
  /** The previous round's numbers, when there is a comparable one. */
  comparison: RoundComparison | null;
  /** Dimensions whose answers split between the two ends of the scale. */
  divisions: DimensionDivision[];
  /**
   * Whether this round's numbers are withheld, as the analysis decided it.
   *
   * Passed in rather than recomputed here. This screen used to decide for
   * itself with `responseCount < minimumResponses`, which is one of the three
   * conditions the analysis actually uses — it also locks a round whose
   * questionnaire does not cover every dimension, and one where a single
   * question drew fewer answers than the threshold. When the two disagreed the
   * analysis withheld `dimensionScores` and this screen rendered the map
   * anyway, which is a crash on the manager's main page rather than a wrong
   * number.
   */
  isLocked: boolean;
  /** Whether the round can still receive an answer, so the locked screen says the true reason. */
  isCollecting: boolean;
  /**
   * Whether the reader may order an analysis for this round. A school user
   * reads the map and does not run it (owner decision, 2026-08-23), so the
   * empty and failed states of the sidebar summary lose their button.
   */
  mayAct: boolean;
};

export function DashboardMapPage({
  roundId,
  organizationName,
  roundTitle,
  responseCount,
  minimumResponses,
  overallScore,
  dimensionScores,
  roundOptions,
  roundSwitcherAction,
  comparison,
  divisions,
  isLocked,
  isCollecting,
  mayAct,
}: DashboardMapPageProps) {

  if (isLocked) {
    return (
      <div className="dashboard-page stone-page">
        <DashboardHeading
          title="מפת השלומות"
          organizationName={organizationName}
          roundTitle={roundTitle}
        />
        {/* A locked round is exactly when a manager wants the other rounds. */}
        <RoundSwitcher
          options={roundOptions}
          action={roundSwitcherAction}
          align="center"
        />
        <DashboardMapLocked
          responseCount={responseCount}
          minimumResponses={minimumResponses}
          isCollecting={isCollecting}
        />
      </div>
    );
  }

  return (
    <DashboardMapReady
      roundId={roundId}
      organizationName={organizationName}
      roundTitle={roundTitle}
      minimumResponses={minimumResponses}
      overallScore={overallScore}
      dimensionScores={dimensionScores}
      roundOptions={roundOptions}
      roundSwitcherAction={roundSwitcherAction}
      comparison={comparison}
      divisions={divisions}
      responseCount={responseCount}
      mayAct={mayAct}
    />
  );
}

export function DashboardOverviewSummary({
  state,
  onRetry,
  roundId,
  watch,
  mayAct,
}: {
  state: AiInsightsUiState;
  onRetry: () => void;
  roundId?: string;
  watch?: AiInsightsWatchStatus;
  /**
   * See `DashboardMapPageProps`. Required for the reason spelled out on
   * `DashboardAiInsightsState`: both branches below reach that component.
   */
  mayAct: boolean;
}) {
  if (state.status !== "ready") {
    return (
      <DashboardAiInsightsState
        state={state}
        onRetry={onRetry}
        roundId={roundId}
        watch={watch}
        mayAct={mayAct}
      />
    );
  }

  const summary = state.value.overallSummary;
  const summaryIsDeterministic = state.value.overallSummaryIsDeterministic;

  if (!summary) {
    return (
      <DashboardAiInsightsState
        state={{ status: "error", error: "Missing organization summary." }}
        onRetry={onRetry}
        roundId={roundId}
        mayAct={mayAct}
      />
    );
  }

  return (
    <section className="dashboard-ai-state" aria-labelledby="dashboard-overview-summary-title">
      <h2 id="dashboard-overview-summary-title">סיכום ארגוני</h2>
      <p>{summary}</p>
      {summaryIsDeterministic ? (
        <p className="dashboard-blob-provenance" role="note">
          המשפט הזה נגזר ממספר הממדים של הסבב ולא נכתב על ידי המודל. הוא קובע
          כמה ממדים דורשים תשומת לב וכמה הם חוזקות לשימור, בלי פרשנות מעבר
          לכך, ואפשר להפעיל ניתוח מחדש כדי לקבל קריאה מלאה.
        </p>
      ) : null}
    </section>
  );
}

const SORTED_BAR_COLOR: Record<WellbeingStatus, string> = {
  green: "var(--status-green-dot, var(--green))",
  yellow: "var(--status-yellow-dot, var(--yellow))",
  red: "var(--status-red-dot, var(--red-strong))",
};

function DashboardMapReady({
  roundId,
  organizationName,
  roundTitle,
  minimumResponses,
  overallScore,
  dimensionScores,
  roundOptions,
  roundSwitcherAction,
  comparison,
  divisions,
  responseCount,
  mayAct,
}: Omit<DashboardMapPageProps, "isLocked" | "isCollecting">) {
  const { state, reload, watch } = useAiInsights(roundId);
  const [viewMode, setViewMode] = useState<"map" | "list">("map");

  /*
   * How many colours this round could have chosen either way.
   *
   * Said once, as a count, rather than marked on each stone: with ten
   * respondents one person is worth ten points, so in a school scoring in the
   * forties and fifties every stone sits near the 50 edge, and eight identical
   * warnings tell a principal less than one sentence does.
   */
  const scoreResolution = minimumReadableDelta(responseCount, responseCount);
  const scoreEntries = Object.values(dimensionScores);
  const dimensionsNearEdge = scoreEntries.filter((entry) =>
    isNearBandEdge(entry.averageScore, scoreResolution),
  ).length;
  const greenCount = scoreEntries.filter((entry) => entry.computedStatus === "green").length;
  const yellowCount = scoreEntries.filter((entry) => entry.computedStatus === "yellow").length;
  const redCount = scoreEntries.filter((entry) => entry.computedStatus === "red").length;
  const hasDataNotes = Boolean(comparison || divisions.length > 0 || dimensionsNearEdge > 0);

  const sortedDimensions = dimensionPresentations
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

  return (
    <div className="dashboard-page stone-page dashboard-map-screen">
      <DashboardHomeLink />

      <div className="dashboard-map-layout">
        <aside className="map-sidebar" aria-label="סיכום מצב נוכחי">
          <p className="eyebrow">מצב נוכחי</p>
          <h1>מפת השלומות</h1>
          <p className="map-sidebar-org">
            {organizationName}, {roundTitle}
          </p>

          <RoundSwitcher
            options={roundOptions}
            action={roundSwitcherAction}
            align="center"
          />

          <div className="score-ring-card">
            <div className="score-ring-card-top">
              <div className="score-ring-value">
                <small>ציון כולל</small>
                <strong>{overallScore}</strong>
                <small>מתוך 100</small>
              </div>
              <ScoreRing value={overallScore} />
            </div>
            <div className="map-status-counts" aria-label="התפלגות ממדים לפי סטטוס">
              <span className="map-status-count-pill is-green">
                <span className="status-dot status-green" aria-hidden="true" />
                {greenCount} חוזקות
              </span>
              <span className="map-status-count-pill is-yellow">
                <span className="status-dot status-yellow" aria-hidden="true" />
                {yellowCount} סבירים
              </span>
              <span className="map-status-count-pill is-red">
                <span className="status-dot status-red" aria-hidden="true" />
                {redCount} לטיפול
              </span>
            </div>
          </div>

          <DashboardOverviewSummary
            state={state}
            onRetry={reload}
            watch={watch}
            roundId={roundId}
            mayAct={mayAct}
          />

          {/* Beside the summary, not above the map: the gap is a fact about
              this analysis, and the sidebar is where the analysis is read.
              The re-analysis note joins it for the same reason, and only here:
              every dashboard screen is reached through this one, and the same
              standing sentence repeated on four of them would be read on none.

              The arrival notice does not follow that rule, and is repeated on
              the detail screens on purpose. It is not a standing fact about
              the analysis but a report of a change that happened on the screen
              in front of the reader — and the reader who waited on a dimension
              screen is exactly the one it is for. */}
          {state.status === "ready" ? (
            <>
              <DashboardAiRefreshNotice
                refresh={state.refresh}
                onRetry={reload}
                watch={watch}
              />
              <DashboardAiArrivedNotice watch={watch} />
              <DashboardPartialMapNotice
                gaps={state.value.gapsByReason}
                deterministicSummaries={
                  state.value.dimensionsWithDeterministicSummary
                }
              />
            </>
          ) : null}

          <button type="button" className="primary-button" onClick={() => window.print()}>
            <Download size={18} aria-hidden="true" />
            הורדת דוח
          </button>

          <details className="map-sidebar-details" open={hasDataNotes}>
            <summary>על הנתונים וההשוואה</summary>
            <div className="map-sidebar-details-body">
              {comparison ? (
                <DashboardRoundComparison comparison={comparison} />
              ) : null}

              <DashboardDividedDimensionsNotice divisions={divisions} />

              {dimensionsNearEdge > 0 ? (
                <p className="map-sidebar-band-note">
                  {dimensionsNearEdge === Object.keys(dimensionScores).length
                    ? "כל הממדים"
                    : `${dimensionsNearEdge} ממדים`}{" "}
                  נמצאים במרחק של פחות מ־{scoreResolution} נקודות מגבול הקטגוריה, וזה
                  בדיוק המרחק שמשיב אחד יכול להזיז ב־{responseCount} משיבים. הצבע שם
                  הוא הערכה, לא הכרעה.
                </p>
              ) : null}

              <p className="map-sidebar-desc">
                המפה מציגה תמונת מצב עדכנית של ממדי השלומות בבית הספר. כל אבן מייצגת ממד אחד,
                והנקודה הצבעונית לצידה מסמנת את הסטטוס שלו.
              </p>
            </div>
          </details>

          <div className="map-privacy-note">
            <Info size={20} aria-hidden="true" />
            <p>
              הגנת פרטיות מופעלת: הנתונים מוצגים ברמה מצרפית בלבד (מינימום{" "}
              {minimumResponses} משיבים) כדי לשמור על אנונימיות.
            </p>
          </div>
        </aside>

        <div className="map-stage-column">
          <div className="map-stage-toolbar">
            <div className="dashboard-map-hint" aria-label="הנחיית שימוש במפה">
              {viewMode === "map" ? (
                <>
                  <Move className="hint-icon-desktop" size={16} aria-hidden="true" />
                  <MousePointer2 className="hint-icon-mobile" size={16} aria-hidden="true" />
                  <span className="hint-text-desktop">
                    גררו לסידור · לחצו לפירוט (במקלדת: מקשי החיצים ו־Shift)
                  </span>
                  <span className="hint-text-mobile">לחצו על אבן כדי לפתוח פירוט.</span>
                </>
              ) : (
                <>
                  <MousePointer2 size={16} aria-hidden="true" />
                  <span>לחצו על ממד לפתיחת פירוט, מדדים והמלצות</span>
                </>
              )}
            </div>

            <div className="map-view-toggle" role="group" aria-label="תצוגת המפה">
              <button
                type="button"
                aria-pressed={viewMode === "map"}
                onClick={() => setViewMode("map")}
              >
                <MapIcon size={15} aria-hidden="true" />
                מפה
              </button>
              <button
                type="button"
                aria-pressed={viewMode === "list"}
                onClick={() => setViewMode("list")}
              >
                <List size={15} aria-hidden="true" />
                רשימה לפי ציון
              </button>
            </div>
          </div>

          {viewMode === "map" ? (
            <>
              <DashboardMapInteractive
                dimensionScores={dimensionScores}
                roundId={roundId}
                dimensionDeltas={comparison?.dimensionDeltas ?? null}
                divisions={divisions}
                minimumReadableDelta={
                  comparison?.minimumReadableDelta ?? Number.POSITIVE_INFINITY
                }
                responseCount={responseCount}
              />
              <DashboardThresholdStrip
                dimensionScores={dimensionScores}
                roundId={roundId}
                scoreResolution={scoreResolution}
              />
            </>
          ) : (
            <ul className="map-sorted-list" aria-label="רשימת ממדי השלומות לפי ציון">
              {sortedDimensions.map(({ dimension, score, status }) => {
                const displayStatusLabel =
                  status === "green" ? "חוזקה לשימור" : statusLabels[status];
                return (
                  <li key={dimension.id}>
                    <Link
                      className="map-sorted-row"
                      href={dashboardDimensionRoute(dimension.id, roundId)}
                    >
                      <span
                        className="map-sorted-pebble"
                        style={{
                          borderRadius: dimension.conceptPosition.radius,
                          backgroundColor: getDimensionSurface(status),
                        }}
                        aria-hidden="true"
                      >
                        <DimensionIcon dimensionId={dimension.id} size={18} />
                      </span>
                      <span className="map-sorted-title">
                        <strong>{dimension.conceptLabel}</strong>
                        <small>{dimension.subtitle}</small>
                      </span>
                      <span className="map-sorted-bar" aria-hidden="true">
                        <span
                          style={{
                            width: `${score}%`,
                            backgroundColor: SORTED_BAR_COLOR[status],
                          }}
                        />
                      </span>
                      <span className="map-sorted-score">{score}</span>
                      <span className={`map-sorted-status map-status-count-pill is-${status}`}>
                        <span className={`status-dot status-${status}`} aria-hidden="true" />
                        {displayStatusLabel}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
