"use client";

import { useState } from "react";
import Image from "next/image";
import { Stamp } from "./decorative/Stamp";
import { Sparkle } from "./decorative/Star";

const accents = ["#D9486C", "#2469FF", "#DC6A7F", "#A37BB3"];

export function TeamCard({
  index = 0,
  name,
  photo,
  role,
}: {
  index?: number;
  name: string;
  photo: string;
  role?: string;
}) {
  const [open, setOpen] = useState(false);
  const accent = accents[index % accents.length];
  const roleConfirmed = Boolean(role);

  return (
    <button
      type="button"
      onClick={() => setOpen((v) => !v)}
      aria-expanded={open}
      className="group block w-full text-left"
    >
      <div
        className="relative aspect-[4/5] overflow-hidden border-2 transition-transform duration-200 group-hover:-translate-y-1"
        style={{ borderColor: accent }}
      >
        <Image
          src={photo}
          alt={name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover object-[50%_18%] grayscale-[15%] transition-transform duration-300 group-hover:scale-105"
        />

        <span
          aria-hidden="true"
          className="absolute left-3 top-3 transition-transform duration-200 motion-reduce:transition-none group-hover:-translate-y-0.5"
        >
          <Stamp accent={accent} width={22} height={22} />
          <Sparkle
            size={9}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-paper"
          />
        </span>

        <span
          className="absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-white/70"
          aria-hidden="true"
        />
      </div>

      <div
        className="h-1 w-full transition-all duration-200"
        style={{ backgroundColor: accent, opacity: open ? 1 : 0.25 }}
        aria-hidden="true"
      />

      <div className="pt-3">
        <p className="font-display text-xl tracking-wide text-ink">{name}</p>
        <p
          className="mt-0.5 font-body text-xs font-semibold tracking-wide uppercase"
          style={{ color: accent }}
        >
          {role ?? "Função — pendente"}
        </p>
      </div>

      {!roleConfirmed && (
        <div
          className="grid transition-all duration-300 ease-out"
          style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
        >
          <div className="overflow-hidden">
            <p className="pt-2 font-body text-xs leading-relaxed text-ink/45">
              Função e demais informações a confirmar com a equipe.
            </p>
          </div>
        </div>
      )}
    </button>
  );
}
