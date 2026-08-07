'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, PanInfo } from 'framer-motion'
import { Github, ArrowRight, ArrowDown, ExternalLink } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'
import LanguageToggle from './LanguageToggle'

interface JourneySlide {
  id: number
  title: string
  subtitle: string
  demoUrl?: string
  githubUrl?: string
  transition: 'horizontal' | 'vertical'
}

const journeySlides: Record<'pt' | 'en', JourneySlide[]> = {
  pt: [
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
  ],
  en: [
    {
      id: 1,
      title: 'A live marketplace',
      subtitle:
        'SítioFácil connects listings and bookings for countryside venues — a working product in production.',
      demoUrl: 'https://www.sitiofacil.com.br/',
      transition: 'horizontal',
    },
    {
      id: 2,
      title: 'SaaS to help a business grow',
      subtitle:
        'Gestor Chef (MkSystem): inventory, multi-channel sales, and finances for bakeries and dessert shops.',
      demoUrl: 'https://mk-system.vercel.app/',
      transition: 'vertical',
    },
    {
      id: 3,
      title: 'Open source & games',
      subtitle:
        'Breshopping (open-source multi-tenant SaaS) and Abolivion (a roguelite playable on Game Jolt).',
      demoUrl: 'https://gamejolt.com/games/abolivion/1086828',
      githubUrl: 'https://github.com/TangariK/breshopping',
      transition: 'vertical',
    },
  ],
}

const copy = {
  pt: {
    skipIntro: 'Pular intro →',
    intro: 'Intro',
    openDemo: 'Abrir demo',
    swipeOrAdvance: 'Deslize ou avance',
    swipeDown: 'Deslize para baixo',
    next: 'Próximo',
    enterPortfolio: 'Entrar no portfólio',
  },
  en: {
    skipIntro: 'Skip intro →',
    intro: 'Intro',
    openDemo: 'Open demo',
    swipeOrAdvance: 'Swipe or advance',
    swipeDown: 'Swipe down',
    next: 'Next',
    enterPortfolio: 'Enter portfolio',
  },
}

export default function Journey({ onComplete }: { onComplete: () => void }) {
  const { lang } = useLanguage()
  const t = copy[lang]
  const slides = journeySlides[lang]
  const [currentSlide, setCurrentSlide] = useState(0)
  const [direction, setDirection] = useState<1 | -1>(1)
  const containerRef = useRef<HTMLDivElement>(null)
  const wrapperRef = useRef<HTMLDivElement>(null)
  // Shared across wheel + keyboard handlers, and must survive the effect
  // re-running on every slide change — a plain closure variable gets reset
  // each time, letting one continuous gesture fire goNext() repeatedly and
  // blow through several slides at once.
  const navLockRef = useRef(false)

  const lockNav = () => {
    navLockRef.current = true
    window.setTimeout(() => {
      navLockRef.current = false
    }, 700)
  }

  const goNext = () => {
    setDirection(1)
    if (currentSlide < slides.length - 1) {
      setCurrentSlide((prev) => prev + 1)
    } else {
      onComplete()
    }
  }

  const goPrev = () => {
    setDirection(-1)
    setCurrentSlide((prev) => Math.max(0, prev - 1))
  }

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    const threshold = 50
    const slide = slides[currentSlide]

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
      if (e.key === 'Escape') {
        onComplete()
        return
      }

      const slide = slides[currentSlide]
      const isNext =
        (e.key === 'ArrowRight' && slide.transition === 'horizontal') ||
        (e.key === 'ArrowDown' && slide.transition === 'vertical')
      const isPrev =
        (e.key === 'ArrowLeft' && slide.transition === 'horizontal') ||
        (e.key === 'ArrowUp' && slide.transition === 'vertical')
      if (!isNext && !isPrev) return

      if (navLockRef.current) return
      lockNav()
      if (isNext) goNext()
      else goPrev()
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentSlide, slides])

  // Trackpad/mouse-wheel swipes fire `wheel` events, not pointer/touch events —
  // onPan alone never sees them, so a two-finger trackpad swipe just scrolled
  // (and bounced back) without ever reaching goNext/goPrev.
  useEffect(() => {
    const el = wrapperRef.current
    if (!el) return

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault()
      if (navLockRef.current) return

      const slide = slides[currentSlide]
      const threshold = 12

      if (slide.transition === 'horizontal') {
        if (e.deltaX < -threshold) {
          lockNav()
          goNext()
        } else if (e.deltaX > threshold) {
          lockNav()
          goPrev()
        }
      } else {
        if (e.deltaY > threshold) {
          lockNav()
          goNext()
        } else if (e.deltaY < -threshold) {
          lockNav()
          goPrev()
        }
      }
    }

    el.addEventListener('wheel', handleWheel, { passive: false })
    return () => el.removeEventListener('wheel', handleWheel)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentSlide, slides])

  const currentSlideData = slides[currentSlide]

  return (
    <div ref={wrapperRef} className="min-h-screen w-full overflow-hidden relative bg-dark-bg">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(0,217,255,0.08),_transparent_60%)]" />

      <div className="fixed top-6 right-6 z-50 flex items-center gap-3">
        <LanguageToggle />
        <button
          onClick={onComplete}
          className="border border-dark-border bg-dark-container/80 px-4 py-2 text-sm text-white/70 backdrop-blur-sm transition-colors hover:border-accent-cyan/40 hover:text-accent-cyan"
        >
          {t.skipIntro}
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          ref={containerRef}
          onPanEnd={handleDragEnd}
          whileTap={{ scale: 0.99 }}
          style={{
            touchAction: currentSlideData.transition === 'horizontal' ? 'pan-y' : 'pan-x',
          }}
          initial={
            currentSlideData.transition === 'horizontal'
              ? { opacity: 0, x: direction === 1 ? 280 : -280 }
              : { opacity: 0, y: direction === 1 ? -280 : 280 }
          }
          animate={{ opacity: 1, x: 0, y: 0 }}
          exit={
            currentSlideData.transition === 'horizontal'
              ? { opacity: 0, x: direction === 1 ? -280 : 280 }
              : { opacity: 0, y: direction === 1 ? 280 : -280 }
          }
          transition={{ duration: 0.45, ease: 'easeInOut' }}
          className="min-h-screen flex flex-col items-center justify-center px-6 lg:px-20 py-20"
        >
          <div className="container mx-auto max-w-3xl text-center space-y-8">
            <p className="text-xs tracking-[0.25em] text-accent-cyan uppercase">
              {t.intro} · {currentSlide + 1}/{slides.length}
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
                  {t.openDemo}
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
                  <span>{t.swipeOrAdvance}</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.div>
              ) : (
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ repeat: Infinity, duration: 1.4 }}
                  className="flex flex-col items-center gap-1"
                >
                  <span>{t.swipeDown}</span>
                  <ArrowDown className="w-4 h-4" />
                </motion.div>
              )}

              <button
                onClick={goNext}
                className="mt-2 text-accent-cyan hover:underline"
              >
                {currentSlide === slides.length - 1 ? t.enterPortfolio : t.next}
              </button>
            </div>

            <div className="flex items-center justify-center gap-2 pt-4">
              {slides.map((_, index) => (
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
