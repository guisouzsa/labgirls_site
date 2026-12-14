# Arquitetura

## Visão geral

Aplicação Next.js (App Router) com páginas majoritariamente estáticas. Não há banco de dados: o conteúdo editorial fica em `src/data/content.ts`.

## Camadas

- **Rotas** (`src/app/*/page.tsx`): cada pasta é uma página (`sobre`, `atividades`, `equipe`, `projetos`, `contato`); `layout.tsx` define a estrutura comum.
- **Componentes** (`src/components`): blocos reutilizáveis (Navbar, Footer, Button, Badge, Reveal, SectionHeading) e blocos de conteúdo (TeamCard, ProjectCard, NetworkCard, Timeline, Gallery, Achievements, ContactForm).
- **Decorativos** (`src/components/decorative`): ilustrações em SVG do estilo visual do grupo.
- **Dados** (`src/data/content.ts`): atividades, equipe, rede de parceiros e demais textos.

## Como editar o conteúdo

1. Abra `src/data/content.ts`.
2. Altere ou adicione itens nas listas (por exemplo `whatWeDo`, `network`).
3. Imagens novas vão em `public/` (`team`, `gallery`, `logos`, `brand`).

## Regra editorial

Não inventar datas, estatísticas, prêmios, pessoas ou imagens. O que não estiver confirmado deve ser sinalizado no texto.

## Qualidade

`npm run lint` roda o ESLint. A pasta `scripts/` traz scripts auxiliares para conferir o layout no navegador (overflow, navegação, rodapé).

## Deploy

`npm run build` gera o build de produção. A hospedagem recomendada para Next.js é a Vercel.
