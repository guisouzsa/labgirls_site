/**
 * The halftone dot-burst from the official style guide's poster material —
 * a corner of solid dots radiating outward, no blur or gradient function
 * involved. Used as a corner accent, never as full-bleed texture.
 */
export function HalftoneBurst({
  color,
  size = 160,
  className,
  corner = "top-right",
}: {
  color: string;
  size?: number;
  className?: string;
  corner?: "top-right" | "bottom-left";
}) {
  const origin = corner === "top-right" ? { x: size, y: 0 } : { x: 0, y: size };
  const rings = 7;
  const dots: { cx: number; cy: number; r: number; o: number }[] = [];

  for (let ring = 1; ring <= rings; ring++) {
    const radius = (ring / rings) * size;
    const count = ring * 3;
    const dotR = Math.max(1.2, 3.2 - ring * 0.3);
    const opacity = 1 - (ring - 1) * 0.11;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI / 2) * (i / (count - 1)) + Math.PI; // quarter arc
      const cx = origin.x + radius * Math.cos(angle);
      const cy = origin.y + radius * Math.sin(angle);
      if (cx < 0 || cx > size || cy < 0 || cy > size) continue;
      dots.push({ cx, cy, r: dotR, o: opacity });
    }
  }

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
    >
      {dots.map((d, i) => (
        <circle key={i} cx={d.cx} cy={d.cy} r={d.r} fill={color} opacity={d.o} />
      ))}
    </svg>
  );
}
