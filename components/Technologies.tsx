'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  Star,
  Database,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  MessageCircle,
  type LucideIcon,
} from 'lucide-react'
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from 'recharts'
import { useLanguage, type Lang } from '@/contexts/LanguageContext'

type Level = 'advanced' | 'intermediate'

interface Tech {
  name: string
  iconUrl?: string
  fallbackIcon: LucideIcon
  level: Level
  description: Record<Lang, string>
}

const DEVICON = 'https://raw.githubusercontent.com/devicons/devicon/master/icons'

const techGroups: { label: Record<Lang, string>; items: Tech[] }[] = [
  {
    label: { pt: 'Principal', en: 'Core' },
    items: [
      {
        name: 'TypeScript',
        iconUrl: `${DEVICON}/typescript/typescript-original.svg`,
        fallbackIcon: CheckCircle2,
        level: 'advanced',
        description: {
          pt: 'Linguagem que uso em praticamente todo projeto — tipagem end-to-end, do schema à interface.',
          en: 'The language I use in almost every project — end-to-end typing, from schema to interface.',
        },
      },
      {
        name: 'Next.js',
        iconUrl: `${DEVICON}/nextjs/nextjs-original.svg`,
        fallbackIcon: Sparkles,
        level: 'advanced',
        description: {
          pt: 'Framework principal: App Router, SSR e performance em SítioFácil, Breshopping, MkSystem e PRISMA.',
          en: 'My main framework: App Router, SSR, and performance across SítioFácil, Breshopping, MkSystem, and PRISMA.',
        },
      },
      {
        name: 'React',
        iconUrl: `${DEVICON}/react/react-original.svg`,
        fallbackIcon: Sparkles,
        level: 'advanced',
        description: {
          pt: 'Base de toda interface que construo — componentes, hooks e estado.',
          en: 'The foundation of every interface I build — components, hooks, and state.',
        },
      },
      {
        name: 'Node.js',
        iconUrl: `${DEVICON}/nodejs/nodejs-original.svg`,
        fallbackIcon: Sparkles,
        level: 'advanced',
        description: {
          pt: 'Runtime do backend — APIs REST, integrações e scripts de automação.',
          en: 'My backend runtime — REST APIs, integrations, and automation scripts.',
        },
      },
      {
        name: 'JavaScript',
        iconUrl: `${DEVICON}/javascript/javascript-original.svg`,
        fallbackIcon: Sparkles,
        level: 'advanced',
        description: {
          pt: 'Fundamento por trás do TypeScript — presente desde os primeiros projetos web.',
          en: 'The foundation behind TypeScript — present since my first web projects.',
        },
      },
      {
        name: 'Python',
        iconUrl: `${DEVICON}/python/python-original.svg`,
        fallbackIcon: Sparkles,
        level: 'intermediate',
        description: {
          pt: 'Automação, dados e o backend do TruckNav (FastAPI) e dashboards da Aero Engenharia.',
          en: "Automation, data work, and TruckNav's backend (FastAPI), plus Aero Engenharia's dashboards.",
        },
      },
    ],
  },
  {
    label: { pt: 'Dados & backend', en: 'Data & backend' },
    items: [
      {
        name: 'PostgreSQL',
        iconUrl: `${DEVICON}/postgresql/postgresql-original.svg`,
        fallbackIcon: Database,
        level: 'advanced',
        description: {
          pt: 'Banco principal — modelagem, views, procedures e JSONB em produtos multi-tenant.',
          en: 'My main database — modeling, views, procedures, and JSONB across multi-tenant products.',
        },
      },
      {
        name: 'MySQL',
        iconUrl: `${DEVICON}/mysql/mysql-original.svg`,
        fallbackIcon: Database,
        level: 'intermediate',
        description: {
          pt: 'Usado em sistemas legados e integrações pontuais.',
          en: 'Used in legacy systems and one-off integrations.',
        },
      },
      {
        name: 'Supabase',
        iconUrl: `${DEVICON}/supabase/supabase-original.svg`,
        fallbackIcon: Database,
        level: 'advanced',
        description: {
          pt: 'Auth, banco e storage em tempo real — usado no Gestor Chef e no Abolivion (multiplayer).',
          en: 'Auth, database, and real-time storage — used in Gestor Chef and Abolivion (multiplayer).',
        },
      },
      {
        name: 'Neon',
        fallbackIcon: Database,
        level: 'intermediate',
        description: {
          pt: 'PostgreSQL serverless — base do Utilities Financeiras e do Sítio Fácil.',
          en: 'Serverless PostgreSQL — powers Utilities Financeiras and Sítio Fácil.',
        },
      },
      {
        name: 'Prisma',
        iconUrl: `${DEVICON}/prisma/prisma-original.svg`,
        fallbackIcon: Database,
        level: 'advanced',
        description: {
          pt: 'ORM de confiança pra modelar dados com segurança — usado junto com PostgreSQL/Neon.',
          en: 'My go-to ORM for modeling data safely — paired with PostgreSQL/Neon.',
        },
      },
      {
        name: 'JWT',
        fallbackIcon: ShieldCheck,
        level: 'advanced',
        description: {
          pt: 'Autenticação em cookie httpOnly em toda API que exponho.',
          en: 'httpOnly-cookie authentication on every API I expose.',
        },
      },
      {
        name: 'Zod',
        fallbackIcon: CheckCircle2,
        level: 'advanced',
        description: {
          pt: 'Validação de schema em runtime — contrato de API que não quebra em silêncio.',
          en: 'Runtime schema validation — API contracts that never fail silently.',
        },
      },
    ],
  },
  {
    label: { pt: 'Mobile, IA & DevOps', en: 'Mobile, AI & DevOps' },
    items: [
      {
        name: 'Flutter',
        iconUrl: `${DEVICON}/flutter/flutter-original.svg`,
        fallbackIcon: Sparkles,
        level: 'intermediate',
        description: {
          pt: 'Framework mobile do TruckNav — uma base de código pra Android/iOS.',
          en: "TruckNav's mobile framework — one codebase for Android/iOS.",
        },
      },
      {
        name: 'Dart',
        iconUrl: `${DEVICON}/dart/dart-original.svg`,
        fallbackIcon: Sparkles,
        level: 'intermediate',
        description: {
          pt: 'Linguagem por trás do Flutter no TruckNav.',
          en: "The language behind Flutter in TruckNav.",
        },
      },
      {
        name: 'OpenAI',
        fallbackIcon: Sparkles,
        level: 'intermediate',
        description: {
          pt: 'LLMs por trás dos chatbots de WhatsApp que desenvolvi e vendi.',
          en: 'The LLMs behind the WhatsApp chatbots I built and sold.',
        },
      },
      {
        name: 'WhatsApp API',
        fallbackIcon: MessageCircle,
        level: 'intermediate',
        description: {
          pt: 'Canal de atendimento e prospecção automatizada nos chatbots comerciais.',
          en: 'The channel for support and automated outreach in my commercial chatbots.',
        },
      },
      {
        name: 'Docker',
        iconUrl: `${DEVICON}/docker/docker-original.svg`,
        fallbackIcon: Sparkles,
        level: 'intermediate',
        description: {
          pt: 'Containerização pra ambientes consistentes — usado no Breshopping.',
          en: 'Containerization for consistent environments — used in Breshopping.',
        },
      },
      {
        name: 'Tailwind',
        iconUrl: `${DEVICON}/tailwindcss/tailwindcss-original.svg`,
        fallbackIcon: Sparkles,
        level: 'advanced',
        description: {
          pt: 'Estilização de praticamente todas as interfaces que construo, incluindo este site.',
          en: 'Styling for nearly every interface I build, including this site.',
        },
      },
      {
        name: 'Git',
        iconUrl: `${DEVICON}/git/git-original.svg`,
        fallbackIcon: Sparkles,
        level: 'advanced',
        description: {
          pt: 'Versionamento e fluxo de trabalho do dia a dia, em todos os projetos.',
          en: 'Day-to-day versioning and workflow, across every project.',
        },
      },
      {
        name: 'GitHub',
        iconUrl: `${DEVICON}/github/github-original.svg`,
        fallbackIcon: Sparkles,
        level: 'advanced',
        description: {
          pt: 'Onde vivem meus repositórios — do open source ao workflow de CI/CD.',
          en: 'Where my repositories live — from open source to CI/CD workflows.',
        },
      },
    ],
  },
]

const levelStyle: Record<Level, string> = {
  advanced: 'border-accent-cyan/40 text-accent-cyan bg-accent-cyan/10',
  intermediate: 'border-accent-green/40 text-accent-green bg-accent-green/10',
}

const levelLabel: Record<Lang, Record<Level, string>> = {
  pt: { advanced: 'Avançado', intermediate: 'Intermediário' },
  en: { advanced: 'Advanced', intermediate: 'Intermediate' },
}

const radarData: Record<Lang, { subject: string; level: number }[]> = {
  pt: [
    { subject: 'Frontend/Web', level: 5 },
    { subject: 'Backend/APIs', level: 5 },
    { subject: 'Mobile', level: 4 },
    { subject: 'Cloud & DevOps', level: 3 },
    { subject: 'IA & Automação', level: 4 },
    { subject: 'Qualidade & Testes', level: 4 },
    { subject: 'Dados & BI', level: 3 },
    { subject: 'Gestão & Liderança', level: 4 },
  ],
  en: [
    { subject: 'Frontend/Web', level: 5 },
    { subject: 'Backend/APIs', level: 5 },
    { subject: 'Mobile', level: 4 },
    { subject: 'Cloud & DevOps', level: 3 },
    { subject: 'AI & Automation', level: 4 },
    { subject: 'QA & Testing', level: 4 },
    { subject: 'Data & BI', level: 3 },
    { subject: 'Leadership', level: 4 },
  ],
}

const softSkills: Record<Lang, { name: string; level: number }[]> = {
  pt: [
    { name: 'Ownership de ponta a ponta', level: 5 },
    { name: 'Autonomia e aprendizado rápido', level: 5 },
    { name: 'Liderança técnica e coordenação de equipe', level: 4 },
    { name: 'Comunicação técnico ↔ negócio', level: 4 },
    { name: 'Resolução de problemas sob pressão', level: 4 },
    { name: 'Melhoria contínua (Lean / Six Sigma)', level: 4 },
  ],
  en: [
    { name: 'End-to-end ownership', level: 5 },
    { name: 'Autonomy and fast learning', level: 5 },
    { name: 'Technical leadership and team coordination', level: 4 },
    { name: 'Tech ↔ business communication', level: 4 },
    { name: 'Problem-solving under pressure', level: 4 },
    { name: 'Continuous improvement (Lean / Six Sigma)', level: 4 },
  ],
}

const copy = {
  pt: {
    eyebrow: 'Stack',
    heading: 'Ferramentas do dia a dia',
    description:
      'O núcleo é TypeScript e Next.js — com Python, Flutter e IA quando o problema pede. Clique em cada ferramenta pra ver nível e contexto de uso.',
    overview: 'Visão geral',
    skillsByArea: 'Skills por área',
    beyondCode: 'Além do código',
    softSkills: 'Soft skills',
    close: 'Fechar',
  },
  en: {
    eyebrow: 'Stack',
    heading: 'Everyday tools',
    description:
      "TypeScript and Next.js are the core — with Python, Flutter, and AI when the problem calls for it. Click any tool to see my level and how I use it.",
    overview: 'Overview',
    skillsByArea: 'Skills by area',
    beyondCode: 'Beyond the code',
    softSkills: 'Soft skills',
    close: 'Close',
  },
}

function TechIcon({ tech }: { tech: Tech }) {
  const [failed, setFailed] = useState(false)
  const FallbackIcon = tech.fallbackIcon

  if (!tech.iconUrl || failed) {
    return <FallbackIcon className="h-8 w-8 text-accent-cyan/70" />
  }

  return (
    <img
      src={tech.iconUrl}
      alt={tech.name}
      className="h-8 w-8 object-contain"
      onError={() => setFailed(true)}
    />
  )
}

export default function Technologies() {
  const { lang } = useLanguage()
  const t = copy[lang]
  const [selected, setSelected] = useState<Tech | null>(null)

  return (
    <section id="tecnologias" className="py-24 px-6 lg:px-20 bg-dark-container/30">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-2xl"
        >
          <p className="mb-3 text-sm font-medium tracking-widest text-accent-cyan uppercase">
            {t.eyebrow}
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">{t.heading}</h2>
          <p className="text-white/55">{t.description}</p>
        </motion.div>

        <div className="space-y-10">
          {techGroups.map((group, gIndex) => (
            <div key={group.label.en}>
              <h3 className="mb-4 text-xs font-medium tracking-[0.18em] text-white/35 uppercase">
                {group.label[lang]}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {group.items.map((tech, index) => (
                  <motion.button
                    key={tech.name}
                    type="button"
                    onClick={() => setSelected(tech)}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: gIndex * 0.05 + index * 0.04 }}
                    className="flex flex-col items-center justify-center gap-3 border border-dark-border bg-dark-bg/50 px-3 py-5 text-center transition-colors hover:border-accent-cyan/35 hover:bg-dark-bg/80 cursor-pointer"
                  >
                    <TechIcon tech={tech} />
                    <p className="text-xs sm:text-sm font-medium text-white/75">{tech.name}</p>
                    <span
                      className={`border px-2 py-0.5 text-[10px] font-medium ${levelStyle[tech.level]}`}
                    >
                      {levelLabel[lang][tech.level]}
                    </span>
                  </motion.button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 grid lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="mb-2 text-sm font-medium tracking-widest text-accent-cyan uppercase">
              {t.overview}
            </p>
            <h3 className="font-display text-2xl font-bold mb-4">{t.skillsByArea}</h3>
            <div className="h-[320px] w-full border border-dark-border bg-dark-bg/40 p-2">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData[lang]}>
                  <PolarGrid stroke="rgba(255,255,255,0.1)" />
                  <PolarAngleAxis
                    dataKey="subject"
                    tick={{ fill: 'rgba(255,255,255,0.55)', fontSize: 11 }}
                  />
                  <PolarRadiusAxis domain={[0, 5]} tick={false} axisLine={false} />
                  <Radar
                    dataKey="level"
                    stroke="#00D9FF"
                    fill="#00D9FF"
                    fillOpacity={0.25}
                    strokeWidth={2}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="mb-2 text-sm font-medium tracking-widest text-accent-cyan uppercase">
              {t.beyondCode}
            </p>
            <h3 className="font-display text-2xl font-bold mb-4">{t.softSkills}</h3>
            <div className="space-y-3">
              {softSkills[lang].map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: index * 0.05 }}
                  className="flex items-center justify-between gap-4 border border-dark-border bg-dark-bg/40 px-4 py-3 transition-colors hover:border-accent-cyan/35"
                >
                  <p className="text-sm text-white/75">{skill.name}</p>
                  <div className="flex shrink-0 gap-0.5">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i <= skill.level ? 'fill-accent-cyan text-accent-cyan' : 'text-white/15'
                        }`}
                      />
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 px-6"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-sm border border-dark-border bg-dark-container p-7"
            >
              <button
                onClick={() => setSelected(null)}
                aria-label={t.close}
                className="absolute right-4 top-4 text-white/40 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center border border-dark-border bg-dark-bg/60">
                  <TechIcon tech={selected} />
                </div>
                <div>
                  <h4 className="font-display text-lg font-bold text-white">{selected.name}</h4>
                  <span
                    className={`inline-block border px-2 py-0.5 text-[11px] font-medium ${levelStyle[selected.level]}`}
                  >
                    {levelLabel[lang][selected.level]}
                  </span>
                </div>
              </div>

              <p className="text-sm text-white/65 leading-relaxed">{selected.description[lang]}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
