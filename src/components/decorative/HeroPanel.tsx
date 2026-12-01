"use client";

import { useState } from "react";
import { Star } from "./Star";

type Node = { id: string; label: string; text: string; accent: string };

/**
 * The hero's interactive composition: a central Lab Girls star connected
 * by straight lines to eight real dimensions of the project. Click or
 * tap a node to see what it means; the center shows the project overview
 * when nothing is selected. Built entirely from the star + node + line
 * vocabulary already established — no new mascots or illustrations.
 */
export function HeroPanel({ nodes }: { nodes: Node[] }) {
  const [active, setActive] = useState<string | null>(null);
  const current = nodes.find((n) => n.id === active) ?? null;

  const size = 100; // percentage-based coordinate space
  const center = { x: 50, y: 50 };
  const radius = 40;

  const positions = nodes.map((n, i) => {
    const angle = (2 * Math.PI * i) / nodes.length - Math.PI / 2;
    return {
      ...n,
      x: center.x + radius * Math.cos(angle),
      y: center.y + radius * Math.sin(angle),
    };
  });

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="relative aspect-square w-[280px] sm:w-[360px] lg:w-[420px]">
        <svg
          viewBox={`0 0 ${size} ${size}`}
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          {positions.map((n) => (
            <line
              key={n.id}
              x1={center.x}
              y1={center.y}
              x2={n.x}
              y2={n.y}
              stroke={active === n.id ? n.accent : "#1A1A1A"}
              strokeOpacity={active === n.id ? 1 : 0.12}
              strokeWidth={active === n.id ? 0.6 : 0.35}
            />
          ))}
        </svg>

        {/* Center node — Lab Girls itself */}
        <button
          type="button"
          onClick={() => setActive(null)}
          aria-label="Visão geral do Lab Girls"
          className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center focus-visible:outline-none"
          style={{ left: `${center.x}%`, top: `${center.y}%` }}
        >
          <Star
            size={64}
            className={`text-velvet-orchid transition-transform duration-300 ${!active ? "scale-110" : ""}`}
          />
        </button>

        {positions.map((n) => (
          <button
            key={n.id}
            type="button"
            onClick={() => setActive((v) => (v === n.id ? null : n.id))}
            aria-pressed={active === n.id}
            className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5 focus-visible:outline-none"
            style={{ left: `${n.x}%`, top: `${n.y}%` }}
          >
            <span
              className="h-3.5 w-3.5 rounded-full border-2 border-white transition-transform duration-200"
              style={{
                backgroundColor: n.accent,
                transform: active === n.id ? "scale(1.5)" : "scale(1)",
              }}
            />
            <span
              className="whitespace-nowrap font-body text-[11px] font-semibold tracking-wide uppercase"
              style={{ color: active === n.id ? n.accent : "#1A1A1A99" }}
            >
              {n.label}
            </span>
          </button>
        ))}
      </div>

      <div className="min-h-[72px] max-w-sm text-center">
        {current ? (
          <>
            <p
              className="font-display text-lg tracking-wide"
              style={{ color: current.accent }}
            >
              {current.label}
            </p>
            <p className="mt-1 font-body text-sm leading-relaxed text-ink/65">
              {current.text}
            </p>
          </>
        ) : (
          <p className="font-body text-sm leading-relaxed text-ink/55">
            Toque em um ponto para conhecer essa dimensão do Lab Girls.
          </p>
        )}
      </div>
    </div>
  );
}
