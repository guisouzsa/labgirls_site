import { Button } from "@/components/Button";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectCard } from "@/components/ProjectCard";
import { TeamCard } from "@/components/TeamCard";
import { NetworkCard } from "@/components/NetworkCard";
import { Achievements } from "@/components/Achievements";
import { Gallery } from "@/components/Gallery";
import { Reveal } from "@/components/Reveal";
import { Timeline } from "@/components/Timeline";
import { HeroPanel } from "@/components/decorative/HeroPanel";
import { SectionJoint } from "@/components/decorative/SectionJoint";
import { HalftoneBurst } from "@/components/decorative/HalftoneBurst";
import { Star, Sparkle } from "@/components/decorative/Star";
import {
  SocialMark,
  FairMark,
  ResearchMark,
  MarathonMark,
  CourseMark,
  EventMark,
  ArticleMark,
} from "@/components/decorative/ActivityMarks";
import {
  facts,
  whatWeDo,
  network,
  projects,
  achievements,
  timeline,
  team,
  advisors,
  heroNodes,
  gallery,
} from "@/data/content";

const activityIcons = [SocialMark, FairMark, ResearchMark, MarathonMark, CourseMark, EventMark, ArticleMark];
const spanClass: Record<number, string> = {
  2: "sm:col-span-2",
  3: "sm:col-span-3",
  4: "sm:col-span-4",
};

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-white">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          {/* top-left cluster */}
          <Sparkle size={16} className="absolute left-16 top-16 text-velvet-orchid/30" />
          <Star
            outline
            size={38}
            className="absolute left-36 top-32 hidden rotate-12 text-cornflower-blue/25 lg:block"
          />

          {/* top-right cluster — kept clear of the fixed navbar's solid button */}
          <HalftoneBurst color="#D9486C" size={170} corner="top-right" className="absolute right-0 top-10 opacity-40" />
          <Star
            outline
            size={34}
            className="absolute right-48 top-24 hidden rotate-[-10deg] text-velvet-orchid/25 lg:block"
          />
          <Sparkle size={14} className="absolute right-16 top-40 hidden text-amethyst-smoke/30 lg:block" />

          {/* bottom-left cluster, anchored on the big outline star */}
          <Star
            outline
            size={280}
            className="absolute -bottom-16 -left-20 rotate-12 text-amethyst-smoke/10"
          />
          <Sparkle size={20} className="absolute bottom-10 left-44 hidden text-digital-blue/30 lg:block" />
          <Sparkle size={18} className="absolute bottom-28 left-72 hidden text-magenta-bloom/30 lg:block" />

          {/* bottom-right cluster */}
          <Star
            outline
            size={60}
            className="absolute bottom-16 right-20 hidden rotate-6 text-velvet-orchid/20 lg:block"
          />
          <Star
            outline
            size={50}
            className="absolute bottom-32 right-44 hidden -rotate-6 text-blush-rose/25 lg:block"
          />
          <Sparkle size={14} className="absolute bottom-8 right-56 hidden text-cornflower-blue/30 lg:block" />
        </div>
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pt-32 pb-20 sm:px-8 sm:pb-28 lg:grid-cols-[1fr_auto]">
          <div>
            <Reveal>
              <p className="font-display text-7xl leading-[0.9] tracking-wide sm:text-8xl">
                <span className="text-velvet-orchid">LAB </span>
                <span className="text-amethyst-smoke">GIRLS</span>
              </p>
            </Reveal>
            <Reveal delay={100}>
              <p className="mt-3 font-body text-xl italic text-velvet-orchid">
                Meninas na tecnologia, da escola técnica à universidade.
              </p>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 max-w-lg font-body text-lg leading-relaxed text-ink/70">
                Um projeto da EEEP Jeová Costa Lima, em Russas, que incentiva a
                entrada e a permanência de estudantes mulheres na área de TI,
                do ensino médio técnico até o ensino superior.
              </p>
            </Reveal>
            <Reveal delay={220}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Button href="#sobre" variant="primary">
                  Conheça o projeto
                </Button>
                <Button href="#conquistas" variant="secondary">
                  Nossas conquistas
                </Button>
                <Button href="https://www.instagram.com/labgirlstech/" variant="ghost">
                  Siga no Instagram ↗
                </Button>
              </div>
            </Reveal>
          </div>

          <Reveal delay={200} className="hidden lg:block">
            <HeroPanel nodes={heroNodes} />
          </Reveal>
        </div>
      </section>

      {/* FACTS STRIP */}
      <section className="border-y border-ink/8 bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:px-8 sm:grid-cols-3">
          {facts.map((f, i) => (
            <Reveal key={f.value + f.label} delay={i * 80}>
              <p
                className="font-body text-xs font-semibold tracking-[0.2em] uppercase"
                style={{ color: f.accent }}
              >
                {f.label}
              </p>
              <p className="font-display mt-2 text-3xl tracking-wide text-ink">
                {f.value}
              </p>
              <p className="mt-1 font-body text-sm text-ink/60">{f.detail}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 01 — SOBRE (inclui "Por que isso importa" como bloco de destaque) */}
      <SectionJoint color="#D9486C" />
      <section id="sobre" className="bg-offwhite py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              number="01"
              accent="#D9486C"
              eyebrow="Sobre"
              title="O LAB GIRLS"
              description="Uma iniciativa que busca incentivar a entrada e a permanência de meninas no ensino técnico em Tecnologia da Informação e apoiar que elas sigam nessa trilha até a graduação."
            />
          </Reveal>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-start">
            <div>
              <Reveal delay={100}>
                <p className="font-body text-xl leading-relaxed text-ink/80">
                  Somos estudantes da EEEP Jeová Costa Lima, em Russas (CE).
                  Hoje o grupo tem{" "}
                  <span className="font-display text-2xl text-velvet-orchid">12</span>{" "}
                  bolsistas e{" "}
                  <span className="font-display text-2xl text-digital-blue">4</span>{" "}
                  voluntárias, dos cursos técnicos de{" "}
                  <strong className="font-semibold text-ink">
                    Desenvolvimento de Sistemas
                  </strong>{" "}
                  e <strong className="font-semibold text-ink">Informática</strong>,
                  com alunas dos três anos do ensino médio.
                </p>
              </Reveal>

              <Reveal delay={160}>
                <p className="mt-6 max-w-xl border-l-2 border-velvet-orchid pl-5 font-body text-lg leading-relaxed text-ink/70 italic">
                  Aqui, as meninas não só aprendem tecnologia: elas pesquisam,
                  criam projetos, competem, apresentam trabalhos e ocupam
                  espaços onde nem sempre se sentiram convidadas.
                </p>
              </Reveal>

              <Reveal delay={200}>
                <div className="mt-8 flex flex-wrap gap-3">
                  {["1º ano", "2º ano", "3º ano"].map((ano) => (
                    <span
                      key={ano}
                      className="border border-amethyst-smoke px-4 py-2 font-body text-sm font-semibold text-velvet-orchid"
                    >
                      {ano} do ensino médio
                    </span>
                  ))}
                </div>
              </Reveal>
            </div>

            <Reveal delay={140}>
              <div className="relative overflow-hidden border-l-2 border-velvet-orchid bg-white p-7">
                <HalftoneBurst color="#662482" size={120} className="pointer-events-none absolute right-0 top-0 opacity-60" />
                <p className="font-body text-xs font-semibold tracking-[0.2em] text-velvet-orchid uppercase">
                  Por que isso importa
                </p>

                <div className="relative mt-4 flex items-center gap-4">
                  <div>
                    <p className="font-display text-4xl tracking-wide text-velvet-orchid">44,7%</p>
                    <p className="font-body text-[11px] leading-tight text-ink/50">
                      das alunas no técnico em TI (2016–2022)
                    </p>
                  </div>
                  <span className="font-display text-2xl text-ink/25">→</span>
                  <div>
                    <p className="font-display text-4xl tracking-wide text-digital-blue">17,4%</p>
                    <p className="font-body text-[11px] leading-tight text-ink/50">
                      na graduação da área
                    </p>
                  </div>
                </div>

                <p className="relative mt-4 font-body text-sm leading-relaxed text-ink/70">
                  Um mapeamento no Ceará mostrou essa queda, que acontece
                  justamente na passagem da escola técnica para a
                  universidade. Entre os fatores, está a falta de senso de
                  pertencimento: estereótipos de gênero e pouco estímulo desde
                  cedo fazem muitas meninas não se enxergarem em um ambiente
                  majoritariamente masculino.
                </p>
                <p className="relative mt-4 font-body text-sm leading-relaxed text-ink/70">
                  O Lab Girls atua justamente nesse ponto: criar referências,
                  comunidade e oportunidades reais para que as meninas se
                  vejam como cientistas, programadoras e criadoras de
                  tecnologia.
                </p>
                <p className="relative mt-4 font-body text-xs text-ink/40">
                  Fonte: Mesquita et al. (2025), Anais do Women in Information
                  Technology (WIT/SBC).
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 02 — O QUE FAZEMOS */}
      <SectionJoint color="#2469FF" />
      <section id="o-que-fazemos" className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              number="02"
              accent="#2469FF"
              eyebrow="O que fazemos"
              title="SETE FRENTES, UM SÓ GRUPO"
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-6">
            {whatWeDo.map((item, i) => {
              const Icon = activityIcons[i];
              return (
                <Reveal
                  key={item.title}
                  delay={i * 70}
                  className={spanClass[item.span] ?? ""}
                >
                  <div
                    className={`h-full border bg-white p-7 transition-shadow hover:shadow-[0_8px_0_0_var(--accent)] ${
                      i === 0 ? "sm:flex sm:items-center sm:gap-6" : ""
                    }`}
                    style={{ borderColor: item.accent, "--accent": item.accent } as React.CSSProperties}
                  >
                    <div className="flex items-center gap-3">
                      <Icon size={32} style={{ color: item.accent } as React.CSSProperties} />
                      <span
                        className="font-display text-sm"
                        style={{ color: item.accent }}
                      >
                        {item.number}
                      </span>
                    </div>
                    <div className={i === 0 ? "mt-4 sm:mt-0" : "mt-4"}>
                      <h3 className="font-display text-xl tracking-wide text-ink sm:text-2xl">
                        {item.title}
                      </h3>
                      <p className="mt-2 font-body text-sm leading-relaxed text-ink/65">
                        {item.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 03 — PROJETOS */}
      <SectionJoint color="#DC6A7F" />
      <section id="projetos" className="bg-offwhite py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              number="03"
              accent="#DC6A7F"
              eyebrow="Projetos"
              title="O QUE A GENTE CONSTRÓI"
              description="O Arandu é o único projeto desenvolvido inteiramente pela equipe do Lab Girls. Alert Lily, Votus, Tribuna Feminina e Silêncio Inteligente são projetos relacionados, formados pela equipe e por algumas integrantes — a autoria não é integralmente do Lab Girls."
            />
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {projects.map((p, i) => (
              <Reveal
                key={p.name}
                delay={i * 90}
                className={p.theme === "labgirls" ? "sm:col-span-2" : ""}
              >
                <ProjectCard {...p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 04 — CONQUISTAS */}
      <SectionJoint color="#7398E7" />
      <section id="conquistas" className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              number="04"
              accent="#7398E7"
              eyebrow="Conquistas"
              title="RESULTADOS E CONQUISTAS"
            />
          </Reveal>
          <div className="mt-10">
            <Achievements items={achievements} />
          </div>
        </div>
      </section>

      {/* 05 — TRAJETÓRIA */}
      <SectionJoint color="#2469FF" />
      <section id="trajetoria" className="bg-offwhite py-20 sm:py-28">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              number="05"
              accent="#2469FF"
              eyebrow="Trajetória"
              title="O CAMINHO ATÉ AQUI"
              description="Marcos confirmados do Lab Girls e dos projetos relacionados à equipe. Datas exatas ainda não confirmadas aparecem sinalizadas."
            />
          </Reveal>
          <Timeline items={timeline} />
        </div>
      </section>

      {/* 06 — EQUIPE */}
      <SectionJoint color="#A37BB3" />
      <section id="equipe" className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              number="06"
              accent="#A37BB3"
              eyebrow="Equipe"
              title="QUEM FAZ O LAB GIRLS"
              description="O Lab Girls é feito por uma equipe de alunas, hoje associada à EEEP Jeová Costa Lima."
            />
          </Reveal>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member, i) => (
              <Reveal key={member.name} delay={i * 60}>
                <TeamCard index={i} name={member.name} photo={member.photo} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 07 — ORIENTADORES */}
      <SectionJoint color="#2469FF" />
      <section id="orientadores" className="bg-offwhite py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              number="07"
              accent="#2469FF"
              eyebrow="Orientadores"
              title="QUEM ORIENTA O LAB GIRLS"
            />
          </Reveal>
          <div className="mt-12 grid max-w-xs gap-8 sm:max-w-none sm:grid-cols-2 lg:grid-cols-4">
            {advisors.map((advisor, i) => (
              <Reveal key={advisor.name} delay={i * 60}>
                <TeamCard index={i} name={advisor.name} photo={advisor.photo} role={advisor.role} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 08 — NOSSA REDE */}
      <SectionJoint color="#A37BB3" />
      <section id="nossa-rede" className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              number="08"
              accent="#A37BB3"
              eyebrow="Nossa rede"
              title="DA ESCOLA À UNIVERSIDADE"
              description="O Lab Girls faz parte de uma rede que conecta escola e universidade."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {network.map((n, i) => (
              <Reveal key={n.id} delay={i * 90}>
                <NetworkCard
                  name={n.name}
                  org={n.org}
                  description={n.description}
                  accent={n.accent}
                  link={"link" in n ? n.link : undefined}
                  note={"note" in n ? n.note : undefined}
                />
              </Reveal>
            ))}
          </div>
          <Reveal delay={200}>
            <p className="mt-10 max-w-2xl font-body text-sm leading-relaxed text-ink/55">
              Assim, formamos uma comunidade que apresenta o ambiente
              universitário às meninas desde cedo.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 09 — GALERIA */}
      <SectionJoint color="#D9486C" large />
      <section id="galeria" className="bg-offwhite py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              number="09"
              accent="#D9486C"
              eyebrow="Galeria LabGirls"
              title="UMA TRAJETÓRIA EM IMAGENS"
              description="Uma trajetória construída entre ideias, pesquisas, encontros e conquistas."
            />
          </Reveal>
          <div className="mt-12">
            <Gallery items={gallery} />
          </div>
        </div>
      </section>

      {/* 10 — QUER FAZER PARTE */}
      <SectionJoint color="#D9486C" />
      <section id="faca-parte" className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <Reveal>
            <SectionHeading
              number="10"
              accent="#D9486C"
              eyebrow="Quer fazer parte?"
              title="VEM COM A GENTE"
              align="center"
              description="Se você é aluna da escola e tem interesse em tecnologia e ciência, fale com a gente. As seleções de bolsistas são divulgadas pelo Projeto Desenroladas e pelas escolas parceiras."
            />
          </Reveal>
          <Reveal delay={120}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Button href="https://www.instagram.com/labgirlstech/" variant="primary">
                Instagram do Lab Girls
              </Button>
            </div>
            <p className="mx-auto mt-8 max-w-md font-body text-xs leading-relaxed text-ink/45">
              Seleções de bolsistas: contato via Projeto Desenroladas —{" "}
              <a
                href="mailto:projetodesenroladas@gmail.com"
                className="font-semibold text-velvet-orchid underline-offset-2 hover:underline"
              >
                projetodesenroladas@gmail.com
              </a>{" "}
              (e-mail do Desenroladas, não do Lab Girls).
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
