type MotifProps = {
  className?: string;
  size?: number;
  style?: React.CSSProperties;
};

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/** The "<>" glyph from the LabGirls wordmark — Arandu is the one project that is LabGirls itself. */
export function AranduMark({ className, size = 40, style }: MotifProps) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} className={className} style={style} aria-hidden="true">
      <path {...base} d="M20 14 L10 24 L20 34" />
      <path {...base} d="M28 14 L38 24 L28 34" />
    </svg>
  );
}

/** A pulse / alert line inside a shield — security & attention. */
export function AlertLilyMark({ className, size = 40, style }: MotifProps) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} className={className} style={style} aria-hidden="true">
      <path {...base} d="M24 6 L39 11 V23 C39 33 32.5 39.5 24 42 C15.5 39.5 9 33 9 23 V11 Z" />
      <path {...base} d="M14 24 H20 L23 17 L27 31 L30 24 H35" />
    </svg>
  );
}

/** A ballot check — civic participation. */
export function VotusMark({ className, size = 40, style }: MotifProps) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} className={className} style={style} aria-hidden="true">
      <path {...base} d="M10 14 H38 V38 H10 Z" />
      <path {...base} d="M16 25 L21.5 31 L33 18" />
    </svg>
  );
}

/** Quote marks — voice and discourse. */
export function TribunaMark({ className, size = 40, style }: MotifProps) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} className={className} style={style} aria-hidden="true">
      <path {...base} d="M10 16 C10 16 17 16 17 23 C17 28 13 30 10 30" />
      <path {...base} d="M26 16 C26 16 33 16 33 23 C33 28 29 30 26 30" />
    </svg>
  );
}

/** A sound wave settling to a flat line — the sensor from Silêncio Inteligente. */
export function SilencioMark({ className, size = 40, style }: MotifProps) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} className={className} style={style} aria-hidden="true">
      <path {...base} d="M6 24 H12 L16 12 L22 36 L27 18 L31 30 L34 24 H42" />
    </svg>
  );
}
