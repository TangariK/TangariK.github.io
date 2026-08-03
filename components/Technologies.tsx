'use client'

import { motion } from 'framer-motion'

const techGroups = [
  {
    label: 'Principal',
    items: [
      { name: 'TypeScript' },
      { name: 'Next.js' },
      { name: 'React' },
      { name: 'Node.js' },
      { name: 'Python' },
      { name: 'JavaScript' },
    ],
  },
  {
    label: 'Dados & backend',
    items: [
      { name: 'PostgreSQL' },
      { name: 'MySQL' },
      { name: 'Supabase' },
      { name: 'Neon' },
      { name: 'Prisma / SQL' },
      { name: 'JWT · Zod' },
    ],
  },
  {
    label: 'Mobile, IA & DevOps',
    items: [
      { name: 'Flutter / Dart' },
      { name: 'OpenAI' },
      { name: 'WhatsApp API' },
      { name: 'Docker' },
      { name: 'Tailwind' },
      { name: 'Git / GitHub' },
    ],
  },
]

export default function Technologies() {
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
            Stack
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Ferramentas do dia a dia
          </h2>
          <p className="text-white/55">
            O núcleo é TypeScript e Next.js — com Python, Flutter e IA quando o
            problema pede.
          </p>
        </motion.div>

        <div className="space-y-10">
          {techGroups.map((group, gIndex) => (
            <div key={group.label}>
              <h3 className="mb-4 text-xs font-medium tracking-[0.18em] text-white/35 uppercase">
                {group.label}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {group.items.map((tech, index) => (
                  <motion.div
                    key={tech.name}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: gIndex * 0.05 + index * 0.04 }}
                    className="flex flex-col items-center justify-center gap-3 border border-dark-border bg-dark-bg/50 px-3 py-5 text-center transition-colors hover:border-accent-cyan/35"
                  >
                    <div className="h-1.5 w-8 rounded-full bg-accent-cyan/40" />
                    <p className="text-xs sm:text-sm font-medium text-white/75">
                      {tech.name}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
