'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const links = ['Academy', 'Training', 'Dashboard', 'Coaches', 'Tournament']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-obsidian/90 backdrop-blur-xl border-b border-gold/10 py-3'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 relative">
            <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M16 2L19 8H25L20 12L22 18L16 14L10 18L12 12L7 8H13L16 2Z" fill="#D4AF37" />
              <rect x="10" y="24" width="12" height="3" rx="1" fill="#D4AF37" opacity="0.7" />
              <rect x="8" y="27" width="16" height="3" rx="1" fill="#D4AF37" opacity="0.5" />
            </svg>
          </div>
          <span className="font-display font-800 text-xl tracking-widest text-white">
            CHESS<span className="text-gold">IQ</span>
          </span>
        </div>

        {/* Links */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map((link, i) => (
            <motion.li
              key={link}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i + 0.4 }}
            >
              <a
                href="#"
                className="text-white/60 hover:text-gold transition-colors duration-300 text-sm font-sans tracking-wide"
              >
                {link}
              </a>
            </motion.li>
          ))}
        </ul>

        {/* CTA */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="hidden md:block px-6 py-2 border border-gold/50 text-gold text-sm font-sans tracking-wider hover:bg-gold hover:text-obsidian transition-all duration-300 rounded-sm"
        >
          Join Academy
        </motion.button>
      </div>
    </motion.nav>
  )
}
