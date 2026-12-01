"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const links = [
  { id: "sobre", label: "Sobre" },
  { id: "projetos", label: "Projetos" },
  { id: "conquistas", label: "Conquistas" },
  { id: "trajetoria", label: "Trajetória" },
  { id: "equipe", label: "Equipe" },
  { id: "galeria", label: "Galeria" },
  { id: "faca-parte", label: "Faça parte" },
];

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => !!el);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  function goTo(id: string) {
    setOpen(false);
    const behavior = prefersReducedMotion() ? "auto" : "smooth";
    if (id === "top") {
      window.scrollTo({ top: 0, behavior });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior, block: "start" });
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-transparent">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-8">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            goTo("top");
          }}
          className="flex items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-velvet-orchid"
        >
          <Image
            src="/brand/logo-wordmark.png"
            alt="LabGirls Tech"
            width={1200}
            height={367}
            priority
            className="h-7 w-auto sm:h-8"
          />
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={(e) => {
                e.preventDefault();
                goTo(l.id);
              }}
              aria-current={active === l.id ? "true" : undefined}
              className={`relative font-body text-[15px] font-medium transition-colors hover:text-velvet-orchid ${
                active === l.id ? "text-velvet-orchid" : "text-ink/80"
              }`}
            >
              {l.label}
              <span
                className={`absolute -bottom-1 left-0 h-[2px] bg-velvet-orchid transition-all duration-300 ${
                  active === l.id ? "w-full" : "w-0"
                }`}
              />
            </a>
          ))}
          <a
            href="https://www.instagram.com/labgirlstech/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md bg-velvet-orchid px-5 py-2.5 font-body text-sm font-semibold text-paper transition-colors hover:bg-velvet-orchid-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-velvet-orchid focus-visible:ring-offset-2"
          >
            @labgirlstech
          </a>
        </div>

        <button
          className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 md:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`h-0.5 w-6 bg-ink transition-transform ${open ? "translate-y-2 rotate-45" : ""}`}
          />
          <span className={`h-0.5 w-6 bg-ink transition-opacity ${open ? "opacity-0" : ""}`} />
          <span
            className={`h-0.5 w-6 bg-ink transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
      </nav>

      {open && (
        <div className="flex flex-col gap-1 bg-offwhite px-5 pb-5 pt-2 md:hidden">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={(e) => {
                e.preventDefault();
                goTo(l.id);
              }}
              className={`rounded-md px-3 py-2.5 font-body text-base font-medium ${
                active === l.id ? "bg-velvet-orchid/10 text-velvet-orchid" : "text-ink"
              }`}
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://www.instagram.com/labgirlstech/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 rounded-md bg-velvet-orchid px-5 py-3 text-center font-body text-sm font-semibold text-paper"
          >
            @labgirlstech
          </a>
        </div>
      )}
    </header>
  );
}
