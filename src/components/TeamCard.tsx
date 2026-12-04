import Image from "next/image";
import { Stamp } from "./decorative/Stamp";
import { Sparkle } from "./decorative/Star";

const accents = ["#D9486C", "#2469FF", "#DC6A7F", "#A37BB3"];

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

/** Lattes não tem um ícone oficial em fonte aberta: usamos um currículo com pauta. */
function LattesIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d="M6 2h8l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z" />
      <path d="M13 2.500V8h5.500" fill="none" stroke="#fff" strokeWidth="1.400" opacity=".7" />
      <path d="M8 12h8M8 15.500h8M8 19h5" stroke="#fff" strokeWidth="1.600" strokeLinecap="round" fill="none" />
    </svg>
  );
}

function LinkChip({
  href,
  label,
  accent,
  children,
}: {
  href: string;
  label: string;
  accent: string;
  children: React.ReactNode;
}) {
  const fill = (e: React.SyntheticEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.backgroundColor = accent;
    e.currentTarget.style.color = "#fff";
  };
  const clear = (e: React.SyntheticEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.backgroundColor = "transparent";
    e.currentTarget.style.color = accent;
  };
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 border px-2.5 py-1 font-body text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
      style={{ borderColor: accent, color: accent }}
      onMouseEnter={fill}
      onFocus={fill}
      onMouseLeave={clear}
      onBlur={clear}
    >
      {children}
      {label}
    </a>
  );
}

export function TeamCard({
  index = 0,
  name,
  photo,
  role,
  github,
  lattes,
}: {
  index?: number;
  name: string;
  photo: string;
  role?: string;
  github?: string;
  lattes?: string;
}) {
  const accent = accents[index % accents.length];

  return (
    <div className="group block w-full text-left">
      <div>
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
          style={{ backgroundColor: accent, opacity: 0.25 }}
          aria-hidden="true"
        />

        <div className="pt-3">
          <p className="font-display text-xl tracking-wide text-ink">{name}</p>
          {role && (
            <p
              className="mt-0.5 font-body text-xs font-semibold tracking-wide uppercase"
              style={{ color: accent }}
            >
              {role}
            </p>
          )}
        </div>
      </div>

      {(github || lattes) && (
        <div className="mt-3 flex flex-wrap gap-2">
          {github && (
            <LinkChip href={github} label="GitHub" accent={accent}>
              <GithubIcon />
            </LinkChip>
          )}
          {lattes && (
            <LinkChip href={lattes} label="Lattes" accent={accent}>
              <LattesIcon />
            </LinkChip>
          )}
        </div>
      )}
    </div>
  );
}
