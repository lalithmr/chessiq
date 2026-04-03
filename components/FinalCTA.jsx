'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function FinalCTA() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-15%' })

  return (
    <section ref={ref} className="relative py-40 overflow-hidden">
      {/* BG */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-gold/6 blur-[130px]" />
      </div>

      {/* Top line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      {/* Decorative chess pieces scattered */}
      {['♛', '♜', '♝', '♞'].map((piece, i) => (
        <div
          key={i}
          className="absolute text-gold/5 font-display select-none pointer-events-none"
          style={{
            fontSize: `${80 + i * 20}px`,
            left: `${[5, 80, 15, 70][i]}%`,
            top: `${[10, 20, 70, 65][i]}%`,
            transform: `rotate(${[-15, 10, -5, 20][i]}deg)`,
          }}
        >
          {piece}
        </div>
      ))}

      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="flex items-center justify-center gap-3 mb-6"
        >
          <div className="section-line" />
          <span className="text-gold/60 font-mono text-xs tracking-[0.4em] uppercase">Begin Your Journey</span>
          <div className="section-line rotate-180" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.15, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
          style={{ textShadow: '0 0 80px rgba(212,175,55,0.2)' }}
        >
          Join <span className="gold-gradient">CHESSIQ</span><br />Today
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="text-white/40 font-sans text-lg mb-12 max-w-lg mx-auto"
        >
          Over 50,000 players have transformed their game. Your move.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.45 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button className="group relative px-12 py-4 bg-gold text-obsidian font-sans font-600 text-sm tracking-widest uppercase overflow-hidden transition-all duration-300 hover:shadow-[0_0_60px_rgba(212,175,55,0.5)] hover:scale-105">
            <span className="relative z-10">Start Free Trial</span>
            <span className="absolute inset-0 bg-gold-light scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-400" />
          </button>
          <div className="text-white/25 font-mono text-xs tracking-wide">
            No credit card · Cancel anytime
          </div>
        </motion.div>

        {/* Social proof */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.65 }}
          className="mt-16 flex items-center justify-center gap-8"
        >
          {[['50K+', 'Students'], ['200+', 'Lessons'], ['GM', 'Coaches']].map(([num, label]) => (
            <div key={label} className="text-center">
              <div className="font-display text-2xl font-bold gold-gradient">{num}</div>
              <div className="text-white/30 font-mono text-xs tracking-wider uppercase mt-1">{label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

