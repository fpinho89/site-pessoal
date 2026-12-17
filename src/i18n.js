export const LOCALES = {
  pt: 'PT',
  en: 'EN',
};

export const DEFAULT_LOCALE = 'pt';

export const translations = {
  pt: {
    badge: 'Staff Engineer • B2B (Business to Business) • 10+ anos de experiência',
    greeting: 'Olá, eu sou',
    about: {
      before: 'Engenheiro de Software especializado no design e desenvolvimento de',
      highlight: 'sistemas distribuídos robustos, escaláveis e resilientes',
      after:
        '. Experiência sólida em backend com Java, Kotlin e ecossistema Spring, microsserviços, arquiteturas orientadas a eventos e nuvem AWS.',
      recentRole:
        'Recentemente assumi a posição de Staff Engineer na área de B2B (Business to Business).',
    },
    contact: 'Contato',
    terminalPath: 'fagner@backend: ~/perfil',
    terminalCommand: 'cat engineer.json',
    engineerJson: {
      name: 'nome',
      role: 'cargo',
      experience: 'experiencia',
      specialties: 'especialidades',
      methodologies: 'metodologias',
      siteInfra: 'infra_deste_site',
      roleValue: 'Staff Engineer — B2B (Business to Business)',
      experienceValue: '10+ anos',
      specialtyValues: [
        'Sistemas Distribuídos',
        'Microsserviços',
        'Event-Driven Architecture',
      ],
    },
    highlights: [
      {
        title: 'Sistemas Distribuídos',
        description:
          'Design e desenvolvimento de microsserviços robustos, escaláveis e resilientes.',
      },
      {
        title: 'Event-Driven Architecture',
        description:
          'Comunicação assíncrona de alta vazão com Kafka e RabbitMQ.',
      },
      {
        title: 'AWS & Excelência Técnica',
        description:
          'Deploy e otimização em nuvem AWS com práticas ágeis (Scrum/Kanban) e CI/CD.',
      },
    ],
    techStack: 'Tech Stack',
    categories: {
      all: 'Todos',
      languages: 'Linguagens & Core',
      messaging: 'Mensageria & APIs',
      databases: 'Bancos de Dados',
      cloud: 'Cloud & DevOps',
    },
    skillTags: {
      backend: 'Backend',
      spring: 'Ecossistema Spring',
      eventDriven: 'Event-Driven',
      apis: 'APIs',
      relational: 'Relacional',
      nosqlAws: 'NoSQL / AWS',
      nosql: 'NoSQL',
      infra: 'Infraestrutura',
      containers: 'Containers',
      automation: 'Automação',
    },
    footer: 'Hospedado no Github pages',
    langSwitch: 'English',
    langAria: 'Mudar idioma para inglês',
  },
  en: {
    badge: 'Staff Engineer • B2B (Business to Business) • 10+ years of experience',
    greeting: 'Hi, I am',
    about: {
      before: 'Software Engineer specialized in the design and development of',
      highlight: 'robust, scalable, and resilient distributed systems',
      after:
        '. Solid backend experience with Java, Kotlin and the Spring ecosystem, microservices, event-driven architectures, and AWS cloud.',
      recentRole:
        'I recently stepped into the Staff Engineer role in the B2B (Business to Business) area.',
    },
    contact: 'Contact',
    terminalPath: 'fagner@backend: ~/profile',
    terminalCommand: 'cat engineer.json',
    engineerJson: {
      name: 'name',
      role: 'role',
      experience: 'experience',
      specialties: 'specialties',
      methodologies: 'methodologies',
      siteInfra: 'site_infra',
      roleValue: 'Staff Engineer — B2B (Business to Business)',
      experienceValue: '10+ years',
      specialtyValues: [
        'Distributed Systems',
        'Microservices',
        'Event-Driven Architecture',
      ],
    },
    highlights: [
      {
        title: 'Distributed Systems',
        description:
          'Design and development of robust, scalable, and resilient microservices.',
      },
      {
        title: 'Event-Driven Architecture',
        description:
          'High-throughput asynchronous communication with Kafka and RabbitMQ.',
      },
      {
        title: 'AWS & Technical Excellence',
        description:
          'AWS cloud deployment and optimization with agile practices (Scrum/Kanban) and CI/CD.',
      },
    ],
    techStack: 'Tech Stack',
    categories: {
      all: 'All',
      languages: 'Languages & Core',
      messaging: 'Messaging & APIs',
      databases: 'Databases',
      cloud: 'Cloud & DevOps',
    },
    skillTags: {
      backend: 'Backend',
      spring: 'Spring Ecosystem',
      eventDriven: 'Event-Driven',
      apis: 'APIs',
      relational: 'Relational',
      nosqlAws: 'NoSQL / AWS',
      nosql: 'NoSQL',
      infra: 'Infrastructure',
      containers: 'Containers',
      automation: 'Automation',
    },
    footer: 'Hosted on Github pages',
    langSwitch: 'Português',
    langAria: 'Switch language to Portuguese',
  },
};

export const CATEGORY_KEYS = [
  'all',
  'languages',
  'messaging',
  'databases',
  'cloud',
];

export const SKILLS = [
  { name: 'Java', category: 'languages', tag: 'backend' },
  { name: 'Kotlin', category: 'languages', tag: 'backend' },
  { name: 'Spring Boot', category: 'languages', tag: 'spring' },
  { name: 'Apache Kafka', category: 'messaging', tag: 'eventDriven' },
  { name: 'RabbitMQ', category: 'messaging', tag: 'eventDriven' },
  { name: 'GraphQL', category: 'messaging', tag: 'apis' },
  { name: 'PostgreSQL', category: 'databases', tag: 'relational' },
  { name: 'DynamoDB', category: 'databases', tag: 'nosqlAws' },
  { name: 'MongoDB', category: 'databases', tag: 'nosql' },
  { name: 'AWS Cloud', category: 'cloud', tag: 'infra' },
  { name: 'Docker', category: 'cloud', tag: 'containers' },
  { name: 'CI/CD', category: 'cloud', tag: 'automation' },
];

export function getStoredLocale() {
  try {
    const stored = localStorage.getItem('locale');
    if (stored && translations[stored]) return stored;
  } catch {
    // ignore
  }
  return DEFAULT_LOCALE;
}

export function storeLocale(locale) {
  try {
    localStorage.setItem('locale', locale);
  } catch {
    // ignore
  }
}
