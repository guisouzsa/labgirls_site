# LabGirls Tech — site institucional

Site institucional do **LabGirls**, grupo de meninas na tecnologia: apresenta o projeto, as atividades, a equipe, os projetos e um formulário de contato.

Repositório: <https://github.com/guisouzsa/labgirls_site>

## Stack

- [Next.js](https://nextjs.org/) (App Router), React e TypeScript
- CSS global em `src/app/globals.css`
- Conteúdo centralizado em `src/data/content.ts`

## Páginas

| Rota | Conteúdo |
|---|---|
| `/` | Página inicial |
| `/sobre` | Sobre o grupo |
| `/atividades` | O que o grupo faz (redes sociais, feiras científicas, maratonas, cursos, eventos, produção acadêmica) |
| `/equipe` | Integrantes, com links de GitHub e Lattes |
| `/projetos` | Projetos e rede de parceiros |
| `/contato` | Formulário de contato |

## Como rodar

Requisitos: Node.js 20+ e npm.

```bash
npm install
npm run dev      # http://localhost:3000
```

| Comando | Ação |
|---|---|
| `npm run dev` | Desenvolvimento |
| `npm run build` | Build de produção |
| `npm run start` | Serve o build |
| `npm run lint` | ESLint |

## Estrutura

```
src/
  app/          rotas (atividades, contato, equipe, projetos, sobre) e layout
  components/   Navbar, Footer, Gallery, Timeline, TeamCard, ProjectCard, ContactForm...
    decorative/ ilustrações SVG (Star, Stamp, HeroDiagram, ...)
  data/         content.ts: textos, equipe e parceiros
public/         brand, gallery, logos e team (imagens)
scripts/        scripts auxiliares de verificação de layout
```

Mais detalhes em [docs/ARQUITETURA.md](docs/ARQUITETURA.md).

## Links relacionados

- Instagram do grupo: <https://www.instagram.com/labgirlstech/>
- Projeto Desenroladas: <https://projetodesenroladas.quixada.ufc.br>
- Programa Meninas Digitais (SBC): <https://meninas.sbc.org.br/projetos-parceiros/desenroladas>
- Programall Girls: <https://www.instagram.com/programallgirls>
- Votus: <https://votus-front.vercel.app>

## Observação sobre o conteúdo

O texto do site só afirma o que foi confirmado pelo grupo. Itens sem confirmação ficam marcados no próprio texto, sem datas, números ou prêmios inventados.
