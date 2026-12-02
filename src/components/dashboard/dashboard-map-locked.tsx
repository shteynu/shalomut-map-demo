"use client";

import Link from "next/link";
import { ArrowLeft, LockKeyhole } from "lucide-react";
import { dimensionPresentations } from "@/lib/dashboard/dimension-presentation";
import { useBlobFit } from "@/lib/hooks/use-blob-fit";
import { getNavigationAction, helpRoute } from "@/lib/navigation";
import { helpTopicAnchor } from "@/lib/help/manager-help";

/** Cap the decorative pebble track so a high threshold never floods the stone. */
const MAX_PROGRESS_PEBBLES = 20;

type DashboardMapLockedProps = {
  responseCount: number;
  minimumResponses: number;
  /**
   * Whether the round can still receive an answer, from `isRoundCollecting`.
   *
   * The count alone no longer says why a round is withheld. A collecting round
   * is withheld at seventeen answers out of ten, so working the reason out from
   * the two numbers above would print "another 0 answers and the map opens" —
   * a sentence a manager can watch stay false.
   */
  isCollecting: boolean;
};

export function DashboardMapLocked({
  responseCount,
  minimumResponses,
  isCollecting,
}: DashboardMapLockedProps) {
  const remaining = Math.max(minimumResponses - responseCount, 0);
  const distributeSurveyAction = getNavigationAction("distributeSurvey");
  const showProgressPebbles =
    minimumResponses > 0 && minimumResponses <= MAX_PROGRESS_PEBBLES;
  const filledPebbles = Math.min(Math.max(responseCount, 0), minimumResponses);
  const { containerRef } = useBlobFit(
    `${responseCount}-${minimumResponses}-${isCollecting}`,
  );

  return (
    <section
      ref={containerRef as React.RefObject<HTMLElement>}
      className="map-locked-stone"
      aria-label={
        isCollecting
          ? "המפה נעולה עד לסגירת הסבב"
          : "המפה נעולה עד להגעה לסף הפרטיות"
      }
    >
      <LockKeyhole size={42} aria-hidden="true" />
      <h2>המפה עדיין נעולה</h2>
      <span className="map-locked-count">
        <strong>{responseCount}</strong>
        {/*
          While the round is open the threshold is not what the number is
          measured against — it has often been passed already — so the count
          stands on its own rather than beside a target it has met.
        */}
        <span>
          {isCollecting
            ? "תשובות התקבלו עד כה"
            : `מתוך ${minimumResponses} תשובות נדרשות`}
        </span>
      </span>
      {showProgressPebbles ? (
        <div className="map-locked-pebbles" aria-hidden="true">
          {Array.from({ length: minimumResponses }, (_, index) => {
            const shape =
              dimensionPresentations[index % dimensionPresentations.length]
                .conceptPosition.radius;
            const rotate = ((index % 3) - 1) * 7;
            return (
              <span
                key={index}
                className={`map-locked-pebble${index < filledPebbles ? " is-filled" : ""}`}
                style={{
                  borderRadius: shape,
                  transform: `rotate(${rotate}deg)`,
                }}
              />
            );
          })}
        </div>
      ) : null}
      {/*
        Three reasons, and the same sentence is wrong about two of them. The
        round total is not the only thing that locks a map: the analysis also
        withholds a round that is still collecting, a round where a single
        question drew fewer answers than the threshold, and one whose
        questionnaire does not cover every dimension.
      */}
      {isCollecting ? (
        <p>
          התוצאות ייפתחו כשתסגרו את הסבב. כל עוד תשובות ממשיכות להגיע, כל רענון
          של המסך היה מציג חישוב על קבוצת משיבים מעט אחרת, וההפרש בין שתי צפיות
          היה חושף את תשובותיו של משיב יחיד. לכן סבב מתפרסם על סמך קבוצה אחת
          בלבד, ובינתיים מוצג מספר המשיבים.
        </p>
      ) : remaining > 0 ? (
        <p>
          הסבב נסגר עם {responseCount} תשובות מתוך {minimumResponses} הנדרשות,
          ולכן התוצאות לא ייפתחו. הסף הזה שומר על האנונימיות של הצוות: תוצאות
          מוצגות רק כשאי אפשר לזהות משיב בודד. אפשר לפתוח סבב חדש ולהזמין את
          הצוות שוב.
        </p>
      ) : (
        <p>
          מספר המשיבים הכללי כבר הושג, אבל חלק מהשאלון עדיין לא אסף מספיק תשובות
          כדי להציג אותו בלי לזהות משיב בודד. הסף הזה חל על כל שאלה בנפרד, ולא רק
          על הסבב כולו. בינתיים מוצג מספר המשיבים הכללי בלבד.
        </p>
      )}
      {/*
        Only while there is still something to collect. A closed round cannot
        receive another answer, so offering to hand out its link would be a
        button that changes nothing.
      */}
      {isCollecting ? (
        <Link className="primary-button" href={distributeSurveyAction.href}>
          {distributeSurveyAction.label}
          <ArrowLeft size={18} aria-hidden="true" />
        </Link>
      ) : null}
      {/*
        The dashboard renders without the global header, so this screen carries
        its own way to the explanation. A manager meeting a locked map is the
        likeliest person in the product to want it, and the least likely to
        find it by navigating somewhere else first.
      */}
      <Link className="map-locked-help" href={helpRoute(helpTopicAnchor("privacy"))}>
        למה התוצאה נעולה?
      </Link>
    </section>
  );
}
