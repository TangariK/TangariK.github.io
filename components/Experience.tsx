'use client'

import { motion } from 'framer-motion'
import { useLanguage, type Lang } from '@/contexts/LanguageContext'

interface ExperienceItem {
  title: string
  role: Record<Lang, string>
  period: Record<Lang, string>
  description: Record<Lang, string>
}

const experiences: ExperienceItem[] = [
  {
    title: 'Ether Exchange',
    role: {
      pt: 'Gestor de Qualidade & Support/Testing Lead · Fintech / Crypto Banking',
      en: 'Quality Manager & Support/Testing Lead · Fintech / Crypto Banking',
    },
    period: { pt: 'Jun 2026 — atual', en: 'Jun 2026 — present' },
    description: {
      pt: 'Lidero a área de Qualidade e a transição do time de Support & Testing: padrões de qualidade, estratégias de teste e critérios de aceite para fluxos financeiros críticos. Investigo, reproduzo e priorizo bugs, faço correções de frontend e revisão de código de backend — reduzindo o ciclo descoberta → correção em produção.',
      en: 'I lead the Quality area and the transition of the Support & Testing team: quality standards, test strategies, and acceptance criteria for critical financial flows. I investigate, reproduce, and prioritize bugs, handle frontend fixes and backend code review — shortening the discovery-to-production-fix cycle.',
    },
  },
  {
    title: 'Sítio Fácil',
    role: {
      pt: 'Co-founder, CTO & Full Stack/Mobile Developer · Marketplace / PropTech',
      en: 'Co-founder, CTO & Full Stack/Mobile Developer · Marketplace / PropTech',
    },
    period: { pt: 'Jun 2026 — atual', en: 'Jun 2026 — present' },
    description: {
      pt: 'Responsável completo pela tecnologia da empresa: produto web, app mobile, integrações, arquitetura e evolução contínua. Next.js, TypeScript, PostgreSQL/Neon, Prisma, Stripe, Cloudflare R2, Redis e Capacitor (Android) — jornada do usuário, pagamentos/assinaturas, mídia e calendário.',
      en: "Fully responsible for the company's technology: web product, mobile app, integrations, architecture, and continuous evolution. Next.js, TypeScript, PostgreSQL/Neon, Prisma, Stripe, Cloudflare R2, Redis, and Capacitor (Android) — user journey, payments/subscriptions, media, and calendar.",
    },
  },
  {
    title: 'Ether Exchange',
    role: {
      pt: 'Front-End Developer · Fintech / Crypto Banking',
      en: 'Front-End Developer · Fintech / Crypto Banking',
    },
    period: { pt: 'Mai 2026 — atual', en: 'May 2026 — present' },
    description: {
      pt: 'Desenvolvo e mantenho UIs de banking cripto com Next.js e TypeScript. Participo da feature internacional Comex com fluxos blockchain/smart contracts, implemento testes automatizados (Cypress) e resolvo incidentes de produção sob requisitos de segurança e confidencialidade.',
      en: 'I build and maintain crypto banking UIs with Next.js and TypeScript. I take part in the international Comex feature with blockchain/smart-contract flows, implement automated tests (Cypress), and resolve production incidents under strict security and confidentiality requirements.',
    },
  },
  {
    title: 'TruckNav (Ânima Hub)',
    role: {
      pt: 'Tech Lead & Full Stack Developer · Mobilidade / Logística',
      en: 'Tech Lead & Full Stack Developer · Mobility / Logistics',
    },
    period: { pt: 'Jul 2025 — atual', en: 'Jul 2025 — present' },
    description: {
      pt: 'Tech Leader e líder de equipe: defino direção técnica, coordeno entregas e atuo hands-on como full stack. Frontend mobile/web em Flutter/Dart (mapas, rotas, frota, alertas comunitários) e backend em Python FastAPI + PostgreSQL, com arquitetura em camadas.',
      en: 'Tech lead and team lead: I set technical direction, coordinate delivery, and work hands-on as a full-stack developer. Mobile/web frontend in Flutter/Dart (maps, routes, fleet, community alerts) and a Python FastAPI + PostgreSQL backend with a layered architecture.',
    },
  },
  {
    title: 'Prisma (Ânima)',
    role: {
      pt: 'Coordenador de Frontend & Desenvolvedor Responsável · Produto / Inovação',
      en: 'Frontend Coordinator & Lead Developer · Product / Innovation',
    },
    period: { pt: 'Jan 2026 — atual', en: 'Jan 2026 — present' },
    description: {
      pt: 'Desenvolvedor responsável pelo frontend e coordenador da equipe, com propriedade intelectual do produto. Conduzo a evolução da interface do sistema empreendedor e a integração com o ecossistema de risco/ML (Spark: Python, FastAPI, scikit-learn).',
      en: "Developer responsible for the frontend and team coordinator, with IP ownership of the product. I drive the evolution of the entrepreneurship system's interface and its integration with the risk/ML ecosystem (Spark: Python, FastAPI, scikit-learn).",
    },
  },
  {
    title: 'Kia',
    role: {
      pt: 'Desenvolvedor Full Stack · Produto vendido — IA / ML tooling',
      en: 'Full Stack Developer · Sold product — AI / ML tooling',
    },
    period: { pt: 'Fev 2026 — Jun 2026', en: 'Feb 2026 — Jun 2026' },
    description: {
      pt: 'Projetei, desenvolvi e vendi a plataforma Kia para treinamento e experimentação de modelos de IA — ciclo de cerca de 5 meses, com entrega completa de produto, integração e transferência ao cliente.',
      en: 'I designed, built, and sold the Kia platform for training and experimenting with AI models — a ~5-month cycle, with full delivery of the product, integration, and handover to the client.',
    },
  },
  {
    title: 'Ether Exchange',
    role: {
      pt: 'QA Tester · Fintech / Crypto Banking',
      en: 'QA Tester · Fintech / Crypto Banking',
    },
    period: { pt: 'Mar 2026 — Mai 2026', en: 'Mar 2026 — May 2026' },
    description: {
      pt: 'Planejei e executei testes E2E/funcionais em fluxos críticos de transações financeiras e criptoativos. Colaborei com o time de desenvolvimento na identificação de falhas e liberação production-ready — a base da minha evolução para full stack e liderança de qualidade.',
      en: 'I planned and executed E2E/functional tests on critical flows for financial transactions and crypto assets. I worked with the development team to identify issues and ship production-ready releases — the foundation for my growth into full-stack development and quality leadership.',
    },
  },
  {
    title: 'Aero Engenharia',
    role: {
      pt: 'Assistente de P&D · Geoanalytics / Engenharia',
      en: 'R&D Assistant · Geoanalytics / Engineering',
    },
    period: { pt: 'Set 2025 — Mar 2026', en: 'Sep 2025 — Mar 2026' },
    description: {
      pt: 'ERP interno para operações: automação de processos com ~40% menos tempo na liberação de relatórios. Stack PHP, Next.js, NestJS e MariaDB/PostgreSQL, com redução de custo operacional de 20–60%. Dashboard analítico de falhas em tempo real (~70% menos erros) e testes Cypress preditivos.',
      en: 'Internal ERP for operations: process automation cutting report turnaround time by ~40%. PHP, Next.js, NestJS, and MariaDB/PostgreSQL, reducing operational costs by 20–60%. Real-time failure-analytics dashboard (~70% fewer errors) and predictive Cypress tests.',
    },
  },
  {
    title: 'Aero Engenharia',
    role: {
      pt: 'Auxiliar de Dados · Geoanalytics / Engenharia',
      en: 'Data Assistant · Geoanalytics / Engineering',
    },
    period: { pt: 'Fev 2025 — Set 2025', en: 'Feb 2025 — Sep 2025' },
    description: {
      pt: 'Plataforma de inventário (Adianti + MariaDB) e dashboards (Next.js + NestJS em Koyeb). Automações em Python e Batch para eliminar trabalho manual repetitivo.',
      en: 'Inventory platform (Adianti + MariaDB) and dashboards (Next.js + NestJS on Koyeb). Python and Batch automations to eliminate repetitive manual work.',
    },
  },
  {
    title: 'OBDC Painéis Elétricos',
    role: {
      pt: 'Estagiário em Automação Industrial',
      en: 'Industrial Automation Intern',
    },
    period: { pt: 'Jan 2024 — Jan 2025', en: 'Jan 2024 — Jan 2025' },
    description: {
      pt: 'Programação de CLPs (Ladder, ST, SFC, FBD), montagem de circuitos elétricos e código em C++. Elaboração de planilhas automatizadas em Excel para estoque, catálogo e organização operacional — a origem do meu mindset de automação.',
      en: 'PLC programming (Ladder, ST, SFC, FBD), electrical circuit assembly, and C++ code. Built automated Excel spreadsheets for inventory, catalog, and operations — where my automation mindset started.',
    },
  },
  {
    title: 'Freelance',
    role: {
      pt: 'Desenvolvedor Full Stack',
      en: 'Full Stack Developer',
    },
    period: { pt: 'Out 2023 — atual', en: 'Oct 2023 — present' },
    description: {
      pt: 'Entrega comercial de landing pages de alta performance (PageSpeed 90+), automações e consultoria técnica em blockchain/tokenização. Desenvolvi e vendi produtos sob demanda — incluindo chatbots de WhatsApp com IA (OpenAI + Supabase) para atendimento e primeiro contato de vendas — usando Claude Code para acelerar entrega com qualidade controlada.',
      en: 'Commercial delivery of high-performance landing pages (PageSpeed 90+), automations, and technical consulting in blockchain/tokenization. I built and sold on-demand products — including AI-powered WhatsApp chatbots (OpenAI + Supabase) for support and first-contact sales — using Claude Code to speed up delivery without sacrificing quality.',
    },
  },
  {
    title: 'WRL Mtech e sites relacionados',
    role: {
      pt: 'Desenvolvedor Web (HTML / WordPress)',
      en: 'Web Developer (HTML / WordPress)',
    },
    period: { pt: 'Jan 2022 — Nov 2022', en: 'Jan 2022 — Nov 2022' },
    description: {
      pt: 'Desenvolvimento e manutenção de páginas e blog em WordPress hospedado na Hostinger — HTML, CSS e PHP, com edição de conteúdo e manutenção contínua. O ponto de partida da minha carreira em desenvolvimento web.',
      en: 'Built and maintained pages and a blog in WordPress hosted on Hostinger — HTML, CSS, and PHP, with content editing and ongoing maintenance. The starting point of my web development career.',
    },
  },
]

const copy = {
  pt: {
    eyebrow: 'Experiência',
    heading: 'Onde apliquei o craft',
    description:
      'Fintech, startups, engenharia e automações com IA — de estagiário de automação industrial a Tech Lead, Coordenador e Co-founder/CTO. Sempre com responsabilidade de produto e de time, não só de feature.',
  },
  en: {
    eyebrow: 'Experience',
    heading: 'Where I applied the craft',
    description:
      'Fintech, startups, engineering, and AI automation — from industrial automation intern to Tech Lead, Coordinator, and Co-founder/CTO. Always with ownership of product and team, not just features.',
  },
}

export default function Experience() {
  const { lang } = useLanguage()
  const t = copy[lang]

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
            {t.eyebrow}
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">{t.heading}</h2>
          <p className="text-white/55 leading-relaxed">{t.description}</p>
        </motion.div>

        <div className="relative space-y-0">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-accent-cyan/50 via-white/10 to-transparent md:left-4" />
          {experiences.map((item, index) => (
            <motion.div
              key={`${item.title}-${item.period.en}`}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="group relative pl-8 md:pl-14 py-6 border-b border-dark-border last:border-0 transition-colors hover:bg-white/[0.03]"
            >
              <div className="absolute left-[-4px] md:left-[12px] top-8 h-2.5 w-2.5 rounded-full bg-accent-cyan shadow-[0_0_12px_rgba(0,217,255,0.6)] transition-transform group-hover:scale-125" />
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                <h3 className="font-display text-xl font-bold text-white transition-colors group-hover:text-accent-cyan">
                  {item.title}
                </h3>
                <span className="text-xs tracking-wide text-accent-cyan/80 uppercase">
                  {item.period[lang]}
                </span>
              </div>
              <p className="text-sm text-white/45 mb-3">{item.role[lang]}</p>
              <p className="text-sm text-white/65 leading-relaxed max-w-3xl">
                {item.description[lang]}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
