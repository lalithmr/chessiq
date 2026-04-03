'use client'

import { useRef, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, AdaptiveDpr, AdaptiveEvents } from '@react-three/drei'
import { motion } from 'framer-motion'
import ChessScene from './ChessScene'

export default function Hero3D() {
  const mousePos = useRef({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2
    const y = (e.clientY / window.innerHeight - 0.5) * 2
    mousePos.current = { x, y }
  }

  return (
    <section
      className="relative h-screen w-full overflow-hidden bg-obsidian"
      onMouseMove={handleMouseMove}
    >
      {/* Background radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gold/5 blur-[120px]" />
        <div className="absolute top-1/4 right-1/4 w-[300px] h-[300px] rounded-full bg-gold/3 blur-[80px]" />
      </div>

      {/* 3D Canvas */}
      <div className="absolute inset-0">
        <Canvas
          camera={{ position: [0, 0.5, 6], fov: 45 }}
          shadows
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: false }}
        >
          <AdaptiveDpr pixelated />
          <AdaptiveEvents />
          <Suspense fallback={null}>
            <ChessScene mousePos={mousePos} />
          </Suspense>
        </Canvas>
      </div>

      {/* Gradient overlays - top and bottom */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-48 bg-gradient-to-b from-obsidian via-obsidian/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-obsidian via-obsidian/60 to-transparent" />
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-obsidian to-transparent" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-obsidian to-transparent" />
      </div>

      {/* Overlay Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        {/* Top eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="flex items-center gap-3 mb-6"
        >
          <div className="section-line" />
          <span className="text-gold/70 font-mono text-xs tracking-[0.4em] uppercase">Premium Chess Academy</span>
          <div className="section-line rotate-180" />
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-center text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.05] tracking-tight text-white text-shadow-gold mb-4"
          style={{ textShadow: '0 0 60px rgba(212,175,55,0.2)' }}
        >
          Master Chess<br />
          <span className="gold-gradient">with CHESSIQ</span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="font-sans text-white/50 text-lg md:text-xl text-center max-w-md tracking-wide mb-10"
        >
          Train your mind like a grandmaster
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="flex items-center gap-4 pointer-events-auto"
        >
          <button className="relative px-8 py-3.5 bg-gold text-obsidian font-sans font-600 text-sm tracking-widest uppercase overflow-hidden group transition-all duration-300 hover:shadow-[0_0_40px_rgba(212,175,55,0.5)]">
            <span className="relative z-10">Start Learning</span>
            <span className="absolute inset-0 bg-gold-light scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
          </button>
          <button className="px-8 py-3.5 border border-white/20 text-white/70 font-sans text-sm tracking-widest uppercase hover:border-gold/50 hover:text-gold transition-all duration-300 backdrop-blur-sm">
            Explore
          </button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="absolute bottom-8 flex flex-col items-center gap-2"
        >
          <span className="text-white/30 font-mono text-xs tracking-[0.3em] uppercase">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-gold/50 to-transparent animate-pulse" />
        </motion.div>
      </div>

      {/* Corner decorations */}
      <div className="absolute top-24 left-6 pointer-events-none opacity-30">
        <div className="w-16 h-16 border-l border-t border-gold/40" />
      </div>
      <div className="absolute top-24 right-6 pointer-events-none opacity-30">
        <div className="w-16 h-16 border-r border-t border-gold/40" />
      </div>
    </section>
  )
}
