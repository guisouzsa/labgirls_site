/**
 * A single connecting line with circuit-style bends — solid stroke, no
 * blur, no gradient. Every use must have a `d` path that actually runs
 * between two specific elements in that composition; never used as
 * ambient texture.
 */
export function PathLine({
  d,
  width,
  height,
  color,
  className,
  strokeWidth = 1.5,
  dashed = false,
}: {
  d: string;
  width: number;
  height: number;
  color: string;
  className?: string;
  strokeWidth?: number;
  dashed?: boolean;
}) {
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      className={className}
      aria-hidden="true"
    >
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={dashed ? "4 5" : undefined}
      />
    </svg>
  );
}
