/**
 * Ícones da seção "Sobre" — desenhados na linguagem visual do Style Guide
 * LabGirlsTech 2026 (formas chapadas, estrelas de 4 pontas, Y2K), em um
 * azulejo quadrado com um brilho no canto.
 */
import type { ReactNode } from "react";

const CREAM = "#FDF4E0";

function Tile({
  bg,
  fg = CREAM,
  children,
}: {
  bg: string;
  fg?: string;
  children: ReactNode;
}) {
  return (
    <span
      className="relative inline-flex h-16 w-16 shrink-0 items-center justify-center"
      style={{ backgroundColor: bg }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 64" className="h-12 w-12" fill={fg} stroke={fg} strokeLinecap="round" strokeLinejoin="round">
        {children}
      </svg>
      {/* brilho de 4 pontas, do style guide */}
      <svg viewBox="0 0 20 20" className="absolute -top-2.5 -right-2.5 h-6 w-6" fill={fg === CREAM ? "#EDBF5C" : "#662482"}>
        <path d="M10 0 C11 6 14 9 20 10 C14 11 11 14 10 20 C9 14 6 11 0 10 C6 9 9 6 10 0Z" />
      </svg>
    </span>
  );
}

/** Localização — escola */
export function PinIcon({ bg = "#D9486C" }: { bg?: string }) {
  return (
    <Tile bg={bg}>
      <path stroke="none" d="M32 6C21.5 6 14 13.6 14 23c0 12.4 14.6 31.2 17 34.2a1.2 1.2 0 0 0 2 0C35.4 54.2 50 35.400 50 23 50 13.600 42.500 6 32 6Z" />
      <circle cx="32" cy="23" r="7" fill={bg} stroke="none" />
    </Tile>
  );
}

/** Grupo — bolsistas e voluntárias */
export function GroupIcon({ bg = "#662482" }: { bg?: string }) {
  return (
    <Tile bg={bg}>
      <circle cx="32" cy="20" r="8" stroke="none" />
      <path stroke="none" d="M18 52c0-9 6-15 14-15s14 6 14 15v3H18Z" />
      <circle cx="12" cy="27" r="5.500" stroke="none" opacity=".75" />
      <path stroke="none" opacity=".75" d="M2 50c0-7 4-12 10-12 2 0 4 .6 5 1.500-3 3-4.500 7-4.500 11.500V52H2Z" />
      <circle cx="52" cy="27" r="5.500" stroke="none" opacity=".75" />
      <path stroke="none" opacity=".75" d="M62 50c0-7-4-12-10-12-2 0-4 .6-5 1.500 3 3 4.500 7 4.500 11.500V52H62Z" />
    </Tile>
  );
}

/** Cursos técnicos — notebook com código */
export function LaptopIcon({ bg = "#2469FF" }: { bg?: string }) {
  return (
    <Tile bg={bg}>
      <rect x="11" y="10" width="42" height="30" rx="3" stroke="none" />
      <path d="M26 20l-6 5 6 5M38 20l6 5-6 5M34 17l-4 16" fill="none" stroke={bg} strokeWidth="3" />
      <path stroke="none" d="M4 44h56l-4 8a3 3 0 0 1-2.700 1.700H10.700A3 3 0 0 1 8 52Z" />
    </Tile>
  );
}

/** Anos do ensino médio — capelo */
export function CapIcon({ bg = "#A37BB3" }: { bg?: string }) {
  return (
    <Tile bg={bg}>
      <path stroke="none" d="M32 11 2 25l30 14 30-14Z" />
      <path stroke="none" d="M14 35v10c0 4 8 9 18 9s18-5 18-9V35l-18 8.500Z" />
      <path d="M58 27v16" fill="none" strokeWidth="3" />
      <circle cx="58" cy="46" r="3" stroke="none" />
    </Tile>
  );
}
