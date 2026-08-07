'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/contexts/LanguageContext'

const copy = {
  pt: { label: 'Fale comigo no WhatsApp' },
  en: { label: 'Message me on WhatsApp' },
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 32 32" className="w-7 h-7" fill="currentColor" aria-hidden="true">
      <path d="M16.004 0C7.166 0 0 7.166 0 16.004c0 2.82.744 5.593 2.157 8.014L.03 32l8.184-2.148a15.9 15.9 0 0 0 7.79 2.02h.006c8.838 0 16.004-7.166 16.004-16.004C32.014 7.03 24.848 0 16.004 0Zm0 29.29a13.24 13.24 0 0 1-6.767-1.855l-.485-.288-4.856 1.274 1.298-4.735-.316-.487a13.24 13.24 0 0 1-2.03-7.195c0-7.32 5.956-13.276 13.276-13.276 3.546 0 6.878 1.382 9.383 3.892 2.505 2.51 3.987 5.833 3.98 9.38-.007 7.32-5.963 13.29-13.283 13.29Zm7.28-9.94c-.398-.2-2.353-1.163-2.718-1.296-.365-.133-.63-.2-.895.2-.266.398-1.028 1.296-1.26 1.562-.232.266-.465.299-.863.1-.398-.2-1.68-.62-3.2-1.977-1.183-1.054-1.982-2.357-2.214-2.755-.232-.398-.024-.613.174-.813.199-.2.398-.531.598-.797.2-.266.266-.465.399-.764.133-.3.066-.564-.066-.797-.133-.232-1.19-2.87-1.63-3.93-.43-1.033-.87-.892-1.196-.908l-1.017-.018c-.332 0-.863.124-1.196.531-.332.407-1.263 1.235-1.263 3.008 0 1.773 1.296 3.487 1.477 3.73.18.24 2.505 3.834 6.07 5.225 3.564 1.39 3.564.928 4.206.87.641-.058 2.075-.847 2.365-1.665.29-.817.29-1.518.199-1.665-.09-.148-.332-.232-.73-.432Z" />
    </svg>
  )
}

export default function WhatsAppButton() {
  const { lang } = useLanguage()
  const t = copy[lang]
  const phoneNumber = '5531995061314' // Código do país (55) + DDD (31) + número
  const whatsappUrl = `https://wa.me/${phoneNumber}`

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:bg-[#20BA5A] transition-colors group"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      aria-label={t.label}
    >
      <span className="text-white">
        <WhatsAppIcon />
      </span>
      <span className="absolute -top-12 right-0 bg-dark-container border border-dark-border text-white text-sm px-3 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        {t.label}
      </span>
    </motion.a>
  )
}

