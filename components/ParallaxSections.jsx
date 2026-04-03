'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'

const sections = [
  {
    number: '01',
    title: 'Learn Chess Online',
    subtitle: 'Foundations of Mastery',
    content: 'Beginner-friendly structured lessons designed by grandmasters. From understanding piece movements to executing your first tactical combinations, our curriculum adapts to your learning pace.',
    tag: 'Beginner · Intermediate',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
        <path d="M24 6L28 14H36L30 18L32 26L24 22L16 26L18 18L12 14H20L24 6Z" fill="#D4AF37" opacity="0.9"/>
        <rect x="16" y="36" width="16" height="4" rx="1" fill="#D4AF37" opacity="0.5"/>
        <rect x="14" y="40" width="20" height="4" rx="1" fill="#D4AF37" opacity="0.3"/>
      </svg>
    ),
    stats: [{ label: '200+', desc: 'Lessons' }, { label: '50+', desc: 'Hours' }, { label: '12', desc: 'Modules' }],
    align: 'left',
  },
  {
    number: '02',
    title: 'Train Like a Pro',
    subtitle: 'Tactics & Strategy',
    content: 'Dive deep into advanced strategy, positional play, and real-game simulations. Analyze master games, solve thousands of puzzles, and sharpen your tactical vision with AI-powered feedback.',
    tag: 'Advanced · Pro',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
        <rect x="8" y="32" width="8" height="10" rx="1" fill="#D4AF37" opacity="0.4"/>
        <rect x="20" y="24" width="8" height="18" rx="1" fill="#D4AF37" opacity="0.6"/>
        <rect x="32" y="14" width="8" height="28" rx="1" fill="#D4AF37" opacity="0.9"/>
        <path d="M6 10 L42 10" stroke="#D4AF37" strokeWidth="1" opacity="0.3" strokeDasharray="3 3"/>
      </svg>
    ),
    stats: [{ label: '5000+', desc: 'Puzzles' }, { label: '300+', desc: 'Master Games' }, { label: 'Live', desc: 'Simulations' }],
    align: 'right',
  },
  {
    number: '03',
    title: 'Become a Master',
    subtitle: 'Tournament Preparation',
    content: 'Elite-level coaching and comprehensive tournament preparation. Our grandmaster coaches provide personalized game analysis, opening repertoire building, and mental preparation for competitive play.',
    tag: 'Elite · Tournament',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
        <path d="M24 4L27 13H37L29 19L32 28L24 22L16 28L19 19L11 13H21L24 4Z" fill="#D4AF37"/>
        <path d="M16 38 C16 32 32 32 32 38" stroke="#D4AF37" strokeWidth="2" fill="none" opacity="0.6"/>
        <line x1="24" y1="38" x2="24" y2="44" stroke="#D4AF37" strokeWidth="2" opacity="0.5"/>
        <line x1="18" y1="44" x2="30" y2="44" stroke="#D4AF37" strokeWidth="2" opacity="0.5"/>
      </svg>
    ),
    stats: [{ label: 'GM', desc: 'Coaches' }, { label: '1:1', desc: 'Sessions' }, { label: 'FIDE', desc: 'Rated' }],
    align: 'left',
  },
]

function SectionCard({ section, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-15%' })
  const isRight = section.align === 'right'

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
      className={`flex flex-col ${isRight ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12 lg:gap-20`}
    >
      {/* Visual side */}
      <div className="flex-1 relative">
        <div className="relative glass-card rounded-2xl p-8 overflow-hidden group">
          {/* Big number watermark */}
          <div className="absolute -top-4 -right-4 font-display text-[8rem] font-900 text-gold/5 leading-none select-none pointer-events-none">
            {section.number}
          </div>

          {/* Icon */}
          <div className="mb-6 relative z-10">{section.icon}</div>

          {/* Stats row */}
          <div className="flex gap-6 relative z-10">
            {section.stats.map((s) => (
              <div key={s.label}>
                <div className="font-display text-2xl font-bold gold-gradient">{s.label}</div>
                <div className="text-white/40 text-xs font-mono tracking-wider uppercase mt-1">{s.desc}</div>
              </div>
            ))}
          </div>

          {/* Decorative line */}
          <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-gold/50 via-gold/20 to-transparent" />
        </div>
      </div>

      {/* Text side */}
      <div className="flex-1">
        <motion.div
          initial={{ opacity: 0, x: isRight ? 30 : -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="section-line" />
            <span className="text-gold/60 font-mono text-xs tracking-[0.3em] uppercase">{section.subtitle}</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-5 leading-tight">
            {section.title}
          </h2>
          <p className="text-white/50 font-sans text-base leading-relaxed mb-6 max-w-md">
            {section.content}
          </p>
          <div className="flex items-center gap-4">
            <span className="text-xs font-mono text-gold/50 tracking-widest border border-gold/20 px-3 py-1.5 rounded-sm">
              {section.tag}
            </span>
            <button className="flex items-center gap-2 text-gold text-sm font-sans hover:gap-4 transition-all duration-300 group">
              Learn More
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" viewBox="0 0 16 16" fill="none">
                <path d="M3 8H13M9 4L13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default function ParallaxSections() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: containerRef })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '15%'])

  return (
    <section ref={containerRef} className="relative py-32 overflow-hidden">
      {/* Parallax bg element */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] rounded-full bg-gold/3 blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-gold/3 blur-[80px]" />
      </motion.div>

      {/* Subtle grid lines */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(#D4AF37 1px, transparent 1px), linear-gradient(90deg, #D4AF37 1px, transparent 1px)',
          backgroundSize: '80px 80px'
        }}
      />

      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <div className="section-line" />
            <span className="text-gold/60 font-mono text-xs tracking-[0.4em] uppercase">Your Journey</span>
            <div className="section-line rotate-180" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl md:text-6xl font-bold text-white"
          >
            The Path to <span className="gold-gradient">Mastery</span>
          </motion.h2>
        </div>

        {/* Sections */}
        <div className="flex flex-col gap-28">
          {sections.map((section, i) => (
            <SectionCard key={i} section={section} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
