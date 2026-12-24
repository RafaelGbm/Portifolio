import type { Certification, Experience, Profile, Project, Skill } from "./types";

export const profile: Profile = {
  name: "Rafael Gaspar",
  role: "Frontend Developer",
  location: "São Paulo, BR",
  status: "frontend_dev @ econverse",
  bio: "Frontend Developer na Econverse, onde desenvolvo e-commerces em VTEX, Shopify e Wake. Curso Engenharia de Software na FIAP ({semestre} semestre, conclusão em dez/2027) e, desde 2024, construí projetos completos com React Native, TypeScript, Node e Python — de um algoritmo de escalas por restrições à correção de posicionamento com a API da NASA, com precisão de centímetros. Antes da tecnologia, liderei operações e equipes, inclusive nos EUA.",
  email: "rafaelgasparmartins@icloud.com",
  phone: "(11) 91948-4001",
  github: "https://github.com/RafaelGbm",
  linkedin: "https://www.linkedin.com/in/rafael-gaspar-dev/",
  languages: "Português (nativo) · Inglês (avançado)",
  education: "Eng. Software — FIAP · {semestre} sem. · 2024–2027",
  stats: [
    { value: "{idade}", label: "Anos" },
    { value: "{semestre}", label: "Semestre FIAP" },
    { value: "15+", label: "Tecnologias" },
    { value: "8", label: "Projetos" },
  ],
};

export const projects: Project[] = [
  {
    slug: "one-voice",
    title: "One Voice",
    description:
      "App de gestão de ministérios de louvor, desenvolvido do zero. O coração é o algoritmo de escala automática: distribui os músicos considerando instrumento, naipe vocal e disponibilidade, com um sistema de punição que evita sobrecarregar as mesmas pessoas. Inclui setlists com transposição de tom, biblioteca de músicas e dados em tempo real com Supabase.",
    image: "/onevoice.png",
    github: "https://github.com/RafaelGbm/OneVoice",
    tags: ["React Native", "TypeScript", "Supabase"],
    featured: true,
    mockup: true,
  },
  {
    slug: "centimeterx",
    title: "Centimeter-X",
    description:
      "App de campo para topografia de alta precisão (GNSS/RTK). Coleta georreferenciada de ocorrências, gestão de rovers e estimativa da estação-base mais próxima, integrando a API da NASA para correção de posicionamento — de metros para centímetros de precisão. Backend próprio em Spring Boot.",
    image: "/centimeterx.png",
    github: "https://github.com/RafaelGbm/Centimeter-X",
    tags: ["React Native", "Expo", "Spring Boot"],
    featured: true,
    mockup: true,
  },
  {
    slug: "fordvinshare",
    title: "Ford VIN Share",
    description:
      "App desenvolvido em parceria com a Ford (FIAP), integrando APIs de inteligência artificial para otimizar processos internos. Na mesma base, uma frente Cliente (garantia, agendamento, concessionárias, chat com IA) e uma Analista (KPIs de VIN Share, leads em risco, segmentação preditiva), com backend Java/Spring Boot no Azure, login JWT e modo offline via React Query.",
    image: "/fordvinshare.png",
    github: "https://github.com/RafaelGbm/FordVINShare",
    tags: ["React Native", "TypeScript", "APIs de IA"],
    featured: true,
    mockup: true,
  },
  {
    slug: "firesentinel",
    title: "FireSentinel",
    description:
      "Desenvolvi o módulo de IA para previsão de queimadas e a integração com sensores IoT — coleta de dados em tempo real, análise de risco e disparo de alertas via CLI em Python.",
    image: "/firesentinel-print.png",
    github: "https://github.com/Pedro-Camacho/FireSentinel",
    site: "https://fire-sentinel.vercel.app",
    tags: ["Python", "IoT", "IA"],
    featured: true,
  },
  {
    slug: "portal-filmes",
    title: "PortalFilmes",
    description:
      "Consome a API do TMDB para exibir filmes e séries com detalhes e trailers. Implementei sistema de favoritos persistido localmente — sem backend, sem perder dados entre sessões.",
    image: "/PortalFilmes.png",
    github: "https://github.com/RafaelGbm/Portal-Filmes",
    site: "https://portal-filmes-alpha.vercel.app",
    tags: ["React", "API"],
  },
  {
    slug: "fe-club",
    title: "FE-Club",
    description:
      "Meu primeiro projeto em React — foco total em construir um front-end polido e funcional. Aprendi componentização, estado e roteamento enquanto entregava uma interface de jogo completa.",
    image: "/FEclub.png",
    github: "https://github.com/RafaelDuarteF/fe-club-react",
    site: "https://fe-club-react.vercel.app",
    tags: ["React", "Tailwind"],
  },
  {
    slug: "melodia",
    title: "Melodia",
    description:
      "Interface de streaming construída com SASS e Bootstrap — arquitetura pensada para escalar com uma API real. Foco em UI consistente e experiência fluida de navegação entre playlists.",
    image: "/Melodia.png",
    github: "https://github.com/RafaelDuarteF/melodia",
    site: "https://melodia-gamma.vercel.app",
    tags: ["HTML", "SASS", "Bootstrap"],
  },
  {
    slug: "ecotrend",
    title: "EcoTrend",
    description:
      "E-commerce com carrinho funcional, gerenciamento de estado dos produtos e catálogo por categorias. Foco na experiência de compra — do browse ao checkout.",
    image: "/Ecotrend.png",
    github: "https://github.com/Monteiro77/EcoTrend",
    site: "https://eco-trend-nine.vercel.app",
    tags: ["React", "E-commerce"],
  },
];

export const skills: Skill[] = [
  { icon: "/skills/icons/vtex.webp", title: "VTEX", description: "E-commerce" },
  { icon: "/skills/icons/shopify.webp", title: "Shopify", description: "E-commerce" },
  { icon: "", title: "Wake", description: "E-commerce" },
  { icon: "/skills/icons/react.webp", title: "React", description: "Frontend" },
  { icon: "/skills/icons/typescript.webp", title: "TypeScript", description: "Frontend" },
  { icon: "/skills/icons/JavaScript-logo.webp", title: "JavaScript", description: "Frontend" },
  { icon: "/skills/icons/react-native.webp", title: "React Native", description: "Mobile" },
  { icon: "/skills/icons/expo.webp", title: "Expo", description: "Mobile" },
  { icon: "/skills/icons/html.webp", title: "HTML", description: "Markup" },
  { icon: "/skills/icons/css.webp", title: "CSS", description: "Estilos" },
  { icon: "/skills/icons/Sass.webp", title: "Sass", description: "Estilos" },
  { icon: "/skills/icons/bootstrap.webp", title: "Bootstrap", description: "Frontend" },
  { icon: "/skills/icons/nodejs.webp", title: "Node.js", description: "Backend" },
  { icon: "/skills/icons/java.webp", title: "Java", description: "Backend" },
  { icon: "/skills/icons/spring-boot-icon.webp", title: "Spring Boot", description: "Backend" },
  { icon: "/skills/icons/python.webp", title: "Python", description: "Backend" },
  { icon: "/skills/icons/MySQL.webp", title: "MySQL", description: "Banco de Dados" },
  { icon: "/skills/icons/supabase.webp", title: "Supabase", description: "Banco de Dados" },
  { icon: "/skills/icons/git.webp", title: "Git", description: "Controle de versão" },
  { icon: "/skills/icons/github.webp", title: "GitHub", description: "Repositórios" },
  { icon: "/skills/icons/vitejs.webp", title: "Vite", description: "Ferramentas" },
  { icon: "/skills/icons/C.webp", title: "C#", description: "Backend" },
  { icon: "/skills/icons/unreal.webp", title: "Unreal Engine", description: "Game Development" },
  { icon: "/skills/icons/tensorflow.webp", title: "Machine Learning", description: "IA" },
  { icon: "/skills/icons/cybersecurity.webp", title: "Cybersecurity", description: "Segurança" },
];

export const certifications: Certification[] = [
  { name: "React Native", institution: "Alura", year: "2025", description: "Desenvolvimento de aplicações mobile multiplataforma com React Native, navegação e consumo de APIs." },
  { name: "Desenvolvimento Java Enterprise", institution: "FIAP", year: "2025", description: "Desenvolvimento de aplicações corporativas com Java EE, APIs REST e boas práticas de arquitetura." },
  { name: "Big Data & Analytics", institution: "FIAP", year: "2024", description: "Coleta, processamento e análise de grandes volumes de dados para tomada de decisão." },
  { name: "Blockchain Essentials", institution: "FIAP", year: "2024", description: "Fundamentos de blockchain, contratos inteligentes e aplicações descentralizadas." },
  { name: "Design Thinking", institution: "FIAP", year: "2024", description: "Metodologia de inovação centrada no ser humano para resolução criativa de problemas." },
  { name: "Formação Social e Sustentabilidade", institution: "FIAP", year: "2024", description: "Impacto social da tecnologia e práticas sustentáveis no desenvolvimento de software." },
];

export const experiences: Experience[] = [
  {
    role: "Frontend Developer",
    company: "Econverse",
    period: "Set 2026 – Atual",
    description: "Desenvolvimento front-end de e-commerces nas plataformas VTEX, Shopify e Wake.",
    current: true,
    kind: "tech",
  },
  {
    role: "Bacharelado em Engenharia de Software",
    company: "FIAP",
    period: "Fev 2024 – Dez 2027",
    place: "São Paulo",
    description: "Transição de carreira para tecnologia: projetos completos com React Native, TypeScript, Node, Java/Spring Boot e Python.",
    kind: "tech",
  },
  {
    role: "Gerente de Marketing Digital",
    company: "RG Marketing Digital",
    period: "Out 2023 – Abr 2024",
    place: "São Paulo",
    description: "Estratégias de marketing digital, gestão de campanhas e análise de métricas de desempenho.",
    kind: "pre",
  },
  {
    role: "Gerente Geral",
    company: "McDonald's",
    period: "Out 2022 – Set 2023",
    place: "Plymouth, Massachusetts, EUA",
    description: "Gestão de operações em ambiente internacional, liderança de equipe e otimização de processos sob alta demanda. Comunicação diária em inglês.",
    kind: "pre",
  },
  {
    role: "Gerente Geral",
    company: "Kiveste",
    period: "Jan 2019 – Mar 2020",
    place: "São Paulo",
    description: "Administração geral do negócio, controle financeiro e gestão de equipe.",
    kind: "pre",
  },
];
