'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, PanInfo } from 'framer-motion'
import { Github, ArrowRight, ArrowDown, ExternalLink } from 'lucide-react'

interface JourneySlide {
  id: number
  title: string
  subtitle: string
  demoUrl?: string
  githubUrl?: string
  transition: 'horizontal' | 'vertical'
}

const journeySlides: JourneySlide[] = [
  {
    id: 1,
    title: 'Marketplace no ar',
    subtitle:
      'SítioFácil conecta anúncios e reservas de sítios — produto funcional em produção.',
    demoUrl: 'https://www.sitiofacil.com.br/',
    transition: 'horizontal',
  },
  {
    id: 2,
    title: 'SaaS para o negócio crescer',
    subtitle:
      'Gestor Chef (MkSystem): estoque, vendas multi-canal e finanças para docerias.',
    demoUrl: 'https://mk-system.vercel.app/',
    transition: 'vertical',
  },
  {
    id: 3,
    title: 'Open source & jogos',
    subtitle:
      'Breshopping (SaaS multi-tenant open source) e Abolivion (roguelite jogável no Game Jolt).',
    demoUrl: 'https://gamejolt.com/games/abolivion/1086828',
    githubUrl: 'https://github.com/TangariK/breshopping',
    transition: 'vertical',
  },
]

export default function Journey({ onComplete }: { onComplete: () => void }) {
  const [currentSlide, setCurrentSlide] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)

  const goNext = () => {
    if (currentSlide < journeySlides.length - 1) {
      setCurrentSlide((prev) => prev + 1)
    } else {
      onComplete()
    }
  }

  const goPrev = () => setCurrentSlide((prev) => Math.max(0, prev - 1))

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    const threshold = 50
    const slide = journeySlides[currentSlide]

    if (slide.transition === 'horizontal') {
      if (info.offset.x < -threshold) goNext()
      else if (info.offset.x > threshold) goPrev()
    } else {
      if (info.offset.y > threshold) goNext()
      else if (info.offset.y < -threshold) goPrev()
    }
  }

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      const slide = journeySlides[currentSlide]
      if (e.key === 'Escape') onComplete()
      if (e.key === 'ArrowRight' && slide.transition === 'horizontal') goNext()
      if (e.key === 'ArrowDown' && slide.transition === 'vertical') goNext()
      if (e.key === 'ArrowLeft' && slide.transition === 'horizontal') goPrev()
      if (e.key === 'ArrowUp' && slide.transition === 'vertical') goPrev()
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentSlide])

  const currentSlideData = journeySlides[currentSlide]

  return (
    <div className="min-h-screen w-full overflow-hidden relative bg-dark-bg">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(0,217,255,0.08),_transparent_60%)]" />

      <button
        onClick={onComplete}
        className="fixed top-6 right-6 z-50 border border-dark-border bg-dark-container/80 px-4 py-2 text-sm text-white/70 backdrop-blur-sm transition-colors hover:border-accent-cyan/40 hover:text-accent-cyan"
      >
        Pular intro →
      </button>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          ref={containerRef}
          drag={currentSlideData.transition === 'horizontal' ? 'x' : 'y'}
          dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
          dragElastic={0.2}
          onDragEnd={handleDragEnd}
          initial={
            currentSlideData.transition === 'horizontal'
              ? { opacity: 0, x: 280 }
              : { opacity: 0, y: 280 }
          }
          animate={{ opacity: 1, x: 0, y: 0 }}
          exit={
            currentSlideData.transition === 'horizontal'
              ? { opacity: 0, x: -280 }
              : { opacity: 0, y: -280 }
          }
          transition={{ duration: 0.45, ease: 'easeInOut' }}
          className="min-h-screen flex flex-col items-center justify-center px-6 lg:px-20 py-20"
        >
          <div className="container mx-auto max-w-3xl text-center space-y-8">
            <p className="text-xs tracking-[0.25em] text-accent-cyan uppercase">
              Intro · {currentSlide + 1}/{journeySlides.length}
            </p>

            <h2 className="font-display text-3xl md:text-5xl font-bold text-white leading-tight">
              {currentSlideData.title}
            </h2>

            <p className="text-lg text-white/55 leading-relaxed max-w-xl mx-auto">
              {currentSlideData.subtitle}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              {currentSlideData.demoUrl && (
                <a
                  href={currentSlideData.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-accent-cyan px-5 py-3 text-sm font-semibold text-dark-bg"
                >
                  Abrir demo
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
              {currentSlideData.githubUrl && (
                <a
                  href={currentSlideData.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-dark-border bg-dark-container px-5 py-3 text-sm text-white/80 hover:border-accent-cyan/40"
                >
                  <Github className="w-4 h-4" />
                  GitHub
                </a>
              )}
            </div>

            <div className="flex flex-col items-center gap-3 pt-10 text-white/45 text-sm">
              {currentSlideData.transition === 'horizontal' ? (
                <motion.div
                  animate={{ x: [0, 8, 0] }}
                  transition={{ repeat: Infinity, duration: 1.4 }}
                  className="flex items-center gap-2"
                >
                  <span>Deslize ou avance</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.div>
              ) : (
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ repeat: Infinity, duration: 1.4 }}
                  className="flex flex-col items-center gap-1"
                >
                  <span>Deslize para baixo</span>
                  <ArrowDown className="w-4 h-4" />
                </motion.div>
              )}

              <button
                onClick={goNext}
                className="mt-2 text-accent-cyan hover:underline"
              >
                {currentSlide === journeySlides.length - 1
                  ? 'Entrar no portfólio'
                  : 'Próximo'}
              </button>
            </div>

            <div className="flex items-center justify-center gap-2 pt-4">
              {journeySlides.map((_, index) => (
                <div
                  key={index}
                  className={`h-1.5 rounded-full transition-all ${
                    index === currentSlide ? 'w-8 bg-accent-cyan' : 'w-1.5 bg-white/20'
                  }`}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
