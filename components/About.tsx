'use client'

import { motion } from 'framer-motion'

const interests = [
  {
    title: 'Produto full-stack',
    text: 'Do banco à interface: contratos de API, auth bem feito e UX que alguém realmente usa.',
  },
  {
    title: 'Automação & IA',
    text: 'Chatbots, primeiro contato de vendas e fluxos que tiram trabalho repetitivo do caminho.',
  },
  {
    title: 'Arquitetura pragmática',
    text: 'Padrões quando pagam o custo; flexibilidade quando o domínio ou o prazo pedem.',
  },
  {
    title: 'Jogos & experiências',
    text: 'Roguelites e protótipos interativos — outro jeito de treinar loops, estado e polimento.',
  },
]

export default function About() {
  return (
    <section id="sobre" className="py-24 px-6 lg:px-20">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-2xl"
        >
          <p className="mb-3 text-sm font-medium tracking-widest text-accent-cyan uppercase">
            Sobre
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Quem sou além do código
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 space-y-5"
          >
            <p className="text-white/65 leading-relaxed text-base md:text-lg">
              Comecei em <strong className="text-white/90">automação</strong> e
              esse mindset ficou: código limpo, estrutura fácil de raciocinar e
              coisa rodando em produção. Hoje sou full-stack em{' '}
              <strong className="text-white/90">Contagem, Brasil</strong>,
              construindo produto na{' '}
              <strong className="text-white/90">Ether Exchange</strong> (crypto /
              fintech).
            </p>
            <p className="text-white/55 leading-relaxed">
              No dia a dia: <strong className="text-white/80">TypeScript</strong>,{' '}
              <strong className="text-white/80">Next.js</strong> e Node no
              backend — com Python, Flutter/Dart e integrações de IA conforme o
              projeto. Já atuei em startups, marketplaces, sistemas internos
              (incluindo contextos como AeroEngenharia) e chatbots com IA para
              atendimento e vendas.
            </p>
            <p className="text-white/55 leading-relaxed">
              Segurança é hábito: secrets fora do versionamento, auth feito do
              jeito certo, e IP sensível em repo privado. Caso queira ver
              decisões de arquitetura sem código proprietário, há write-ups em{' '}
              <a
                href="https://github.com/TangariK/portfolio-cases"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-cyan hover:underline"
              >
                portfolio-cases
              </a>
              .
            </p>
            <blockquote className="border-l-2 border-accent-cyan/60 pl-4 text-white/45 italic">
              “I don&apos;t know everything — I just haven&apos;t learned it yet.”
            </blockquote>
          </motion.div>

          <div className="lg:col-span-2 space-y-4">
            {interests.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.07 }}
                className="border border-dark-border bg-dark-container/50 p-5"
              >
                <h3 className="font-display text-base font-semibold text-accent-cyan mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-white/55 leading-relaxed">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
