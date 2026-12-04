export const CATEGORIES = [
  { key: 'frontend', pt: 'Front-end', en: 'Frontend' },
  { key: 'backend', pt: 'Back-end', en: 'Backend' },
  { key: 'ai', pt: 'Inteligência artificial', en: 'Artificial intelligence' },
  { key: 'database', pt: 'Banco de dados', en: 'Databases' },
  { key: 'infrastructure', pt: 'Infraestrutura', en: 'Infrastructure' },
  { key: 'practice', pt: 'Práticas', en: 'Practices' },
] as const;

export type CategoryKey = (typeof CATEGORIES)[number]['key'];

export const SKILLS: Array<{ name: string; category: CategoryKey; icon: string | null; level: number }> = [
  { name: 'React', category: 'frontend', icon: 'React', level: 4 },
  { name: 'Next.js', category: 'frontend', icon: 'Next', level: 4 },
  { name: 'Vue 3', category: 'frontend', icon: 'Vue', level: 4 },
  { name: 'Angular', category: 'frontend', icon: 'NG', level: 3 },
  { name: 'TypeScript', category: 'frontend', icon: 'TS', level: 4 },
  { name: 'JavaScript', category: 'frontend', icon: 'JS', level: 4 },
  { name: 'Tailwind CSS', category: 'frontend', icon: 'Tailwind', level: 4 },
  { name: 'HTML5', category: 'frontend', icon: 'HTML', level: 4 },
  { name: 'CSS3', category: 'frontend', icon: 'CSS', level: 4 },

  { name: 'Node.js', category: 'backend', icon: 'Node', level: 4 },
  { name: 'Strapi', category: 'backend', icon: 'Strapi', level: 4 },
  { name: 'Fastify', category: 'backend', icon: 'Fastify', level: 3 },
  { name: 'Java', category: 'backend', icon: 'Java', level: 4 },
  { name: 'Spring Boot', category: 'backend', icon: 'Spring Boot', level: 4 },
  { name: 'Microsserviços', category: 'backend', icon: null, level: 3 },
  { name: 'Python', category: 'backend', icon: 'Py', level: 3 },
  { name: 'C', category: 'backend', icon: 'C', level: 3 },
  { name: 'C++', category: 'backend', icon: 'C++', level: 2 },

  { name: 'OpenAI', category: 'ai', icon: 'OpenAI', level: 4 },
  { name: 'Claude', category: 'ai', icon: 'Claude', level: 4 },
  { name: 'Gemini', category: 'ai', icon: 'Gemini', level: 4 },
  { name: 'LangChain4j', category: 'ai', icon: 'LangChain4j', level: 3 },
  { name: 'Agentes de IA', category: 'ai', icon: 'Agentes de IA', level: 4 },
  { name: 'RAG', category: 'ai', icon: null, level: 3 },

  { name: 'PostgreSQL', category: 'database', icon: 'PostgreSQL', level: 4 },
  { name: 'SQLite', category: 'database', icon: 'SQLite', level: 3 },
  { name: 'Oracle', category: 'database', icon: 'Oracle', level: 3 },
  { name: 'MongoDB', category: 'database', icon: 'MongoDB', level: 3 },
  { name: 'MySQL', category: 'database', icon: 'MySQL', level: 3 },
  { name: 'Redis', category: 'database', icon: 'Redis', level: 2 },
  { name: 'Supabase', category: 'database', icon: 'Supabase', level: 3 },

  { name: 'Docker', category: 'infrastructure', icon: 'Docker', level: 4 },
  { name: 'Git & GitHub', category: 'infrastructure', icon: 'Git', level: 4 },
  { name: 'Dokploy', category: 'infrastructure', icon: null, level: 3 },

  { name: 'Scrum', category: 'practice', icon: 'Scrum', level: 4 },
  { name: 'Kanban', category: 'practice', icon: 'Kanban', level: 4 },
  { name: 'Engenharia de Requisitos', category: 'practice', icon: 'Req', level: 3 },
  { name: 'Testes de Software', category: 'practice', icon: 'Test', level: 3 },
];

export const TIMELINE = [
  {
    kind: 'experience',
    rolePt: 'Desenvolvedor Full Stack',
    roleEn: 'Full Stack Developer',
    org: 'CactoWeb',
    startDate: '07/2026',
    endDate: null,
    location: 'Recife (PE), Brasil',
    descriptionPt:
      'Desenvolvo telas e painéis em React e as APIs que os alimentam em Strapi, da modelagem dos dados às permissões de acesso.\nIntegro OpenAI, Claude e Gemini aos sistemas, com chatbots, agentes que automatizam tarefas e leitura de documentos.\nTambém cuido do deploy com Docker, do balanceamento de carga e do custo de uso dos modelos de IA.',
    descriptionEn:
      'I develop React screens and dashboards and the Strapi APIs behind them, from data modeling to access permissions.\nI integrate OpenAI, Claude and Gemini into our systems, with chatbots, agents that automate tasks and document reading.\nI also handle Docker deployments, load balancing and the cost of running the AI models.',
  },
  {
    kind: 'experience',
    rolePt: 'Tech Lead, Residência de Software',
    roleEn: 'Tech Lead, Software Residency',
    org: 'Avanade e CESAR School',
    startDate: '09/2026',
    endDate: '12/2026',
    location: 'Recife (PE), Brasil',
    descriptionPt:
      'Liderei tecnicamente um squad de seis pessoas na construção do ViaFlux, uma plataforma de gestão de chamados em Next.js e Spring Boot.\nImplementei o login, o controle de prazos de atendimento, os anexos, o Kanban e o chat, e publiquei a aplicação.',
    descriptionEn:
      'I was the technical lead of a six-person squad that built ViaFlux, a ticket management platform in Next.js and Spring Boot.\nI implemented the login, service deadline tracking, attachments, Kanban board and chat, and deployed the application.',
  },
  {
    kind: 'experience',
    rolePt: 'Residência Tecnológica',
    roleEn: 'Technology Residency',
    org: 'Avanade',
    startDate: '04/2026',
    endDate: '05/2026',
    location: 'Recife (PE), Brasil',
    descriptionPt:
      'Aprendi e apliquei o BMAD, um método de desenvolvimento ágil com agentes de IA, nos trabalhos da residência.',
    descriptionEn:
      'I learned and applied BMAD, an agile development method that works with AI agents, in the residency projects.',
  },
  {
    kind: 'experience',
    rolePt: 'Residência Tecnológica',
    roleEn: 'Technology Residency',
    org: 'Capgemini',
    startDate: '08/2025',
    endDate: '12/2025',
    location: 'Recife (PE), Brasil',
    descriptionPt:
      'Em uma equipe de cinco pessoas, construí o EcoHub, uma plataforma de monitoramento do consumo de energia. Desenvolvi telas em Angular, como login, cadastro de aparelhos e relatórios.',
    descriptionEn:
      'In a team of five, I built EcoHub, an energy consumption monitoring platform. I developed Angular screens such as login, device registration and reports.',
  },
  {
    kind: 'education',
    rolePt: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
    roleEn: 'Associate degree in Systems Analysis and Development',
    org: 'CESAR School',
    startDate: '01/2025',
    endDate: null,
    location: 'Recife (PE), Brasil',
    descriptionPt: 'Previsão de conclusão: 2027.2.',
    descriptionEn: 'Expected completion: second half of 2027.',
  },
  {
    kind: 'education',
    rolePt: 'Ciclo TakeOff CESAR',
    roleEn: 'TakeOff CESAR Program',
    org: 'Rocketseat',
    startDate: '10/2026',
    endDate: '10/2026',
    location: null,
    descriptionPt: 'Full stack, LLMs, RAG, agentes de IA e deploy.',
    descriptionEn: 'Full stack, LLMs, RAG, AI agents and deployment.',
  },
  {
    kind: 'education',
    rolePt: 'Ciclo GrowUp CESAR',
    roleEn: 'GrowUp CESAR Program',
    org: 'Rocketseat',
    startDate: '04/2026',
    endDate: '04/2026',
    location: null,
    descriptionPt: 'Back-end com Node.js e Python.',
    descriptionEn: 'Backend with Node.js and Python.',
  },
  {
    kind: 'education',
    rolePt: 'CESAR RiseUp',
    roleEn: 'CESAR RiseUp',
    org: 'Rocketseat',
    startDate: '09/2025',
    endDate: '09/2025',
    location: null,
    descriptionPt: 'Desenvolvimento front-end.',
    descriptionEn: 'Frontend development.',
  },
];

export const PROJECTS: Array<{
  slug: string;
  titlePt: string;
  titleEn: string;
  descriptionPt: string;
  descriptionEn: string;
  repoUrl: string;
  demoUrl?: string;
  featured: boolean;
  skills: string[];
}> = [
  {
    slug: 'balaio',
    titlePt: 'Balaio',
    titleEn: 'Balaio',
    descriptionPt:
      'Marketplace de artesanato de Pernambuco, feito em uma equipe de seis pessoas na CESAR School, com microsserviços em Java. Fiz a maior parte do front-end em Next.js e do serviço de comunidade, com vídeos, avaliações, conversas e mediação de pedidos. Também implementei o frete por CEP, o rastreio e o cache da vitrine com Redis.',
    descriptionEn:
      'A marketplace for crafts from Pernambuco, Brazil, built by a team of six at CESAR School with Java microservices. I built most of the Next.js frontend and of the community service, with videos, reviews, conversations and order mediation. I also implemented shipping rates by postal code, order tracking and the Redis cache for the storefront.',
    repoUrl: 'https://github.com/balaio-projeto',
    demoUrl: 'https://balaio.torreszx.space',
    featured: true,
    skills: ['Next.js', 'TypeScript', 'Java', 'Spring Boot', 'Microsserviços', 'PostgreSQL', 'Redis', 'Docker'],
  },
  {
    slug: 'viaflux',
    titlePt: 'ViaFlux Mobilidade',
    titleEn: 'ViaFlux Mobilidade',
    descriptionPt:
      'Plataforma que reúne em um só lugar os chamados de uma locadora de veículos, um caso simulado da residência da Avanade. Fui Tech Lead do squad e desenvolvi o login, o controle de prazos de atendimento, os anexos, o Kanban e o chat de cada chamado.',
    descriptionEn:
      'A platform that brings all the support tickets of a car rental company into one place, a simulated case from the Avanade residency. I was the squad’s Tech Lead and developed the login, service deadline tracking, attachments, Kanban board and the chat in each ticket.',
    repoUrl: 'https://github.com/GabrielHen-dev/ViaFlux_Mobilidade',
    featured: true,
    skills: ['Next.js', 'TypeScript', 'Java', 'Spring Boot', 'PostgreSQL', 'Docker'],
  },
  {
    slug: 'arena-hub',
    titlePt: 'Arena Hub',
    titleEn: 'Arena Hub',
    descriptionPt:
      'Plataforma de eventos e gestão de espaços pensada para a Arena Pernambuco, feita em equipe na CESAR School. Trabalhei nas telas e no back-end, e integrei o checkout com Mercado Pago e um agente de IA com Gemini.',
    descriptionEn:
      'An event and venue management platform designed for Arena Pernambuco, built by a team at CESAR School. I worked on the screens and the backend, and integrated the Mercado Pago checkout and an AI agent with Gemini.',
    repoUrl: 'https://github.com/lucaschavessf/Arena-Hub',
    featured: false,
    skills: ['Vue 3', 'TypeScript', 'Java', 'Spring Boot', 'Gemini', 'LangChain4j', 'Oracle', 'Docker'],
  },
  {
    slug: 'portfolio',
    titlePt: 'Este portfólio',
    titleEn: 'This portfolio',
    descriptionPt:
      'Fiz este site sozinho, do banco de dados ao deploy. Ele tem um painel próprio em que edito textos, projetos e tecnologias sem publicar uma nova versão, com login em dois fatores e registro das alterações.',
    descriptionEn:
      'I built this site on my own, from the database to deployment. It has its own dashboard where I edit texts, projects and technologies without releasing a new version, with two-factor login and a change log.',
    repoUrl: 'https://github.com/GabrielHen-dev/Portifolio-V2',
    featured: false,
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Fastify', 'PostgreSQL', 'Docker'],
  },
  {
    slug: 'ecohub',
    titlePt: 'EcoHub',
    titleEn: 'EcoHub',
    descriptionPt:
      'Plataforma para acompanhar e reduzir o consumo de energia em casas e empresas, feita em equipe na residência da Capgemini. Desenvolvi telas do front-end em Angular, como login, cadastro de aparelhos e relatórios.',
    descriptionEn:
      'A platform to track and reduce energy consumption in homes and businesses, built by a team during the Capgemini residency. I developed frontend screens in Angular, such as login, device registration and reports.',
    repoUrl: 'https://github.com/dgcavalcante/EcoHub',
    featured: false,
    skills: ['Angular', 'TypeScript', 'Java', 'Spring Boot', 'PostgreSQL'],
  },
];

export const CONTENT: Array<{ key: string; pt: string; en: string }> = [
  { key: 'hero.headline', pt: 'Desenvolvedor full stack', en: 'Full stack developer' },
  {
    key: 'hero.subheadline',
    pt: 'Construo sistemas web completos, do banco de dados à interface, e integro inteligência artificial a eles.',
    en: 'I build complete web systems, from the database to the interface, and integrate artificial intelligence into them.',
  },
  { key: 'hero.cta', pt: 'Ver projetos', en: 'See projects' },
  { key: 'hero.resume', pt: '/curriculo-gabriel-oliveira.pdf', en: '' },
  { key: 'about.title', pt: 'Sobre mim', en: 'About me' },
  {
    key: 'about.body',
    pt: 'Sou desenvolvedor full stack na CactoWeb, uma software house do Recife. No dia a dia, crio telas em React, construo APIs em Strapi e integro modelos de IA aos sistemas que desenvolvemos.\n\nCurso Análise e Desenvolvimento de Sistemas na CESAR School e passei por residências tecnológicas na Capgemini e na Avanade. Nelas aprendi, na prática, como um time entrega software. Na mais recente, fui Tech Lead de um squad de seis pessoas.\n\nGosto de problemas que misturam código e infraestrutura: modelar os dados, escrever a API e publicar tudo em containers, sem surpresas.',
    en: 'I am a full stack developer at CactoWeb, a software house in Recife, Brazil. Day to day, I create React screens, build Strapi APIs and integrate AI models into the systems we develop.\n\nI study Systems Analysis and Development at CESAR School and took part in technology residencies at Capgemini and Avanade. There I learned, hands-on, how a team ships software. In the latest one, I was the Tech Lead of a six-person squad.\n\nI enjoy problems that mix code and infrastructure: modeling the data, writing the API and shipping everything in containers, with no surprises.',
  },
  {
    key: 'about.profile',
    pt: 'Na parte de IA, também cuido do que vem depois da integração: distribuir a carga entre os modelos e manter o custo sob controle.',
    en: 'With AI, I also take care of what comes after the integration: balancing the load across models and keeping costs under control.',
  },
  { key: 'contact.title', pt: 'Vamos conversar', en: 'Let’s talk' },
  {
    key: 'contact.body',
    pt: 'Quer falar sobre um projeto, uma oportunidade ou tirar uma dúvida? Me chame por e-mail ou WhatsApp. Costumo responder rápido.',
    en: 'Want to talk about a project, an opportunity or just ask a question? Reach me by email or WhatsApp. I usually reply quickly.',
  },
  { key: 'contact.email', pt: 'gabriel.henrique061@outlook.com', en: 'gabriel.henrique061@outlook.com' },
  { key: 'contact.phone', pt: '+55 81 99732-9341', en: '+55 81 99732-9341' },
  { key: 'contact.github', pt: 'https://github.com/GabrielHen-dev', en: 'https://github.com/GabrielHen-dev' },
  {
    key: 'contact.linkedin',
    pt: 'https://www.linkedin.com/in/gabriel-henrique-2289aa350',
    en: 'https://www.linkedin.com/in/gabriel-henrique-2289aa350',
  },
  { key: 'contact.location', pt: '', en: '' },
  { key: 'footer.note', pt: '', en: '' },
];
