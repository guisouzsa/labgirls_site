/**
 * The scalloped "postage stamp" motif from the real style guide
 * (Color Palette spread, pages 7-8) — a perforated-edge rectangle used
 * there as a swatch frame. Reused here as a small corner marker.
 */
function stampPath(w: number, h: number, bumpsX: number, bumpsY: number, r: number) {
  const segX = w / bumpsX;
  const segY = h / bumpsY;
  let d = `M ${r},0 `;
  for (let i = 0; i < bumpsX; i++) d += `A ${segX / 2},${r} 0 0 1 ${(i + 1) * segX},0 `;
  for (let i = 0; i < bumpsY; i++) d += `A ${r},${segY / 2} 0 0 1 ${w},${(i + 1) * segY} `;
  for (let i = 0; i < bumpsX; i++) d += `A ${segX / 2},${r} 0 0 1 ${w - (i + 1) * segX},${h} `;
  for (let i = 0; i < bumpsY; i++) d += `A ${r},${segY / 2} 0 0 1 0,${h - (i + 1) * segY} `;
  return d + "Z";
}

type StampProps = {
  accent: string;
  width?: number;
  height?: number;
  className?: string;
  style?: React.CSSProperties;
};

export function Stamp({ accent, width = 22, height = 22, className, style }: StampProps) {
  // Equal bump count on both axes of a square badge keeps every scallop
  // perfectly circular — an uneven bump grid (e.g. 2×3 on a non-square
  // box) reads as lopsided/crooked at small sizes.
  const bumpsX = 3;
  const bumpsY = 3;
  const r = (width / bumpsX) * 0.36;
  // The scallop bumps arc outward past the base w×h rect — pad the
  // viewBox by the bump radius so they aren't clipped at the edges.
  return (
    <svg
      viewBox={`${-r} ${-r} ${width + 2 * r} ${height + 2 * r}`}
      width={width + 2 * r}
      height={height + 2 * r}
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path d={stampPath(width, height, bumpsX, bumpsY, r)} fill={accent} />
    </svg>
  );
}
