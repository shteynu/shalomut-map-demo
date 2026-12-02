import { clamp } from "@/lib/utils/math";

type ScoreRingProps = {
  value: number;
  size?: number;
  strokeWidth?: number;
};

/* Progress ring: CSS-variable driven so Organic uses terracotta on warm sand
   while Classic keeps teal on navy. In RTL the ring sweeps counter-clockwise
   from 12 o'clock. */
export function ScoreRing({ value, size = 96, strokeWidth = 10 }: ScoreRingProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = clamp(value, 0, 100);
  const filled = (clamped / 100) * circumference;

  return (
    <svg
      className="score-ring"
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label={`ציון כולל ${clamped} מתוך 100`}
    >
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="var(--score-ring-track, rgba(45, 48, 126, 0.18))"
        strokeWidth={strokeWidth}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="var(--score-ring-fill, var(--teal))"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={`${filled} ${circumference - filled}`}
        transform={`rotate(90 ${size / 2} ${size / 2}) scale(-1 1) translate(-${size} 0)`}
      />
    </svg>
  );
}
