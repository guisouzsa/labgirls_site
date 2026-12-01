"use client";

import { useId, useState } from "react";
import { NodeDot } from "./decorative/NodeDot";

export function NetworkCard({
  name,
  org,
  description,
  accent,
  link,
  note,
}: {
  name: string;
  org: string;
  description: string;
  accent: string;
  link?: { label: string; url: string };
  note?: string;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div className="border border-ink/10 bg-white p-6">
      <div className="flex items-center gap-2.5">
        <NodeDot color={accent} size={10} />
        <p
          className="font-body text-xs font-semibold tracking-[0.15em] uppercase"
          style={{ color: accent }}
        >
          {org}
        </p>
      </div>
      <h3 className="font-display mt-2 text-2xl tracking-wide text-ink">{name}</h3>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={panelId}
        className="mt-3 flex items-center gap-1.5 font-body text-sm font-semibold focus-visible:outline-none"
        style={{ color: accent }}
      >
        {open ? "Ver menos" : "Saiba mais"}
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        >
          <path d="M2 4 L6 8 L10 4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <div
        id={panelId}
        className="grid transition-all duration-300 ease-out"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <p className="mt-3 border-t border-ink/10 pt-3 font-body text-sm leading-relaxed text-ink/65">
            {description}
          </p>
          {note && (
            <p className="mt-2 font-body text-xs font-semibold tracking-wide text-ink/40 uppercase">
              {note}
            </p>
          )}
          {link && (
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 font-body text-sm font-semibold underline-offset-2 hover:underline"
              style={{ color: accent }}
            >
              {link.label} ↗
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
