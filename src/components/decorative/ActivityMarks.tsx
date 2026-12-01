type MarkProps = { className?: string; size?: number; style?: React.CSSProperties };

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function SocialMark({ className, size = 36, style }: MarkProps) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} className={className} style={style} aria-hidden="true">
      <rect {...base} x="6" y="6" width="28" height="28" rx="3" />
      <circle {...base} cx="20" cy="20" r="7" />
      <circle cx="28" cy="12" r="1.6" fill="currentColor" />
    </svg>
  );
}

export function FairMark({ className, size = 36, style }: MarkProps) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} className={className} style={style} aria-hidden="true">
      <path {...base} d="M10 34 V6 L30 13 L10 20" />
    </svg>
  );
}

export function ResearchMark({ className, size = 36, style }: MarkProps) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} className={className} style={style} aria-hidden="true">
      <path {...base} d="M16 6 H24 M18 6 V15 L10 32 H30 L22 15 V6" />
    </svg>
  );
}

export function MarathonMark({ className, size = 36, style }: MarkProps) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} className={className} style={style} aria-hidden="true">
      <circle {...base} cx="20" cy="21" r="13" />
      <path {...base} d="M20 13 V21 L27 25" />
      <path {...base} d="M16 5 H24" />
    </svg>
  );
}

export function CourseMark({ className, size = 36, style }: MarkProps) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} className={className} style={style} aria-hidden="true">
      <path {...base} d="M4 12 L20 6 L36 12 L20 18 Z" />
      <path {...base} d="M11 16 V26 C11 28 15 30 20 30 C25 30 29 28 29 26 V16" />
    </svg>
  );
}

export function ArticleMark({ className, size = 36, style }: MarkProps) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} className={className} style={style} aria-hidden="true">
      <rect {...base} x="9" y="5" width="22" height="30" rx="1" />
      <path {...base} d="M14 14 H26 M14 20 H26 M14 26 H21" />
    </svg>
  );
}

export function EventMark({ className, size = 36, style }: MarkProps) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} className={className} style={style} aria-hidden="true">
      <rect {...base} x="6" y="8" width="28" height="26" rx="2" />
      <path {...base} d="M6 16 H34 M13 5 V11 M27 5 V11" />
      <circle cx="16" cy="24" r="1.6" fill="currentColor" />
      <circle cx="24" cy="24" r="1.6" fill="currentColor" />
    </svg>
  );
}
