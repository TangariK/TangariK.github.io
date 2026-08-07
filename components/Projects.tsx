'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Github, Lock, UserRound, Briefcase, Calendar } from 'lucide-react'
import { useLanguage, type Lang } from '@/contexts/LanguageContext'

type ProjectStatus = 'live' | 'wip' | 'draft' | 'opensource'

interface Project {
  id: number
  title: string
  tagline: Record<Lang, string>
  description: Record<Lang, string>
  technologies: string[]
  role: Record<Lang, string>
  category: Record<Lang, string>
  period: Record<Lang, string>
  githubUrl?: string
  demoUrl?: string
  status: ProjectStatus
  accent: string
}

const statusLabel: Record<Lang, Record<ProjectStatus, string>> = {
  pt: {
    live: 'No ar',
    wip: 'Em desenvolvimento',
    draft: 'Rascunho',
    opensource: 'Open source',
  },
  en: {
    live: 'Live',
    wip: 'In development',
    draft: 'Draft',
    opensource: 'Open source',
  },
}

const statusClass: Record<ProjectStatus, string> = {
  live: 'bg-accent-green/15 text-accent-green border-accent-green/30',
  wip: 'bg-amber-400/15 text-amber-300 border-amber-400/30',
  draft: 'bg-white/10 text-white/60 border-white/15',
  opensource: 'bg-accent-cyan/15 text-accent-cyan border-accent-cyan/30',
}

const projects: Project[] = [
  {
    id: 1,
    title: 'SítioFácil',
    tagline: {
      pt: 'Marketplace de sítios e espaços de lazer',
      en: 'Marketplace for countryside venues and leisure spaces',
    },
    description: {
      pt: 'Plataforma completa de anúncios e reservas, já em produção. Full-stack com TypeScript, foco em busca, filtros e experiência de locação sem comissão.',
      en: 'A complete listings-and-booking platform, already in production. Full-stack with TypeScript, focused on search, filters, and a commission-free rental experience.',
    },
    technologies: ['TypeScript', 'Next.js', 'Full-stack'],
    role: { pt: 'Co-founder & CTO', en: 'Co-founder & CTO' },
    category: { pt: 'Marketplace · PropTech', en: 'Marketplace · PropTech' },
    period: { pt: '2026 — atual', en: '2026 — present' },
    demoUrl: 'https://www.sitiofacil.com.br/',
    status: 'live',
    accent: 'from-emerald-500/40 to-cyan-500/20',
  },
  {
    id: 2,
    title: 'Breshopping',
    tagline: { pt: 'SaaS multi-tenant para brechós', en: 'Multi-tenant SaaS for thrift stores' },
    description: {
      pt: 'Open source para inventário de peças únicas: onboarding por tenant, catálogo, filtros e histórico de preços. Next.js, PostgreSQL, JWT em cookie httpOnly, Zod e Docker.',
      en: 'Open source for one-of-a-kind inventory: per-tenant onboarding, catalog, filters, and price history. Next.js, PostgreSQL, httpOnly-cookie JWT, Zod, and Docker.',
    },
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'JWT', 'Docker', 'Zod'],
    role: { pt: 'Full-stack (autoria própria)', en: 'Full-stack (own product)' },
    category: { pt: 'SaaS · Open source', en: 'SaaS · Open source' },
    period: { pt: 'Mar 2026 — atual', en: 'Mar 2026 — present' },
    githubUrl: 'https://github.com/TangariK/breshopping',
    status: 'opensource',
    accent: 'from-cyan-500/40 to-teal-500/20',
  },
  {
    id: 3,
    title: 'Gestor Chef (MkSystem)',
    tagline: { pt: 'Gestão para docerias e padarias', en: 'Management for bakeries and dessert shops' },
    description: {
      pt: 'SaaS de estoque, vendas multi-canal, receitas com consumo de insumos e dashboard financeiro. Site de vendas customizável no plano premium.',
      en: 'SaaS for inventory, multi-channel sales, recipes with ingredient consumption, and a financial dashboard. Customizable storefront on the premium plan.',
    },
    technologies: ['Next.js', 'TypeScript', 'Supabase'],
    role: { pt: 'Full-stack', en: 'Full-stack' },
    category: { pt: 'SaaS · Food service', en: 'SaaS · Food service' },
    period: { pt: '2026', en: '2026' },
    demoUrl: 'https://mk-system.vercel.app/',
    status: 'wip',
    accent: 'from-rose-500/30 to-orange-400/20',
  },
  {
    id: 4,
    title: 'Utilities Financeiras',
    tagline: { pt: 'Consolidador de finanças pessoais', en: 'Personal finance consolidator' },
    description: {
      pt: 'Painel para organizar investimentos e utilities financeiras. Next.js, TypeScript e PostgreSQL/Neon — ainda em evolução.',
      en: 'A dashboard to organize investments and personal finances. Next.js, TypeScript, and PostgreSQL/Neon — still evolving.',
    },
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Neon'],
    role: { pt: 'Full-stack', en: 'Full-stack' },
    category: { pt: 'Fintech pessoal · Dashboard', en: 'Personal fintech · Dashboard' },
    period: { pt: '2026', en: '2026' },
    demoUrl: 'https://utilitiesfinanceiras.kauatangari2.workers.dev/dashboard',
    status: 'wip',
    accent: 'from-blue-500/35 to-cyan-400/20',
  },
  {
    id: 5,
    title: 'TruckNav',
    tagline: { pt: 'App de navegação para caminhoneiros', en: 'Navigation app for truck drivers' },
    description: {
      pt: 'Front em Flutter/Dart e backend em Python. Produto em validação — ainda não 100% funcional, mas já com demo navegável.',
      en: 'Flutter/Dart frontend with a Python backend. Still validating the product — not 100% functional yet, but already has a browsable demo.',
    },
    technologies: ['Flutter', 'Dart', 'Python'],
    role: { pt: 'Tech Lead', en: 'Tech Lead' },
    category: { pt: 'Mobilidade · Logística', en: 'Mobility · Logistics' },
    period: { pt: 'Jul 2025 — atual', en: 'Jul 2025 — present' },
    demoUrl: 'https://trucknav-frontend.trucknav-app.workers.dev',
    status: 'wip',
    accent: 'from-orange-500/35 to-yellow-500/15',
  },
  {
    id: 6,
    title: 'Abolivion',
    tagline: { pt: 'Roguelite top-down no navegador', en: 'Top-down roguelite in the browser' },
    description: {
      pt: 'Jogo HTML5 jogável no Game Jolt. Phaser 3 + TypeScript + Vite, arte geométrica em runtime, upgrades, amuletos e progressão permanente.',
      en: 'An HTML5 game playable on Game Jolt. Phaser 3 + TypeScript + Vite, runtime geometric art, upgrades, charms, and permanent progression.',
    },
    technologies: ['Phaser 3', 'TypeScript', 'Vite'],
    role: { pt: 'Full-stack & Game dev', en: 'Full-stack & Game dev' },
    category: { pt: 'Jogo', en: 'Game' },
    period: { pt: 'Jul 2026 — atual', en: 'Jul 2026 — present' },
    githubUrl: 'https://github.com/TangariK/Abolivion',
    demoUrl: 'https://gamejolt.com/games/abolivion/1086828',
    status: 'live',
    accent: 'from-violet-500/30 to-fuchsia-400/15',
  },
  {
    id: 7,
    title: 'PRISMA',
    tagline: { pt: 'Organização para quem empreende', en: 'Organization for entrepreneurs' },
    description: {
      pt: 'Frontend do sistema empreendedor — autenticação e base de gestão. Ainda em fase de rascunho/MVP.',
      en: 'The frontend of an entrepreneurship system — authentication and a management foundation. Still in draft/MVP stage.',
    },
    technologies: ['TypeScript', 'Next.js'],
    role: { pt: 'Coordenador de Frontend', en: 'Frontend Coordinator' },
    category: { pt: 'Produto · Inovação', en: 'Product · Innovation' },
    period: { pt: 'Jan 2026 — atual', en: 'Jan 2026 — present' },
    demoUrl: 'https://prisma-frontend-rust.vercel.app/login',
    status: 'draft',
    accent: 'from-slate-400/25 to-cyan-500/15',
  },
]

const copy = {
  pt: {
    eyebrow: 'Projetos',
    heading: 'Produtos que construí de ponta a ponta',
    description:
      'Demos ao vivo quando disponíveis. Repositórios públicos quando o código é open source — o restante permanece privado por IP de cliente ou produto.',
    repository: 'Repositório',
    privateRepo: 'Repo privado',
    viewDemo: 'Ver demo',
  },
  en: {
    eyebrow: 'Projects',
    heading: 'Products I built end to end',
    description:
      "Live demos when available. Public repos when the code is open source — the rest stays private for client or product IP.",
    repository: 'Repository',
    privateRepo: 'Private repo',
    viewDemo: 'View demo',
  },
}

export default function Projects() {
  const { lang } = useLanguage()
  const t = copy[lang]

  return (
    <section id="projetos" className="relative py-24 px-6 lg:px-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(0,217,255,0.06),_transparent_55%)]" />
      <div className="container relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-2xl"
        >
          <p className="mb-3 text-sm font-medium tracking-widest text-accent-cyan uppercase">
            {t.eyebrow}
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">{t.heading}</h2>
          <p className="text-white/55 leading-relaxed">{t.description}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              className="group relative overflow-hidden border border-dark-border bg-dark-container/80 backdrop-blur-sm transition-colors hover:border-accent-cyan/40"
            >
              <div
                className={`h-1.5 w-full bg-gradient-to-r ${project.accent}`}
              />
              <div className="p-7 space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-white group-hover:text-accent-cyan transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm text-white/45">{project.tagline[lang]}</p>
                  </div>
                  <span
                    className={`shrink-0 border px-2.5 py-1 text-[11px] font-medium tracking-wide ${statusClass[project.status]}`}
                  >
                    {statusLabel[lang][project.status]}
                  </span>
                </div>

                <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-white/45">
                  <span className="inline-flex items-center gap-1.5">
                    <UserRound className="h-3.5 w-3.5 text-accent-cyan/70" />
                    {project.role[lang]}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Briefcase className="h-3.5 w-3.5 text-accent-cyan/70" />
                    {project.category[lang]}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-accent-cyan/70" />
                    {project.period[lang]}
                  </span>
                </div>

                <p className="text-sm text-white/65 leading-relaxed">
                  {project.description[lang]}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="border border-dark-border bg-dark-bg/80 px-2.5 py-1 text-xs text-white/60"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-dark-border">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-accent-cyan transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      {t.repository}
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 text-sm text-white/35">
                      <Lock className="w-3.5 h-3.5" />
                      {t.privateRepo}
                    </span>
                  )}

                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-auto inline-flex items-center gap-2 bg-accent-cyan px-4 py-2 text-sm font-semibold text-dark-bg transition-opacity hover:opacity-90"
                    >
                      {t.viewDemo}
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
