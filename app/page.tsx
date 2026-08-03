'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Journey from '@/components/Journey'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Technologies from '@/components/Technologies'
import Projects from '@/components/Projects'
import Experience from '@/components/Experience'
import About from '@/components/About'
import Contact from '@/components/Contact'

export default function Home() {
  const [showPortfolio, setShowPortfolio] = useState(false)

  return (
    <main className="min-h-screen">
      <AnimatePresence mode="wait">
        {!showPortfolio ? (
          <motion.div
            key="journey"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
          >
            <Journey onComplete={() => setShowPortfolio(true)} />
          </motion.div>
        ) : (
          <motion.div
            key="portfolio"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45 }}
          >
            <Header />
            <Hero />
            <Technologies />
            <Projects />
            <Experience />
            <About />
            <Contact />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
