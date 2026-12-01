import Image from "next/image";
import { SectionJoint } from "./decorative/SectionJoint";

const columns = [
  {
    title: "Navegação",
    links: [
      { href: "#sobre", label: "Sobre o Lab Girls" },
      { href: "#projetos", label: "Projetos" },
      { href: "#conquistas", label: "Conquistas" },
      { href: "#equipe", label: "Equipe" },
      { href: "#orientadores", label: "Orientadores" },
      { href: "#nossa-rede", label: "Nossa rede" },
      { href: "#galeria", label: "Galeria" },
      { href: "#faca-parte", label: "Faça parte" },
    ],
  },
  {
    title: "Projetos",
    links: [
      { href: "#arandu", label: "Arandu" },
      { href: "#alert-lily", label: "Projetos relacionados" },
    ],
  },
];

const partners = [
  { name: "Projeto Desenroladas", sub: "UFC Quixadá", href: "https://projetodesenroladas.quixada.ufc.br" },
  { name: "Programa LLGirls", sub: "UFC Russas", href: "https://www.instagram.com/programallgirls" },
  { name: "Meninas Digitais", sub: "SBC", href: "https://meninas.sbc.org.br/projetos-parceiros/desenroladas" },
  { name: "CNPq" },
  { name: "UFC" },
  { name: "IFCE" },
  { name: "UECE" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-ink/10 bg-white">
      <SectionJoint color="#7398E7" />
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.1fr_1fr_1fr_1.2fr]">
          <div>
            <Image
              src="/brand/logo-wordmark.png"
              alt="LabGirls Tech"
              width={1200}
              height={367}
              className="h-7 w-auto"
            />
            <p className="mt-5 max-w-xs font-body text-sm leading-relaxed text-ink/60">
              Projeto associado à EEEP Jeová Costa Lima, em Russas (CE),
              promovendo a presença feminina na tecnologia e nas ciências.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="font-display text-xl tracking-wide text-velvet-orchid">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="font-body text-sm text-ink/65 transition-colors hover:text-velvet-orchid"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="font-display text-xl tracking-wide text-velvet-orchid">
              Rede e parceiros
            </h3>
            <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2.5">
              {partners.map((p) => (
                <li key={p.name} className="font-body text-sm text-ink/65">
                  {p.href ? (
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-velvet-orchid"
                    >
                      {p.name}
                    </a>
                  ) : (
                    p.name
                  )}
                </li>
              ))}
            </ul>
            <p className="mt-3 font-body text-xs leading-relaxed text-ink/40">
              Logos institucionais serão incluídas quando houver arquivos
              oficiais disponíveis e autorização de uso.
            </p>
            <p className="mt-2 font-body text-xs leading-relaxed text-ink/40">
              Fonte sobre o edital de bolsas: notícia da UFC em ufc2012.ufc.br.
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-ink/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-body text-xs text-ink/45">Lab Girls</p>
          <a
            href="https://www.instagram.com/labgirlstech/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-sm font-semibold text-velvet-orchid hover:text-velvet-orchid-press"
          >
            @labgirlstech ↗
          </a>
        </div>
      </div>
    </footer>
  );
}
