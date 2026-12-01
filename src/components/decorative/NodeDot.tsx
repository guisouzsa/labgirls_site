/**
 * A small filled node — the connector endpoint used wherever a PathLine
 * terminates: section markers, the timeline spine, the hero diagram.
 * Never placed on its own without a line or number it belongs to.
 */
export function NodeDot({
  color,
  size = 10,
  className = "",
  pulse = false,
  style,
}: {
  color: string;
  size?: number;
  className?: string;
  pulse?: boolean;
  style?: React.CSSProperties;
}) {
  return (
    <span
      className={`inline-block shrink-0 rounded-full ${pulse ? "animate-soft-pulse" : ""} ${className}`}
      style={{ width: size, height: size, backgroundColor: color, ...style }}
      aria-hidden="true"
    />
  );
}
