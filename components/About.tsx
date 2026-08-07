'use client'

import { motion } from 'framer-motion'
import { useLanguage, type Lang } from '@/contexts/LanguageContext'

const interests: { title: Record<Lang, string>; text: Record<Lang, string> }[] = [
  {
    title: { pt: 'Produto full-stack', en: 'Full-stack product' },
    text: {
      pt: 'Do banco à interface: contratos de API, auth bem feito e UX que alguém realmente usa.',
      en: 'From the database to the interface: API contracts, auth done right, and UX people actually use.',
    },
  },
  {
    title: { pt: 'Automação & IA', en: 'Automation & AI' },
    text: {
      pt: 'Chatbots, primeiro contato de vendas e fluxos que tiram trabalho repetitivo do caminho.',
      en: 'Chatbots, first-contact sales, and flows that take repetitive work off the table.',
    },
  },
  {
    title: { pt: 'Arquitetura pragmática', en: 'Pragmatic architecture' },
    text: {
      pt: 'Padrões quando pagam o custo; flexibilidade quando o domínio ou o prazo pedem.',
      en: 'Patterns when they earn their cost; flexibility when the domain or the deadline calls for it.',
    },
  },
  {
    title: { pt: 'Jogos & experiências', en: 'Games & experiences' },
    text: {
      pt: 'Roguelites e protótipos interativos — outro jeito de treinar loops, estado e polimento.',
      en: 'Roguelites and interactive prototypes — another way to train loops, state, and polish.',
    },
  },
]

const personalTags: Record<Lang, { label: string; items: string[] }[]> = {
  pt: [
    {
      label: 'Games',
      items: [
        'RPG',
        "Hack'n'slash",
        'Souls-like',
        'Diablo 2 & 3',
        'Dark Souls',
        'Dead Cells',
        'The Binding of Isaac',
        'God of War (1, 2 e 4)',
        'Tycoon',
        'Game Dev Tycoon',
        'Celeste',
        'Estratégia',
        'Puzzle',
        'Mortal Kombat',
        'Street Fighter',
        'CoD',
      ],
    },
    {
      label: 'Animes',
      items: [
        'Re:Zero',
        'Jujutsu Kaisen',
        'Kimetsu no Yaiba',
        'Classroom of the Elite',
        'Mushoku Tensei',
        'Tower of God',
        'Hunter x Hunter',
      ],
    },
    {
      label: 'Filmes & séries',
      items: [
        'Oppenheimer',
        'Star Wars',
        'Clube da Luta',
        'Breaking Bad',
        'The Walking Dead',
        'Invencível',
      ],
    },
    {
      label: 'Lego',
      items: ['Robótica & automação', 'Ninjago', 'Star Wars', 'Sets temáticos'],
    },
    {
      label: 'Ao ar livre',
      items: ['Plantas', 'Trilha', 'Camping', 'Céu e estrelas'],
    },
    {
      label: 'Leitura & cabeça',
      items: [
        'Maquiavel',
        'Nietzsche',
        'Dante Alighieri',
        'Apaixone-se pelo Problema',
        'Axiomas de Zurique',
        'Economia & mercado financeiro',
      ],
    },
    {
      label: 'Música',
      items: ['Teclado', 'Gosto eclético'],
    },
  ],
  en: [
    {
      label: 'Games',
      items: [
        'RPG',
        "Hack'n'slash",
        'Souls-like',
        'Diablo 2 & 3',
        'Dark Souls',
        'Dead Cells',
        'The Binding of Isaac',
        'God of War (1, 2 & 4)',
        'Tycoon',
        'Game Dev Tycoon',
        'Celeste',
        'Strategy',
        'Puzzle',
        'Mortal Kombat',
        'Street Fighter',
        'CoD',
      ],
    },
    {
      label: 'Anime',
      items: [
        'Re:Zero',
        'Jujutsu Kaisen',
        'Demon Slayer',
        'Classroom of the Elite',
        'Mushoku Tensei',
        'Tower of God',
        'Hunter x Hunter',
      ],
    },
    {
      label: 'Movies & shows',
      items: ['Oppenheimer', 'Star Wars', 'Fight Club', 'Breaking Bad', 'The Walking Dead', 'Invincible'],
    },
    {
      label: 'Lego',
      items: ['Robotics & automation', 'Ninjago', 'Star Wars', 'Themed sets'],
    },
    {
      label: 'Outdoors',
      items: ['Plants', 'Hiking', 'Camping', 'Sky & stars'],
    },
    {
      label: 'Reading & mindset',
      items: [
        'Machiavelli',
        'Nietzsche',
        'Dante Alighieri',
        'Fall in Love with the Problem',
        'The Zurich Axioms',
        'Economics & financial markets',
      ],
    },
    {
      label: 'Music',
      items: ['Keyboard', 'Eclectic taste'],
    },
  ],
}

const copy = {
  pt: {
    eyebrow: 'Sobre',
    heading: 'Quem sou além do código',
    bio1: (
      <>
        Comecei em <strong className="text-white/90">automação</strong> e esse
        mindset ficou: código limpo, estrutura fácil de raciocinar e coisa
        rodando em produção. Hoje sou full-stack em{' '}
        <strong className="text-white/90">Contagem, Brasil</strong>,
        construindo produto na{' '}
        <strong className="text-white/90">Ether Exchange</strong> (crypto /
        fintech).
      </>
    ),
    bio2: (
      <>
        No dia a dia: <strong className="text-white/80">TypeScript</strong>,{' '}
        <strong className="text-white/80">Next.js</strong> e Node no backend —
        com Python, Flutter/Dart e integrações de IA conforme o projeto. Já
        atuei em startups, marketplaces, sistemas internos (incluindo
        contextos como AeroEngenharia) e chatbots com IA para atendimento e
        vendas.
      </>
    ),
    bio3: (
      <>
        Segurança é hábito: secrets fora do versionamento, auth feito do jeito
        certo, e IP sensível em repo privado. Caso queira ver decisões de
        arquitetura sem código proprietário, há write-ups em{' '}
        <a
          href="https://github.com/TangariK/portfolio-cases"
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent-cyan hover:underline"
        >
          portfolio-cases
        </a>
        .
      </>
    ),
    beyondCodeEyebrow: 'Fora do código',
    beyondCodeIntro:
      'Confissão: fora do teclado eu sou bem mais leve e brincalhão do que o resto deste site deixa parecer. Sou nerd assumido, bem eclético e movido a curiosidade — de RPG e Souls-like a filosofia grega e axioma de bolsa de valores, sem muito filtro entre um assunto e outro. Um resumo rápido do que me ocupa quando o editor de código está fechado:',
    beyondCodeOutro:
      'Ah, e sou fã de heróis e de uma boa comédia — no fim das contas, gosto de levar as coisas com leveza e bom humor. Se o assunto for um desses aí de cima, é bem capaz da conversa render mais do que a técnica.',
  },
  en: {
    eyebrow: 'About',
    heading: "Who I am beyond the code",
    bio1: (
      <>
        I started in <strong className="text-white/90">automation</strong>,
        and that mindset stuck: clean code, structure that's easy to reason
        about, and things running in production. Today I'm full-stack in{' '}
        <strong className="text-white/90">Contagem, Brazil</strong>, building
        product at <strong className="text-white/90">Ether Exchange</strong>{' '}
        (crypto / fintech).
      </>
    ),
    bio2: (
      <>
        Day to day: <strong className="text-white/80">TypeScript</strong>,{' '}
        <strong className="text-white/80">Next.js</strong>, and Node on the
        backend — with Python, Flutter/Dart, and AI integrations depending on
        the project. I've worked across startups, marketplaces, internal
        systems (including contexts like AeroEngenharia), and AI chatbots for
        support and sales.
      </>
    ),
    bio3: (
      <>
        Security is a habit: secrets stay out of version control, auth is
        done properly, and sensitive IP lives in private repos. If you want to
        see architecture decisions without proprietary code, there are
        write-ups at{' '}
        <a
          href="https://github.com/TangariK/portfolio-cases"
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent-cyan hover:underline"
        >
          portfolio-cases
        </a>
        .
      </>
    ),
    beyondCodeEyebrow: 'Beyond the code',
    beyondCodeIntro:
      "Confession: away from the keyboard I'm a lot lighter and more playful than the rest of this site lets on. I'm an unapologetic nerd, pretty eclectic, and driven by curiosity — from RPGs and Souls-likes to Greek philosophy and stock-market axioms, with no filter between one topic and the next. A quick rundown of what keeps me busy when the code editor is closed:",
    beyondCodeOutro:
      "Oh, and I'm a fan of superheroes and good comedy — at the end of the day, I like to keep things light and good-humored. If the topic is one of the above, there's a decent chance the conversation goes further than the tech stack.",
  },
}

export default function About() {
  const { lang } = useLanguage()
  const t = copy[lang]
  const tags = personalTags[lang]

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
            {t.eyebrow}
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">{t.heading}</h2>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 space-y-5"
          >
            <p className="text-white/65 leading-relaxed text-base md:text-lg">{t.bio1}</p>
            <p className="text-white/55 leading-relaxed">{t.bio2}</p>
            <p className="text-white/55 leading-relaxed">{t.bio3}</p>
            <blockquote className="border-l-2 border-accent-cyan/60 pl-4 text-white/45 italic">
              “I don&apos;t know everything — I just haven&apos;t learned it yet.”
            </blockquote>
          </motion.div>

          <div className="lg:col-span-2 space-y-4">
            {interests.map((item, index) => (
              <motion.div
                key={item.title.en}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.07 }}
                className="border border-dark-border bg-dark-container/50 p-5 transition-colors hover:border-accent-cyan/40 hover:bg-dark-container/80"
              >
                <h3 className="font-display text-base font-semibold text-accent-cyan mb-2">
                  {item.title[lang]}
                </h3>
                <p className="text-sm text-white/55 leading-relaxed">{item.text[lang]}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 border-t border-dark-border pt-14"
        >
          <p className="mb-3 text-sm font-medium tracking-widest text-accent-cyan uppercase">
            {t.beyondCodeEyebrow}
          </p>
          <p className="mb-8 max-w-3xl text-white/65 leading-relaxed">{t.beyondCodeIntro}</p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {tags.map((group, index) => (
              <motion.div
                key={group.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="border border-dark-border bg-dark-container/50 p-5 transition-colors hover:border-accent-cyan/40 hover:bg-dark-container/80"
              >
                <h3 className="mb-3 text-xs font-medium tracking-[0.18em] text-white/40 uppercase">
                  {group.label}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="border border-dark-border bg-dark-bg/60 px-2 py-1 text-xs text-white/60"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <p className="mt-8 max-w-3xl text-sm text-white/45 leading-relaxed">
            {t.beyondCodeOutro}
          </p>
        </motion.div>
      </div>
    </section>
  )
}
