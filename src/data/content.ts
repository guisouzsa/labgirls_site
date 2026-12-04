// Real institutional content for the LabGirls / Lab Girls site.
// Anything not confirmed is marked explicitly in the text itself —
// never invent dates, statistics, awards, people, or images.

export const whatWeDo = [
  {
    number: "01",
    title: "Redes sociais do projeto",
    text: "Produzimos conteúdo, divulgamos ciência e mostramos a rotina do grupo.",
    accent: "#D9486C",
    span: 4,
  },
  {
    number: "02",
    title: "Feiras científicas",
    text: "Participamos de feiras de ciência, com destaque para o Ceará Científico.",
    accent: "#2469FF",
    span: 2,
  },
  {
    number: "03",
    title: "Pesquisa e desenvolvimento de projetos",
    text: "Escrevemos, planejamos e criamos soluções tecnológicas para problemas reais.",
    accent: "#662482",
    span: 2,
  },
  {
    number: "04",
    title: "Maratonas de programação",
    text: "Treinamos lógica e trabalho em equipe em competições.",
    accent: "#7398E7",
    span: 2,
  },
  {
    number: "05",
    title: "Cursos formativos",
    text: "Aprendemos novas tecnologias e habilidades complementares.",
    accent: "#DC6A7F",
    span: 2,
  },
  {
    number: "06",
    title: "Organização de eventos",
    text: "Planejamos e realizamos ações na própria escola, como o Dia da TI.",
    accent: "#A37BB3",
    span: 3,
  },
  {
    number: "07",
    title: "Produção científica e acadêmica",
    text: "Escrevemos artigos e relatos sobre as próprias experiências e participamos de eventos como o SESCOMP.",
    accent: "#D9486C",
    span: 3,
  },
];

export const network = [
  {
    id: "desenroladas",
    name: "Projeto Desenroladas",
    org: "UFC Quixadá",
    description:
      "Iniciativa que analisa e enfrenta os desafios da entrada e permanência de meninas e mulheres em TI no Sertão Central, no Sertão dos Inhamuns e no Vale do Jaguaribe. Coordenação da profa. Viviane de Menezes, com escolas parceiras em Quixadá, Russas e Crateús, e participação da UFC Russas, UFC Crateús, IFCE Quixadá e UECE.",
    link: { label: "projetodesenroladas.quixada.ufc.br", url: "https://projetodesenroladas.quixada.ufc.br" },
    accent: "#662482",
  },
  {
    id: "llgirls",
    name: "Programa LLGirls",
    org: "UFC Russas",
    description:
      "Acompanha de perto o grupo de Russas, com monitoria e apoio mais próximo, por ser do campus da UFC na cidade.",
    link: { label: "@programallgirls", url: "https://www.instagram.com/programallgirls" },
    accent: "#2469FF",
  },
  {
    id: "cnpq",
    name: "Bolsas de Iniciação Científica Júnior",
    org: "CNPq",
    description:
      "Financiadas pelo CNPq pelo projeto \"Panorama da Entrada e Permanência das Mulheres na Área de Tecnologia da Informação no Estado do Ceará\". Segundo o edital de 2025: 35 bolsas (12 em Quixadá, 12 em Russas e 11 em Crateús), de R$ 300 mensais, com duração de até 30 meses.",
    accent: "#D9486C",
    note: "Dados do edital de 2025 — não representam condições atuais garantidas.",
  },
];

export type ProjectResult = { value: string; label: string };

export const projects: {
  id: string;
  name: string;
  tagline: string;
  description: string;
  theme: "labgirls" | "alertlily" | "votus" | "tribuna" | "silencio";
  results?: ProjectResult[];
  meta?: string;
  link?: { label: string; url: string };
}[] = [
  {
    id: "arandu",
    name: "Arandu",
    tagline: "Denúncias ambientais no semiárido cearense",
    description:
      "Sistema multiplataforma de denúncias ambientais para o semiárido cearense: um aplicativo em que a população registra queimadas e descarte irregular de lixo com geolocalização, e uma plataforma web com dashboards para as Secretarias do Meio Ambiente e o Corpo de Bombeiros.",
    theme: "labgirls",
    results: [
      { value: "86%", label: "dos estudantes consideraram a ferramenta necessária (pesquisa)" },
      { value: "80,45", label: "na escala SUS (teste com 33 estudantes) — classificado como excelente" },
    ],
    meta: "Desenvolvido inteiramente pela equipe Lab Girls. Vencedor da categoria de Robótica na etapa regional do Ceará Científico 2025, classificado para a etapa estadual.",
  },
  {
    id: "alert-lily",
    name: "Alert Lily",
    tagline: "App contra violência · 1º lugar Ceará Científico 2024",
    description:
      "Aplicativo de segurança, criado originalmente como projeto independente. Duas de suas integrantes entraram para o Lab Girls — desde então, o Alert Lily passou a ser também um dos projetos relacionados ao grupo. Conquistou o 1º lugar na etapa regional do Ceará Científico 2024.",
    theme: "alertlily",
    meta: "Projeto relacionado — autoria não é integralmente do Lab Girls. As duas integrantes também do Lab Girls foram a Brasília apresentar o projeto na 5ª Semana Nacional da Educação Profissional e Tecnológica, em 2025.",
  },
  {
    id: "votus",
    name: "Votus",
    tagline: "Voto consciente dos jovens cearenses",
    description:
      "Plataforma web que reúne, em linguagem simples e em um só lugar, informações verificadas sobre candidatos, propostas e cargos, para incentivar o voto consciente dos jovens nas eleições de 2026 no Ceará.",
    theme: "votus",
    results: [
      { value: "78,48%", label: "sentem dificuldade (total ou parcial) para se informar sobre política (223 estudantes)" },
      { value: "94,17%", label: "demonstraram abertura a uma plataforma como essa" },
      { value: "~540", label: "alunos alcançados com mural, palestra e simulação de votação" },
    ],
    meta: "Projeto relacionado — autoria não é integralmente do Lab Girls. Vencedor da categoria de Robótica na etapa regional do Ceará Científico 2026.",
    link: { label: "Visitar votus-front.vercel.app", url: "https://votus-front.vercel.app" },
  },
  {
    id: "tribuna-feminina",
    name: "Tribuna Feminina",
    tagline: "Mulheres na política cearense desde 1932",
    description:
      "Pesquisa em ciências humanas, feita por um grupo só de meninas, sobre a participação das mulheres na política cearense desde a conquista do voto, em 1932. Utiliza análise documental, biografias de pioneiras e história oral. O conhecimento é compartilhado em podcast, redes sociais e rodas de conversa.",
    theme: "tribuna",
    results: [
      { value: "80%", label: "das entrevistadas já ouviram que \"política não é assunto de mulher\"" },
      { value: "90%", label: "defendem mais mulheres no poder" },
    ],
    meta: "Projeto relacionado — autoria não é integralmente do LabGirls.",
  },
  {
    id: "silencio-inteligente",
    name: "Silêncio Inteligente",
    tagline: "Arduino para salas de aula mais acessíveis",
    description:
      "Sistema com Arduino e sensor de ruído que monitora o volume das salas de aula e sinaliza com LEDs coloridos (verde, amarelo, vermelho e roxo). Criado para a categoria PCD do Ceará Científico, para apoiar estudantes com hipersensibilidade auditiva.",
    theme: "silencio",
    meta: "Projeto relacionado — autoria não é integralmente do Lab Girls.",
  },
];

export const achievements = [
  {
    project: "Alert Lily",
    result:
      "Vencedor da etapa regional do Ceará Científico 2024 — as duas integrantes também do Lab Girls foram a Brasília apresentar o projeto na 5ª Semana Nacional da Educação Profissional e Tecnológica, em 2025.",
    confirmed: true,
    accent: "#D9486C",
  },
  {
    project: "Arandu",
    result:
      "Vencedor da categoria de Robótica na etapa regional do Ceará Científico 2025 e classificado para a etapa estadual.",
    confirmed: true,
    accent: "#662482",
  },
  {
    project: "Votus",
    result: "Vencedor da categoria de Robótica na etapa regional do Ceará Científico 2026.",
    confirmed: true,
    accent: "#2469FF",
  },
  {
    project: "Tribuna Feminina",
    result: "2º lugar na etapa regional do Ceará Científico 2026.",
    confirmed: true,
    accent: "#A37BB3",
  },
  {
    project: "Maratona Feminina de Programação (MFP) 2026",
    result: "Pódio da categoria treineiro inteiramente composto por meninas do projeto.",
    confirmed: true,
    accent: "#2469FF",
  },
];

export const timeline = [
  {
    year: "2025",
    title: "Criação do Lab Girls",
    text: "Uma equipe de alunas cria o Lab Girls dentro do Ceará Científico, hoje associado à EEEP Jeová Costa Lima.",
    accent: "#A37BB3",
    logo: "/brand/logo-badge.png",
  },
  {
    year: "Ceará Científico 2024",
    title: "Alert Lily vence a etapa regional",
    text: "O Alert Lily nasceu como projeto independente; duas de suas integrantes entraram para o Lab Girls, e o projeto passou a fazer parte também do grupo. Vence a etapa regional do Ceará Científico 2024.",
    accent: "#D9486C",
    logo: "/logos/alert-lily.png",
  },
  {
    year: "2025",
    title: "Alert Lily é apresentado em Brasília",
    text: "As duas integrantes também do Lab Girls vão a Brasília apresentar o Alert Lily na 5ª Semana Nacional da Educação Profissional e Tecnológica.",
    accent: "#DC6A7F",
    logo: "/logos/alert-lily.png",
  },
  {
    year: "Ceará Científico 2025",
    title: "Arandu vence a etapa regional",
    text: "O Arandu vence a categoria de Robótica na etapa regional do Ceará Científico e é classificado para a etapa estadual.",
    accent: "#662482",
  },
  {
    year: "2026",
    title: "Dia da TI reúne as turmas de TI",
    text: "Doze meninas do projeto organizam, da concepção à execução e sem financiamento externo, um dia inteiro de atividades para integrar as turmas de TI da escola: palestras com uma professora e universitárias da UFC, minicursos de audiovisual, programação e design, e um quiz e karaokê para encerrar. A experiência foi descrita pelas estudantes no relato \"Dia da TI: proposta de um modelo replicável de evento para integração de turmas e protagonismo feminino em cursos técnicos\".",
    accent: "#A37BB3",
    logo: "/logos/dia-da-ti.png",
  },
  {
    year: "2026",
    title: "Pódio na Maratona Feminina de Programação",
    text: "Na categoria treineiro da Maratona Feminina de Programação (MFP), o pódio é composto inteiramente por meninas do projeto.",
    accent: "#2469FF",
    logo: "/logos/mfp.png",
  },
  {
    year: "Ceará Científico 2026",
    title: "Votus vence a etapa regional",
    text: "A plataforma Votus vence a categoria de Robótica na etapa regional do Ceará Científico.",
    accent: "#2469FF",
    logo: "/logos/votus-mascote.png",
  },
  {
    year: "Ceará Científico 2026",
    title: "Tribuna Feminina conquista o 2º lugar",
    text: "A pesquisa Tribuna Feminina conquista o 2º lugar na etapa regional do Ceará Científico.",
    accent: "#DC6A7F",
    logo: "/logos/tribuna-feminina.png",
  },
];

export const team = [
  { name: "Ana Luiza Leite Cavalcante", photo: "/team/ana-luiza-leite-cavalcante.jpg" },
  { name: "Ana Sophia Santiago Araújo", photo: "/team/ana-sophia-santiago-araujo.jpg" },
  { name: "Camila Vitória Lima da Silva", photo: "/team/camila-vitoria-lima-da-silva.jpg" },
  { name: "Clarice Rodrigues de Oliveira", photo: "/team/clarice-rodrigues-de-oliveira.jpg" },
  { name: "Eduarda Santana dos Santos", photo: "/team/eduarda-santana-dos-santos.jpg" },
  {
    name: "Eva Lohane Costa Cordeiro",
    photo: "/team/eva-lohane-costa-cordeiro.jpg",
    github: "https://github.com/evalohane",
    lattes: "https://lattes.cnpq.br/1752012209067824",
  },
  {
    name: "Iana Nogueira de Lima",
    photo: "/team/iana-nogueira-de-lima.jpg",
    github: "https://github.com/IanaNogueira",
    lattes: "https://lattes.cnpq.br/2051900205293406",
  },
  { name: "Isadora Lima Silva", photo: "/team/isadora-lima-silva.jpg" },
  { name: "Larissa Félix de Lima", photo: "/team/larissa-felix-de-lima.jpg" },
  { name: "Maria Eduarda Andrade Araújo", photo: "/team/maria-eduarda-andrade-araujo.jpeg" },
  { name: "Maria Eduarda Cavalcante Eduardo", photo: "/team/maria-eduarda-cavalcante-eduardo.jpg" },
  { name: "Marianne Moreira Lima", photo: "/team/marianne-moreira-lima.jpg" },
  {
    name: "Maryana de Freitas Leite",
    photo: "/team/maryana-de-freitas-leite.jpg",
    lattes: "https://lattes.cnpq.br/3505542315379835",
  },
  { name: "Pietra Araújo Silva", photo: "/team/pietra-araujo-silva.jpg" },
  { name: "Luna Costa Freitas", photo: "/team/luna-costa-freitas.jpg" },
];

export const advisors = [
  {
    name: "Israely Lima de Oliveira",
    photo: "/team/israely-lima-de-oliveira.jpg",
    role: "Orientadora",
  },
  {
    name: "Carlos Renan Moreira",
    photo: "/team/carlos-renan-moreira.jpg",
    role: "Orientador",
  },
];

export type GalleryItem = {
  id: string;
  file: string;
  title: string;
  caption: string;
  accent: string;
  /** Real pixel dimensions of the source photo — the tile renders at this aspect ratio, uncropped. */
  width: number;
  height: number;
  /** The four shots called out for extra emphasis — thicker bracket frame, not a different crop. */
  featured?: boolean;
};

export const gallery: GalleryItem[] = [
  {
    id: "primeiro-dia-da-ti",
    file: "/gallery/primeiro-dia-da-ti.jpg",
    title: "Primeiro Dia da TI",
    caption:
      "Primeiro Dia da TI — um evento organizado pelas LabGirls para aproximar a comunidade escolar da tecnologia.",
    accent: "#A37BB3",
    width: 1200,
    height: 1600,
    featured: true,
  },
  {
    id: "votus-ceara-cientifico",
    file: "/gallery/votus-ceara-cientifico.jpg",
    title: "Votus no Ceará Científico",
    caption: "Votus no Ceará Científico — etapa regional.",
    accent: "#2469FF",
    width: 1200,
    height: 1600,
  },
  {
    id: "oficina-escrita-cientifica",
    file: "/gallery/oficina-escrita-cientifica.jpg",
    title: "Oficina de escrita científica",
    caption: "Oficina de escrita científica — incentivando a pesquisa e a produção de conhecimento.",
    accent: "#DC6A7F",
    width: 1600,
    height: 900,
  },
  {
    id: "sescomp",
    file: "/gallery/sescomp.jpg",
    title: "SESCOMP",
    caption: "SESCOMP — compartilhando conhecimentos e experiências na área de tecnologia.",
    accent: "#7398E7",
    width: 1200,
    height: 1600,
  },
  {
    id: "maratona-programacao-podio",
    file: "/gallery/maratona-programacao-podio.jpg",
    title: "Maratona de programação",
    caption: "Maratona de programação — raciocínio lógico, colaboração e desafios.",
    accent: "#D9486C",
    width: 1200,
    height: 1600,
  },
  {
    id: "reuniao-labgirls",
    file: "/gallery/reuniao-labgirls.jpg",
    title: "Por trás dos projetos",
    caption: "Por trás dos projetos — planejamento, colaboração e trabalho em equipe.",
    accent: "#662482",
    width: 1600,
    height: 1200,
  },
  {
    id: "votus-acao-educativa",
    file: "/gallery/votus-acao-educativa.jpg",
    title: "Votus na escola",
    caption: "Votus na escola — informação e educação política para incentivar o voto consciente.",
    accent: "#2469FF",
    width: 1200,
    height: 1600,
  },
  {
    id: "arandu-ceara-cientifico",
    file: "/gallery/arandu-ceara-cientifico.jpg",
    title: "Arandu no Ceará Científico",
    caption: "Arandu no Ceará Científico — etapa regional.",
    accent: "#662482",
    width: 1600,
    height: 1200,
  },
  {
    id: "arandu-conquista-robotica",
    file: "/gallery/arandu-conquista-robotica.jpg",
    title: "Arandu",
    caption: "Arandu — reconhecimento na etapa regional do Ceará Científico.",
    accent: "#662482",
    width: 1600,
    height: 1200,
    featured: true,
  },
  {
    id: "tribuna-feminina-ceara-cientifico",
    file: "/gallery/tribuna-feminina-ceara-cientifico.jpg",
    title: "Tribuna Feminina",
    caption: "Tribuna Feminina — 2º lugar na etapa regional do Ceará Científico, na área de Ciências Humanas.",
    accent: "#7398E7",
    width: 1600,
    height: 1200,
    featured: true,
  },
  {
    id: "tribuna-feminina-podcast",
    file: "/gallery/tribuna-feminina-podcast.jpg",
    title: "Tribuna Feminina",
    caption: "Tribuna Feminina — vozes que ocupam espaços e histórias que precisam ser ouvidas.",
    accent: "#7398E7",
    width: 1600,
    height: 1200,
  },
  {
    id: "alert-lily-brasilia",
    file: "/gallery/alert-lily-brasilia.jpg",
    title: "Alert Lily em Brasília",
    caption: "Alert Lily em Brasília — apresentação do projeto no Festival Curicaca, durante a 5ª SNEPT.",
    accent: "#D9486C",
    width: 1200,
    height: 1600,
    featured: true,
  },
  {
    id: "projetos-cearenses-brasilia",
    file: "/gallery/projetos-cearenses-brasilia.jpg",
    title: "Projetos cearenses em destaque",
    caption:
      "Projetos cearenses em destaque — encontro de iniciativas e representantes da educação profissional e tecnológica.",
    accent: "#A37BB3",
    width: 1600,
    height: 1200,
  },
];

export const heroNodes = [
  { id: "escola", label: "Escola", text: "EEEP Jeová Costa Lima, em Russas (CE) — onde tudo começa.", accent: "#D9486C" },
  { id: "tecnologia", label: "Tecnologia", text: "Cursos técnicos de Desenvolvimento de Sistemas e Informática.", accent: "#2469FF" },
  { id: "pesquisa", label: "Pesquisa", text: "Iniciação científica júnior, com bolsas do CNPq.", accent: "#A37BB3" },
  { id: "desenvolvimento", label: "Desenvolvimento", text: "Soluções reais, escritas e construídas pelas próprias alunas.", accent: "#662482" },
  { id: "projetos", label: "Projetos", text: "Arandu, Votus, Tribuna Feminina, Silêncio Inteligente e mais.", accent: "#DC6A7F" },
  { id: "feiras", label: "Feiras científicas", text: "Ceará Científico e outras competições de ciência e tecnologia.", accent: "#7398E7" },
  { id: "universidade", label: "Universidade", text: "Rede com UFC, IFCE e UECE, via Desenroladas e LLGirls.", accent: "#D9486C" },
  { id: "mulheres-ti", label: "Mulheres na TI", text: "Mais presença feminina na tecnologia, do médio à graduação.", accent: "#2469FF" },
];
