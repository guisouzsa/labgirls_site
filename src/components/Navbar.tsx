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

// The full-screen mobile menu has room for every section — including the
// two left out of the compact desktop bar.
const mobileLinks = [
  ...links.slice(0, 5),
  { id: "orientadores", label: "Orientadores" },
  { id: "nossa-rede", label: "Nossa rede" },
  ...links.slice(5),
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
  const [scrolled, setScrolled] = useState(false);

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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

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
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "bg-white/55 backdrop-blur-md shadow-[0_1px_0_0_rgba(26,26,26,0.06)]" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-2.5 sm:px-8">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            goTo("top");
          }}
          className="relative z-10 flex items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-velvet-orchid"
        >
          <Image
            src="/brand/logo-wordmark.png"
            alt="LabGirls Tech"
            width={1200}
            height={367}
            priority
            className="h-6 w-auto sm:h-7"
          />
        </a>

        <div className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={(e) => {
                e.preventDefault();
                goTo(l.id);
              }}
              aria-current={active === l.id ? "true" : undefined}
              className={`relative font-body text-sm font-medium transition-colors hover:text-velvet-orchid ${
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
            className="rounded-md bg-velvet-orchid px-4 py-2 font-body text-sm font-semibold text-paper transition-colors hover:bg-velvet-orchid-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-velvet-orchid focus-visible:ring-offset-2"
          >
            @labgirlstech
          </a>
        </div>

        <button
          className="relative z-10 flex h-9 w-9 flex-col items-center justify-center gap-1.5 md:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`h-0.5 w-6 bg-ink transition-transform motion-reduce:transition-none ${open ? "translate-y-2 rotate-45" : ""}`}
          />
          <span
            className={`h-0.5 w-6 bg-ink transition-opacity motion-reduce:transition-none ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`h-0.5 w-6 bg-ink transition-transform motion-reduce:transition-none ${open ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
      </nav>

      {/* Full-screen mobile menu — a real overlay, not an in-flow dropdown
          that page content could show through or overlap. */}
      <div
        className={`fixed inset-0 top-0 z-0 flex flex-col bg-white/90 backdrop-blur-md pb-8 pt-16 transition-opacity duration-200 motion-reduce:transition-none md:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!open}
      >
        <nav className="flex flex-1 flex-col justify-center gap-1 overflow-y-auto px-6">
          {mobileLinks.map((l, i) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={(e) => {
                e.preventDefault();
                goTo(l.id);
              }}
              tabIndex={open ? 0 : -1}
              style={{ transitionDelay: open ? `${i * 30}ms` : "0ms" }}
              className={`rounded-md px-3 py-3.5 font-display text-2xl tracking-wide transition-all duration-200 motion-reduce:transition-none motion-reduce:translate-y-0 ${
                open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
              } ${active === l.id ? "text-velvet-orchid" : "text-ink"}`}
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="px-6 pt-4">
          <a
            href="https://www.instagram.com/labgirlstech/"
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={open ? 0 : -1}
            className="block rounded-md bg-velvet-orchid px-5 py-3.5 text-center font-body text-base font-semibold text-paper"
          >
            @labgirlstech ↗
          </a>
        </div>
      </div>
    </header>
  );
}
