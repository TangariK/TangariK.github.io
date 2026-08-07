'use client'

import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, FileText } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

const resumeDownloads = [
  { label: 'PT · PDF', href: '/resume/curriculo-pt.pdf' },
  { label: 'PT · Word', href: '/resume/curriculo-pt.docx' },
  { label: 'EN · PDF', href: '/resume/resume-en.pdf' },
  { label: 'EN · Word', href: '/resume/resume-en.docx' },
]

const socialLinks = {
  pt: [
    { name: 'GitHub', url: 'https://github.com/TangariK', icon: Github, handle: '@TangariK' },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/kau%C3%A3-tangari-5b94021b3/',
      icon: Linkedin,
      handle: 'Kauã Tangari',
    },
    { name: 'E-mail', url: 'mailto:kauatangari2@gmail.com', icon: Mail, handle: 'kauatangari2@gmail.com' },
  ],
  en: [
    { name: 'GitHub', url: 'https://github.com/TangariK', icon: Github, handle: '@TangariK' },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/kau%C3%A3-tangari-5b94021b3/',
      icon: Linkedin,
      handle: 'Kauã Tangari',
    },
    { name: 'Email', url: 'mailto:kauatangari2@gmail.com', icon: Mail, handle: 'kauatangari2@gmail.com' },
  ],
}

const copy = {
  pt: {
    eyebrow: 'Contato',
    heading: 'Vamos conversar',
    description:
      'Aberto a projetos, colaborações e oportunidades — fintech, SaaS, automações com IA ou o próximo produto que você quer tirar do papel.',
    resumeTitle: 'Currículo',
    resumeDescription: 'PT ou EN, PDF ou Word — ou veja o resumo direto no LinkedIn.',
    openLinkedin: 'Abrir LinkedIn',
    footer: `© ${new Date().getFullYear()} Kauã Tangari · Next.js · Tailwind · Framer Motion`,
  },
  en: {
    eyebrow: 'Contact',
    heading: "Let's talk",
    description:
      "Open to projects, collaborations, and opportunities — fintech, SaaS, AI automation, or the next product you want to bring to life.",
    resumeTitle: 'Resume',
    resumeDescription: 'PT or EN, PDF or Word — or check the summary straight on LinkedIn.',
    openLinkedin: 'Open LinkedIn',
    footer: `© ${new Date().getFullYear()} Kauã Tangari · Next.js · Tailwind · Framer Motion`,
  },
}

export default function Contact() {
  const { lang } = useLanguage()
  const t = copy[lang]
  const links = socialLinks[lang]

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
            {t.eyebrow}
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">{t.heading}</h2>
          <p className="text-white/55 leading-relaxed">{t.description}</p>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-4 mb-10">
          {links.map((link, index) => {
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
          className="border border-dark-border bg-dark-container/50 p-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-5">
            <div className="flex-1">
              <h3 className="font-display font-semibold text-white mb-1">{t.resumeTitle}</h3>
              <p className="text-sm text-white/45">{t.resumeDescription}</p>
            </div>
            <a
              href="https://www.linkedin.com/in/kau%C3%A3-tangari-5b94021b3/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-dark-border bg-dark-bg/60 px-5 py-2.5 text-sm text-white/70 transition-colors hover:border-accent-cyan/40 hover:text-accent-cyan"
            >
              <Linkedin className="w-4 h-4" />
              {t.openLinkedin}
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {resumeDownloads.map((item) => (
              <a
                key={item.label}
                href={item.href}
                download
                className="inline-flex items-center justify-center gap-2 bg-accent-cyan px-4 py-3 text-sm font-semibold text-dark-bg transition-opacity hover:opacity-90"
              >
                <FileText className="w-4 h-4" />
                {item.label}
              </a>
            ))}
          </div>
        </motion.div>

        <footer className="mt-16 pt-8 border-t border-dark-border text-center">
          <p className="text-white/35 text-sm">{t.footer}</p>
        </footer>
      </div>
    </section>
  )
}
