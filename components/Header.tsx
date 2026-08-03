'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'Stack', href: '#tecnologias' },
  { name: 'Projetos', href: '#projetos' },
  { name: 'Experiência', href: '#experiencia' },
  { name: 'Sobre', href: '#sobre' },
  { name: 'Contato', href: '#contato' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-dark-bg/85 backdrop-blur-md border-b border-dark-border py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <nav className="container mx-auto px-6 lg:px-20">
        <div className="flex items-center justify-between">
          <a
            href="#home"
            className="font-display text-lg font-bold tracking-tight text-white hover:text-accent-cyan transition-colors"
          >
            Kauã<span className="text-accent-cyan">.</span>
          </a>

          <ul className="hidden lg:flex items-center gap-7">
            {navItems.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  className="text-sm text-white/55 hover:text-accent-cyan transition-colors"
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>

          <button
            className="lg:hidden text-white p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Abrir menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden mt-3 border-t border-dark-border overflow-hidden"
            >
              <ul className="flex flex-col gap-1 py-3">
                {navItems.map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block py-2.5 text-sm text-white/70 hover:text-accent-cyan"
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  )
}
