import { Sparkle } from "./decorative/Star";

export function SectionHeading({
  number,
  accent,
  eyebrow,
  title,
  description,
  align = "left",
}: {
  /** Presence marks this as a numbered main section — the value itself is no longer shown as text. */
  number?: string;
  accent?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {(number || eyebrow) && (
        <div
          className={`flex items-center gap-2.5 ${align === "center" ? "justify-center" : ""}`}
        >
          {number && accent && (
            <Sparkle size={16} className="shrink-0" style={{ color: accent }} />
          )}
          {number && <span className="h-px w-8 bg-ink/15" aria-hidden="true" />}
          {eyebrow && (
            <p
              className="font-body text-xs font-semibold tracking-[0.2em] uppercase"
              style={{ color: accent }}
            >
              {eyebrow}
            </p>
          )}
        </div>
      )}
      <h2 className="font-display mt-3 text-4xl leading-[0.95] tracking-wide text-ink sm:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 font-body text-base leading-relaxed text-ink/65">
          {description}
        </p>
      )}
    </div>
  );
}
