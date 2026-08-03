'use client'

import { motion } from 'framer-motion'

const experiences = [
  {
    title: 'Ether Exchange',
    role: 'Full-stack · Fintech / Crypto',
    period: 'Atual',
    description:
      'Desenvolvimento e manutenção de sistemas em produção: web apps, APIs, superfícies admin/DEX e testes. TypeScript e Next.js no dia a dia de uma fintech.',
  },
  {
    title: 'Startups & produtos digitais',
    role: 'Full-stack · SaaS e marketplaces',
    period: 'Projetos',
    description:
      'Envolvido em startups e produtos como SítioFácil, TruckNav, PRISMA e Gestor Chef — do schema ao deploy, com ownership de ponta a ponta.',
  },
  {
    title: 'AeroEngenharia & KIA Enterprise',
    role: 'Sistemas internos e produtos',
    period: 'Colaborações',
    description:
      'Participação em desenvolvimento de sistemas e superfícies web para operações e vendas, com foco em organização, segurança e entrega contínua.',
  },
  {
    title: 'Chatbots com IA',
    role: 'WhatsApp · OpenAI · Supabase',
    period: 'Integrações',
    description:
      'Chatbots para responder mensagens e fazer o primeiro contato de vendas — automação de atendimento com IA generativa e APIs de messaging.',
  },
]

export default function Experience() {
  return (
    <section id="experiencia" className="py-24 px-6 lg:px-20 bg-dark-container/40">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-2xl"
        >
          <p className="mb-3 text-sm font-medium tracking-widest text-accent-cyan uppercase">
            Experiência
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Onde apliquei o craft
          </h2>
          <p className="text-white/55 leading-relaxed">
            Fintech, startups, engenharia e automações com IA — sempre com
            responsabilidade de produto, não só de feature.
          </p>
        </motion.div>

        <div className="relative space-y-0">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-accent-cyan/50 via-white/10 to-transparent md:left-4" />
          {experiences.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="relative pl-8 md:pl-14 py-6 border-b border-dark-border last:border-0"
            >
              <div className="absolute left-[-4px] md:left-[12px] top-8 h-2.5 w-2.5 rounded-full bg-accent-cyan shadow-[0_0_12px_rgba(0,217,255,0.6)]" />
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                <h3 className="font-display text-xl font-bold text-white">
                  {item.title}
                </h3>
                <span className="text-xs tracking-wide text-accent-cyan/80 uppercase">
                  {item.period}
                </span>
              </div>
              <p className="text-sm text-white/45 mb-3">{item.role}</p>
              <p className="text-sm text-white/65 leading-relaxed max-w-3xl">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
