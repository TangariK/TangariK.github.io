'use client'

import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Download } from 'lucide-react'

const socialLinks = [
  {
    name: 'GitHub',
    url: 'https://github.com/TangariK',
    icon: Github,
    handle: '@TangariK',
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/kau%C3%A3-tangari-5b94021b3/',
    icon: Linkedin,
    handle: 'Kauã Tangari',
  },
  {
    name: 'E-mail',
    url: 'mailto:kauatangari2@gmail.com',
    icon: Mail,
    handle: 'kauatangari2@gmail.com',
  },
]

export default function Contact() {
  return (
    <section id="contato" className="relative py-24 px-6 lg:px-20 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(0,217,255,0.08),_transparent_55%)]" />
      <div className="container relative mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 max-w-2xl"
        >
          <p className="mb-3 text-sm font-medium tracking-widest text-accent-cyan uppercase">
            Contato
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Vamos conversar
          </h2>
          <p className="text-white/55 leading-relaxed">
            Aberto a projetos, colaborações e oportunidades — fintech, SaaS,
            automações com IA ou o próximo produto que você quer tirar do papel.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-4 mb-10">
          {socialLinks.map((link, index) => {
            const Icon = link.icon
            return (
              <motion.a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="group border border-dark-border bg-dark-container/70 p-6 transition-colors hover:border-accent-cyan/40"
              >
                <Icon className="mb-4 h-5 w-5 text-accent-cyan" />
                <p className="font-display font-semibold text-white group-hover:text-accent-cyan transition-colors">
                  {link.name}
                </p>
                <p className="mt-1 text-sm text-white/45 break-all">{link.handle}</p>
              </motion.a>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row sm:items-center gap-4 border border-dark-border bg-dark-container/50 p-6"
        >
          <div className="flex-1">
            <h3 className="font-display font-semibold text-white mb-1">Currículo</h3>
            <p className="text-sm text-white/45">
              Experiência e formação no LinkedIn — ou peça o PDF por e-mail/WhatsApp.
            </p>
          </div>
          <a
            href="https://www.linkedin.com/in/kau%C3%A3-tangari-5b94021b3/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-accent-cyan px-6 py-3 text-sm font-semibold text-dark-bg transition-opacity hover:opacity-90"
          >
            <Download className="w-4 h-4" />
            Abrir LinkedIn
          </a>
        </motion.div>

        <footer className="mt-16 pt-8 border-t border-dark-border text-center">
          <p className="text-white/35 text-sm">
            © {new Date().getFullYear()} Kauã Tangari · Next.js · Tailwind · Framer Motion
          </p>
        </footer>
      </div>
    </section>
  )
}
