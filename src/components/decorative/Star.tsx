function starPoints(points: number, innerRatio: number, size: number) {
  const cx = size / 2;
  const cy = size / 2;
  const outerR = size / 2;
  const innerR = outerR * innerRatio;
  const step = Math.PI / points;
  let d = "";
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = i * step - Math.PI / 2;
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    d += `${i === 0 ? "M" : "L"}${x.toFixed(2)},${y.toFixed(2)} `;
  }
  return d + "Z";
}

type StarProps = {
  className?: string;
  style?: React.CSSProperties;
  points?: number;
  size?: number;
  /** Render as an outline fragment instead of a solid fill — for layered, non-repetitive compositions. */
  outline?: boolean;
  strokeWidth?: number;
};

export function Star({
  className,
  style,
  points = 10,
  size = 100,
  outline = false,
  strokeWidth = 1.5,
}: StarProps) {
  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      width={size}
      height={size}
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path
        d={starPoints(points, 0.42, size)}
        fill={outline ? "none" : "currentColor"}
        stroke={outline ? "currentColor" : "none"}
        strokeWidth={outline ? strokeWidth : 0}
      />
    </svg>
  );
}

export function Sparkle({
  className,
  style,
  size = 48,
  outline = false,
  strokeWidth = 1.5,
}: StarProps) {
  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      width={size}
      height={size}
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path
        d={starPoints(4, 0.28, size)}
        fill={outline ? "none" : "currentColor"}
        stroke={outline ? "currentColor" : "none"}
        strokeWidth={outline ? strokeWidth : 0}
      />
    </svg>
  );
}
