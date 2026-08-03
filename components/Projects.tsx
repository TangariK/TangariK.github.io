'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Github, Lock } from 'lucide-react'

type ProjectStatus = 'live' | 'wip' | 'draft' | 'opensource'

interface Project {
  id: number
  title: string
  tagline: string
  description: string
  technologies: string[]
  githubUrl?: string
  demoUrl?: string
  status: ProjectStatus
  accent: string
}

const statusLabel: Record<ProjectStatus, string> = {
  live: 'No ar',
  wip: 'Em desenvolvimento',
  draft: 'Rascunho',
  opensource: 'Open source',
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
    tagline: 'Marketplace de sítios e espaços de lazer',
    description:
      'Plataforma completa de anúncios e reservas, já em produção. Full-stack com TypeScript, foco em busca, filtros e experiência de locação sem comissão.',
    technologies: ['TypeScript', 'Next.js', 'Full-stack'],
    demoUrl: 'https://www.sitiofacil.com.br/',
    status: 'live',
    accent: 'from-emerald-500/40 to-cyan-500/20',
  },
  {
    id: 2,
    title: 'Breshopping',
    tagline: 'SaaS multi-tenant para brechós',
    description:
      'Open source para inventário de peças únicas: onboarding por tenant, catálogo, filtros e histórico de preços. Next.js, PostgreSQL, JWT em cookie httpOnly, Zod e Docker.',
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'JWT', 'Docker', 'Zod'],
    githubUrl: 'https://github.com/TangariK/breshopping',
    status: 'opensource',
    accent: 'from-cyan-500/40 to-teal-500/20',
  },
  {
    id: 3,
    title: 'Gestor Chef (MkSystem)',
    tagline: 'Gestão para docerias e padarias',
    description:
      'SaaS de estoque, vendas multi-canal, receitas com consumo de insumos e dashboard financeiro. Site de vendas customizável no plano premium.',
    technologies: ['Next.js', 'TypeScript', 'Supabase'],
    demoUrl: 'https://mk-system.vercel.app/',
    status: 'wip',
    accent: 'from-rose-500/30 to-orange-400/20',
  },
  {
    id: 4,
    title: 'Utilities Financeiras',
    tagline: 'Consolidador de finanças pessoais',
    description:
      'Painel para organizar investimentos e utilities financeiras. Next.js, TypeScript e PostgreSQL/Neon — ainda em evolução.',
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Neon'],
    demoUrl: 'https://utilitiesfinanceiras.kauatangari2.workers.dev/dashboard',
    status: 'wip',
    accent: 'from-blue-500/35 to-cyan-400/20',
  },
  {
    id: 5,
    title: 'TruckNav',
    tagline: 'App de navegação para caminhoneiros',
    description:
      'Front em Flutter/Dart e backend em Python. Produto em validação — ainda não 100% funcional, mas já com demo navegável.',
    technologies: ['Flutter', 'Dart', 'Python'],
    demoUrl: 'https://trucknav-frontend.trucknav-app.workers.dev',
    status: 'wip',
    accent: 'from-orange-500/35 to-yellow-500/15',
  },
  {
    id: 6,
    title: 'Abolivion',
    tagline: 'Roguelite top-down no navegador',
    description:
      'Jogo HTML5 jogável no Game Jolt. Phaser 3 + TypeScript + Vite, arte geométrica em runtime, upgrades, amuletos e progressão permanente.',
    technologies: ['Phaser 3', 'TypeScript', 'Vite'],
    githubUrl: 'https://github.com/TangariK/Abolivion',
    demoUrl: 'https://gamejolt.com/games/abolivion/1086828',
    status: 'live',
    accent: 'from-violet-500/30 to-fuchsia-400/15',
  },
  {
    id: 7,
    title: 'PRISMA',
    tagline: 'Organização para quem empreende',
    description:
      'Frontend do sistema empreendedor — autenticação e base de gestão. Ainda em fase de rascunho/MVP.',
    technologies: ['TypeScript', 'Next.js'],
    demoUrl: 'https://prisma-frontend-rust.vercel.app/login',
    status: 'draft',
    accent: 'from-slate-400/25 to-cyan-500/15',
  },
]

export default function Projects() {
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
            Projetos
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Produtos que construí de ponta a ponta
          </h2>
          <p className="text-white/55 leading-relaxed">
            Demos ao vivo quando disponíveis. Repositórios públicos quando o código
            é open source — o restante permanece privado por IP de cliente ou produto.
          </p>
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
                    <p className="mt-1 text-sm text-white/45">{project.tagline}</p>
                  </div>
                  <span
                    className={`shrink-0 border px-2.5 py-1 text-[11px] font-medium tracking-wide ${statusClass[project.status]}`}
                  >
                    {statusLabel[project.status]}
                  </span>
                </div>

                <p className="text-sm text-white/65 leading-relaxed">
                  {project.description}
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
                      Repositório
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 text-sm text-white/35">
                      <Lock className="w-3.5 h-3.5" />
                      Repo privado
                    </span>
                  )}

                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-auto inline-flex items-center gap-2 bg-accent-cyan px-4 py-2 text-sm font-semibold text-dark-bg transition-opacity hover:opacity-90"
                    >
                      Ver demo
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
