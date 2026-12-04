"use client";

import { useId, useState } from "react";
import { Badge } from "./Badge";
import {
  AranduMark,
  AlertLilyMark,
  VotusMark,
  TribunaMark,
  SilencioMark,
} from "./decorative/ProjectMotifs";

// Every value below is one of the 8 official LabGirls hues, used solid —
// no gradient, no color-mix toward black or white.
const themes = {
  labgirls: {
    accent: "#662482", // Velvet Orchid
    Motif: AranduMark,
    badge: "labgirls" as const,
    badgeLabel: "Projeto 100% LabGirls",
    featured: true,
  },
  alertlily: {
    accent: "#D9486C", // Magenta Bloom
    Motif: AlertLilyMark,
    badge: "partner" as const,
    badgeLabel: "Projeto relacionado",
    featured: false,
  },
  votus: {
    accent: "#2469FF", // Digital Blue
    Motif: VotusMark,
    badge: "partner" as const,
    badgeLabel: "Projeto relacionado",
    featured: false,
  },
  tribuna: {
    accent: "#7398E7", // Cornflower Blue
    Motif: TribunaMark,
    badge: "partner" as const,
    badgeLabel: "Projeto relacionado",
    featured: false,
  },
  silencio: {
    accent: "#A37BB3", // Amethyst Smoke
    Motif: SilencioMark,
    badge: "partner" as const,
    badgeLabel: "Projeto relacionado",
    featured: false,
  },
};

export type ProjectTheme = keyof typeof themes;

export function ProjectCard({
  id,
  name,
  tagline,
  description,
  theme,
  results,
  meta,
  link,
}: {
  id?: string;
  name: string;
  tagline: string;
  description: string;
  theme: ProjectTheme;
  results?: { value: string; label: string }[];
  meta?: string;
  link?: { label: string; url: string };
}) {
  const t = themes[theme];
  const [expanded, setExpanded] = useState(false);
  const panelId = useId();

  return (
    <div
      id={id}
      className="group relative flex h-full flex-col overflow-hidden rounded-md border transition-shadow duration-200 hover:shadow-[0_10px_0_0_var(--card-accent)]"
      style={
        {
          borderColor: t.accent,
          "--card-accent": t.accent,
        } as React.CSSProperties
      }
    >
      {/* Solid identification band — no tint, no gradient */}
      <div
        className={`flex flex-wrap items-center gap-x-3 gap-y-2 ${t.featured ? "px-5 py-5 sm:px-8 sm:py-6" : "px-5 py-4 sm:px-6"}`}
        style={{ backgroundColor: t.accent }}
      >
        <div className="flex min-w-0 items-center gap-3">
          <t.Motif size={t.featured ? 32 : 26} className="shrink-0 text-paper" />
          <h3
            className={`font-display tracking-wide text-paper ${t.featured ? "text-[1.75rem] sm:text-4xl" : "text-xl sm:text-2xl"}`}
          >
            {name}
          </h3>
        </div>
        <Badge variant="outlineOnDark" className="border-paper/50 text-paper">
          {t.badgeLabel}
        </Badge>
      </div>

      <div className={`flex flex-1 flex-col ${t.featured ? "p-8" : "p-6"}`}>
        <p
          className={`font-body font-semibold ${t.featured ? "text-base" : "text-sm"}`}
          style={{ color: t.accent }}
        >
          {tagline}
        </p>
        <p
          className={`mt-3 font-body leading-relaxed text-ink/70 ${t.featured ? "text-base" : "text-[15px]"}`}
        >
          {description}
        </p>

        {results && results.length > 0 && (
          <div className={`mt-5 grid gap-4 ${t.featured ? "sm:grid-cols-2" : ""}`}>
            {results.map((r) => (
              <div key={r.label} className="border-l-2 pl-3" style={{ borderColor: t.accent }}>
                <p className="font-display text-2xl tracking-wide text-ink">{r.value}</p>
                <p className="mt-0.5 font-body text-xs leading-snug text-ink/55">{r.label}</p>
              </div>
            ))}
          </div>
        )}

        {(meta || link) && (
          <div
            id={panelId}
            className="grid transition-all duration-300 ease-out"
            style={{ gridTemplateRows: expanded ? "1fr" : "0fr" }}
          >
            <div className="overflow-hidden">
              <div className="mt-4 border-t border-ink/10 pt-4">
                {meta && (
                  <p className="font-body text-xs font-semibold tracking-wide text-ink/45 uppercase">
                    {meta}
                  </p>
                )}
                {link && (
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 font-body text-sm font-semibold underline-offset-2 hover:underline"
                    style={{ color: t.accent }}
                  >
                    {link.label} ↗
                  </a>
                )}
              </div>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          aria-controls={meta || link ? panelId : undefined}
          className="mt-auto flex items-center gap-1.5 self-start pt-5 font-body text-sm font-semibold transition-colors focus-visible:outline-none"
          style={{ color: t.accent }}
        >
          {expanded ? "Ver menos" : "Saiba mais"}
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            className={`transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
            aria-hidden="true"
          >
            <path
              d="M2 4 L6 8 L10 4"
              stroke="currentColor"
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
