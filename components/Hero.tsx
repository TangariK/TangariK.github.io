'use client'

import { motion } from 'framer-motion'
import { Download, ArrowRight } from 'lucide-react'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center px-6 lg:px-20 py-32 overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,_rgba(0,217,255,0.14),_transparent_65%)] blur-2xl" />
        <div className="absolute bottom-0 right-0 h-[360px] w-[480px] bg-[radial-gradient(circle,_rgba(16,185,129,0.08),_transparent_70%)]" />
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />
      </div>

      <div className="container relative mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="space-y-8"
        >
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-sm font-medium tracking-[0.2em] text-accent-cyan uppercase"
          >
            Contagem, Brasil · Full-stack
          </motion.p>

          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tight">
            Kauã{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan to-emerald-300">
              Tangari
            </span>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl space-y-4"
          >
            <p className="font-display text-xl md:text-2xl text-white/80 font-medium">
              Full-stack em fintech, SaaS e automações com IA
            </p>
            <p className="text-base md:text-lg text-white/50 leading-relaxed">
              Construo produtos de ponta a ponta — schema, API e interface —
              com TypeScript, Next.js e Node. Hoje em produção na{' '}
              <span className="text-white/75">Ether Exchange</span>, com
              background em automação e startups.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/40"
          >
            <span>TypeScript · Next.js</span>
            <span className="text-accent-cyan/60">/</span>
            <span>Python · Flutter</span>
            <span className="text-accent-cyan/60">/</span>
            <span>OpenAI · WhatsApp</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-4"
          >
            <a
              href="#projetos"
              className="group inline-flex items-center gap-2 px-8 py-4 bg-accent-cyan text-dark-bg font-semibold transition-opacity hover:opacity-90"
            >
              Ver projetos
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href="https://www.linkedin.com/in/kau%C3%A3-tangari-5b94021b3/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 border border-dark-border bg-dark-container/60 text-white font-semibold transition-colors hover:border-accent-cyan/40"
            >
              <Download className="w-4 h-4" />
              Ver LinkedIn
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
