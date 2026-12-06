import { useState } from 'react';
import {
  Terminal,
  Mail,
  Code2,
  Server,
  Workflow,
  Cloud,
  CheckCircle2,
} from 'lucide-react';

const Linkedin = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Github = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const SKILLS = [
  // Linguagens & Core
  { name: 'Java', category: 'Linguagens & Core', tag: 'Backend' },
  { name: 'Kotlin', category: 'Linguagens & Core', tag: 'Backend' },
  { name: 'Spring Boot', category: 'Linguagens & Core', tag: 'Ecossistema Spring' },

  // Mensageria & APIs
  { name: 'Apache Kafka', category: 'Mensageria & APIs', tag: 'Event-Driven' },
  { name: 'RabbitMQ', category: 'Mensageria & APIs', tag: 'Event-Driven' },
  { name: 'GraphQL', category: 'Mensageria & APIs', tag: 'APIs' },

  // Bancos de Dados
  { name: 'PostgreSQL', category: 'Bancos de Dados', tag: 'Relacional' },
  { name: 'DynamoDB', category: 'Bancos de Dados', tag: 'NoSQL / AWS' },
  { name: 'MongoDB', category: 'Bancos de Dados', tag: 'NoSQL' },

  // Cloud & DevOps
  { name: 'AWS Cloud', category: 'Cloud & DevOps', tag: 'Infraestrutura' },
  { name: 'Docker', category: 'Cloud & DevOps', tag: 'Containers' },
  { name: 'CI/CD', category: 'Cloud & DevOps', tag: 'Automação' },
];

const CATEGORIES = [
  'Todos',
  'Linguagens & Core',
  'Mensageria & APIs',
  'Bancos de Dados',
  'Cloud & DevOps',
];

const HIGHLIGHTS = [
  {
    icon: Server,
    title: 'Sistemas Distribuídos',
    description: 'Design e desenvolvimento de microsserviços robustos, escaláveis e resilientes.',
  },
  {
    icon: Workflow,
    title: 'Event-Driven Architecture',
    description: 'Comunicação assíncrona de alta vazão com Kafka e RabbitMQ.',
  },
  {
    icon: Cloud,
    title: 'AWS & Excelência Técnica',
    description: 'Deploy e otimização em nuvem AWS com práticas ágeis (Scrum/Kanban) e CI/CD.',
  },
];

export default function App() {
  const [activeCategory, setActiveCategory] = useState('Todos');

  const filteredSkills =
    activeCategory === 'Todos'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeCategory);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-cyan-500/30 selection:text-cyan-200">
      <div className="mx-auto max-w-4xl px-6 py-16 md:py-24">
        
        {/* Cabeçalho / Hero */}
        <header className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-300">
            <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
            Senior Software Engineer • 10+ anos de experiência
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Olá, eu sou <span className="text-cyan-400">Fagner Pinho</span>.
          </h1>

          <p className="max-w-2xl text-lg leading-relaxed text-slate-400">
            Engenheiro de Software Sênior especializado no design e desenvolvimento de{' '}
            <span className="text-slate-200">sistemas distribuídos robustos, escaláveis e resilientes</span>.
            Experiência sólida em backend com Java, Kotlin e ecossistema Spring, microsserviços,
            arquiteturas orientadas a eventos e nuvem AWS.
          </p>

          {/* Links Sociais */}
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="https://www.linkedin.com/in/fagnerpinho/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href="https://github.com/seu-usuario"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-700 hover:bg-slate-800"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <a
              href="mailto:seuemail@exemplo.com"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-700 hover:bg-slate-800"
            >
              <Mail className="h-4 w-4" />
              Contato
            </a>
          </div>
        </header>

        {/* Componente Estilo Terminal */}
        <section className="mt-14 overflow-hidden rounded-xl border border-slate-800 bg-slate-900/70 shadow-2xl">
          <div className="flex items-center gap-2 border-b border-slate-800 bg-slate-900 px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-rose-500/80" />
            <span className="h-3 w-3 rounded-full bg-amber-500/80" />
            <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
            <span className="ml-2 flex items-center gap-1.5 font-mono text-xs text-slate-400">
              <Terminal className="h-3.5 w-3.5" /> fagner@backend: ~/perfil
            </span>
          </div>
          <div className="space-y-2 p-5 font-mono text-sm">
            <p className="text-slate-400">
              <span className="text-cyan-400">$</span> cat engineer.json
            </p>
            <pre className="overflow-x-auto text-slate-300">
{`{
  "nome": "Fagner Pinho",
  "cargo": "Senior Software Engineer",
  "experiencia": "10+ anos",
  "especialidades": [
    "Sistemas Distribuídos",
    "Microsserviços",
    "Event-Driven Architecture"
  ],
  "metodologias": ["Scrum", "Kanban"],
  "infra_deste_site": ["AWS S3", "CloudFront", "Route 53"]
}`}
            </pre>
          </div>
        </section>

        {/* Pilares de Atuação */}
        <section className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {HIGHLIGHTS.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-5 transition hover:border-slate-700"
            >
              <Icon className="h-5 w-5 text-cyan-400 mb-3" />
              <h3 className="font-semibold text-white">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                {description}
              </p>
            </div>
          ))}
        </section>

        {/* Seção Interativa de Tecnologias */}
        <section className="mt-16 space-y-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <Code2 className="h-6 w-6 text-cyan-400" />
              Tech Stack
            </h2>

            {/* Botões de Filtro */}
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                    activeCategory === category
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                      : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Grid de Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
            {filteredSkills.map((skill) => (
              <div
                key={skill.name}
                className="group flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900/50 p-4 transition hover:border-cyan-500/40 hover:bg-slate-900"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-slate-100 group-hover:text-cyan-300 transition">
                    {skill.name}
                  </h3>
                  <CheckCircle2 className="h-4 w-4 text-cyan-400/80" />
                </div>
                <span className="mt-2 inline-block w-fit rounded-md bg-slate-800/80 px-2 py-0.5 text-xs text-slate-400">
                  {skill.tag}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Rodapé */}
        <footer className="mt-20 border-t border-slate-800/80 pt-8 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} Fagner Pinho • Hospedado na AWS (S3 + CloudFront + Route 53)
        </footer>
      </div>
    </div>
  );
}