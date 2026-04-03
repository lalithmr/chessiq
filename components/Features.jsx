'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const features = [
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
        <circle cx="20" cy="20" r="16" stroke="#D4AF37" strokeWidth="1" opacity="0.3"/>
        <path d="M12 20L17 25L28 14" stroke="#D4AF37" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="20" cy="20" r="8" stroke="#D4AF37" strokeWidth="1" opacity="0.2"/>
      </svg>
    ),
    title: 'Strategic Thinking',
    desc: 'Develop long-term vision and multi-move planning. Master the art of strategic chess thinking that transcends the board.',
    color: 'from-amber-900/20',
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
        <ellipse cx="20" cy="16" rx="10" ry="12" stroke="#D4AF37" strokeWidth="1.5" fill="none" opacity="0.6"/>
        <path d="M14 28 C14 34 26 34 26 28" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
        <line x1="20" y1="10" x2="20" y2="8" stroke="#D4AF37" strokeWidth="1.5"/>
        <line x1="15" y1="12" x2="13" y2="11" stroke="#D4AF37" strokeWidth="1.5"/>
        <line x1="25" y1="12" x2="27" y2="11" stroke="#D4AF37" strokeWidth="1.5"/>
        <circle cx="20" cy="18" r="2" fill="#D4AF37" opacity="0.7"/>
      </svg>
    ),
    title: 'Brain Development',
    desc: 'Chess is a workout for your mind. Improve memory, concentration, and cognitive agility through structured training.',
    color: 'from-blue-900/20',
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
        <path d="M20 4L24 14H34L26 20L29 30L20 24L11 30L14 20L6 14H16L20 4Z" fill="#D4AF37" opacity="0.8"/>
        <circle cx="20" cy="36" r="2" fill="#D4AF37" opacity="0.4"/>
      </svg>
    ),
    title: 'Tournament Training',
    desc: 'Simulate real tournament conditions. Clock management, pressure handling, and competitive psychology covered.',
    color: 'from-purple-900/20',
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
        <circle cx="20" cy="14" r="6" stroke="#D4AF37" strokeWidth="1.5"/>
        <path d="M8 34 C8 26 32 26 32 34" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.8"/>
        <path d="M28 12 L36 8 M34 12 L36 8 L30 6" stroke="#D4AF37" strokeWidth="1" strokeLinecap="round" opacity="0.5"/>
      </svg>
    ),
    title: 'Personal Coaching',
    desc: 'One-on-one sessions with FIDE-rated coaches. Personalized game analysis and tailored improvement plans.',
    color: 'from-emerald-900/20',
  },
]

function TiltCard({ feature, index }) {
  const ref = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)
  const isInView = useInView(ref, { once: true, margin: '-10%' })

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20
    const y = -((e.clientY - rect.top) / rect.height - 0.5) * 20
    setTilt({ x, y })
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: index * 0.12 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => { setIsHovered(false); setTilt({ x: 0, y: 0 }) }}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg) scale(${isHovered ? 1.03 : 1})`,
        transition: isHovered ? 'transform 0.1s ease' : 'transform 0.5s ease',
      }}
      className="relative cursor-pointer"
    >
      {/* Glow effect on hover */}
      <div
        className="absolute -inset-px rounded-2xl transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: 'linear-gradient(135deg, rgba(212,175,55,0.4), rgba(212,175,55,0.1), transparent)',
          filter: 'blur(1px)',
        }}
      />

      <div className={`relative glass-card rounded-2xl p-7 h-full overflow-hidden bg-gradient-to-br ${feature.color} to-transparent`}>
        {/* Shine effect */}
        <div
          className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300"
          style={{
            opacity: isHovered ? 0.05 : 0,
            background: `radial-gradient(circle at ${50 + tilt.x * 3}% ${50 - tilt.y * 3}%, rgba(212,175,55,0.8), transparent 60%)`,
          }}
        />

        {/* Content */}
        <div className="relative z-10">
          <div className="mb-5">{feature.icon}</div>
          <h3 className="font-display text-xl font-bold text-white mb-3">{feature.title}</h3>
          <p className="text-white/45 font-sans text-sm leading-relaxed">{feature.desc}</p>

          {/* Bottom arrow */}
          <div className={`mt-6 flex items-center gap-2 transition-all duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
            <div className="h-px flex-1 bg-gradient-to-r from-gold/50 to-transparent" />
            <svg className="w-4 h-4 text-gold" viewBox="0 0 16 16" fill="none">
              <path d="M3 8H13M9 4L13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Features() {
  return (
    <section className="relative py-28 overflow-hidden">
      {/* BG decoration */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <div className="section-line" />
            <span className="text-gold/60 font-mono text-xs tracking-[0.4em] uppercase">Why CHESSIQ</span>
            <div className="section-line rotate-180" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl md:text-5xl font-bold text-white"
          >
            What Sets Us <span className="gold-gradient">Apart</span>
          </motion.h2>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feature, i) => (
            <TiltCard key={i} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
