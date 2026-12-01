"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Sparkle } from "./decorative/Star";
import type { GalleryItem } from "@/data/content";

function Frame({ variant, accent, index }: { variant: "bracket" | "tab" | "outline"; accent: string; index: number }) {
  if (variant === "bracket") {
    const corners = [
      "left-2 top-2 border-l-2 border-t-2",
      "right-2 top-2 border-r-2 border-t-2",
      "left-2 bottom-2 border-l-2 border-b-2",
      "right-2 bottom-2 border-r-2 border-b-2",
    ];
    return (
      <>
        {corners.map((pos) => (
          <span
            key={pos}
            aria-hidden="true"
            className={`pointer-events-none absolute h-4 w-4 transition-all duration-200 motion-reduce:transition-none group-hover:h-5 group-hover:w-5 ${pos}`}
            style={{ borderColor: accent }}
          />
        ))}
      </>
    );
  }
  if (variant === "tab") {
    return (
      <>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-[6px] transition-all duration-200 motion-reduce:transition-none group-hover:w-[9px]"
          style={{ backgroundColor: accent }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 flex h-6 w-6 items-center justify-center font-display text-xs text-white"
          style={{ backgroundColor: accent }}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
      </>
    );
  }
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 border transition-all duration-200 motion-reduce:transition-none group-hover:inset-1.5"
        style={{ borderColor: accent }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-2 top-2 flex h-5 w-5 items-center justify-center bg-white"
        style={{ color: accent }}
      >
        <Sparkle size={12} />
      </span>
    </>
  );
}

export function Gallery({ items }: { items: GalleryItem[] }) {
  const [active, setActive] = useState<number | null>(null);
  const touchX = useRef<number | null>(null);

  const close = useCallback(() => setActive(null), []);
  const prev = useCallback(
    () => setActive((i) => (i === null ? null : (i - 1 + items.length) % items.length)),
    [items.length]
  );
  const next = useCallback(
    () => setActive((i) => (i === null ? null : (i + 1) % items.length)),
    [items.length]
  );

  useEffect(() => {
    if (active === null) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active, close, prev, next]);

  const current = active !== null ? items[active] : null;

  return (
    <>
      {/*
        True masonry: each tile keeps the photo's real aspect ratio (no
        object-cover crop at all) — Next/Image renders at its intrinsic
        width/height and CSS columns lets columns run at different
        lengths, exactly like a Pinterest-style board. Featured shots get
        the bracket frame as emphasis; the rest alternate tab/outline.
      */}
      <div className="columns-2 gap-3 sm:columns-3 sm:gap-4 lg:columns-4">
        {items.map((item, i) => {
          const variant = item.featured ? "bracket" : i % 2 === 0 ? "outline" : "tab";
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(i)}
              className="group relative mb-3 block w-full break-inside-avoid overflow-hidden bg-ink/5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 sm:mb-4"
              style={{ "--tw-ring-color": item.accent } as React.CSSProperties}
              aria-label={`Ampliar foto: ${item.title}`}
            >
              <Image
                src={item.file}
                alt={item.caption}
                width={item.width}
                height={item.height}
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                loading="lazy"
                className="block h-auto w-full transition-transform duration-300 motion-reduce:transition-none group-hover:scale-[1.03]"
              />
              <Frame variant={variant} accent={item.accent} index={i} />
              <div
                className="absolute inset-x-0 bottom-0 translate-y-full border-t-2 bg-white px-3 py-2 transition-transform duration-200 motion-reduce:transition-none group-hover:translate-y-0 group-focus-visible:translate-y-0"
                style={{ borderColor: item.accent }}
              >
                <p className="font-display text-sm tracking-wide text-ink">{item.title}</p>
                <p className="mt-0.5 line-clamp-2 font-body text-[11px] leading-snug text-ink/60">
                  {item.caption}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-ink/90 p-4 sm:p-8"
          onClick={close}
          onTouchStart={(e) => {
            touchX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) (dx > 0 ? prev : next)();
            touchX.current = null;
          }}
        >
          <button
            type="button"
            aria-label="Fechar"
            onClick={close}
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center border-2 border-white/40 text-xl text-white transition-colors hover:border-white hover:text-white"
          >
            ✕
          </button>
          <button
            type="button"
            aria-label="Foto anterior"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border-2 border-white/40 text-2xl text-white transition-colors hover:border-white sm:left-6"
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Próxima foto"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border-2 border-white/40 text-2xl text-white transition-colors hover:border-white sm:right-6"
          >
            ›
          </button>

          <div
            className="relative flex max-h-full w-full max-w-4xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-[52vh] w-full sm:h-[65vh]">
              <Image
                src={current.file}
                alt={current.caption}
                fill
                sizes="90vw"
                className="object-contain"
                priority
              />
            </div>
            <div className="mt-5 max-w-xl text-center">
              <p className="font-display text-xl tracking-wide text-white">{current.title}</p>
              <p className="mt-1.5 font-body text-sm leading-relaxed text-white/70">{current.caption}</p>
              <p className="mt-3 font-body text-xs text-white/40">
                {active! + 1} / {items.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
