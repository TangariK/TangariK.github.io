'use client'

import { Languages } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

export default function LanguageToggle({ className = '' }: { className?: string }) {
  const { lang, toggleLang } = useLanguage()

  return (
    <button
      type="button"
      onClick={toggleLang}
      aria-label={lang === 'pt' ? 'Switch to English' : 'Mudar para Português'}
      className={`inline-flex items-center gap-1.5 border border-dark-border bg-dark-container/60 px-3 py-1.5 text-xs font-semibold text-white/70 transition-colors hover:border-accent-cyan/40 hover:text-accent-cyan ${className}`}
    >
      <Languages className="h-3.5 w-3.5" />
      <span className={lang === 'pt' ? 'text-accent-cyan' : ''}>PT</span>
      <span className="text-white/25">/</span>
      <span className={lang === 'en' ? 'text-accent-cyan' : ''}>EN</span>
    </button>
  )
}
