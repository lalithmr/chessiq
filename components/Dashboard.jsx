'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView, animate } from 'framer-motion'

const levels = [
  { name: 'Beginner', xp: 0, color: '#6B7280' },
  { name: 'Novice', xp: 500, color: '#3B82F6' },
  { name: 'Club Player', xp: 1500, color: '#8B5CF6' },
  { name: 'Expert', xp: 3500, color: '#F59E0B' },
  { name: 'Candidate', xp: 6000, color: '#EF4444' },
  { name: 'Master', xp: 10000, color: '#D4AF37' },
]

const leaderboard = [
  { rank: 1, name: 'Magnus A.', elo: 2847, badge: '♛', change: '+12' },
  { rank: 2, name: 'Hikaru N.', elo: 2795, badge: '♛', change: '+5' },
  { rank: 3, name: 'Fabiano C.', elo: 2786, badge: '♛', change: '-3' },
  { rank: 4, name: 'Ding L.', elo: 2762, badge: '♚', change: '+8' },
  { rank: 5, name: 'You', elo: 1450, badge: '♟', change: '+24', isUser: true },
]

const achievements = [
  { icon: '⚡', label: 'First Win', unlocked: true },
  { icon: '🎯', label: '10 Puzzles', unlocked: true },
  { icon: '♟', label: 'Tactician', unlocked: true },
  { icon: '👑', label: 'Grandmaster', unlocked: false },
  { icon: '🏆', label: 'Tournament', unlocked: false },
  { icon: '💎', label: 'Legend', unlocked: false },
]

function AnimatedXP({ isInView }) {
  const [xp, setXp] = useState(0)
  const targetXp = 2340
  const maxXp = 3500
  const progress = (targetXp / maxXp) * 100

  useEffect(() => {
    if (!isInView) return
    const controls = animate(0, targetXp, {
      duration: 2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setXp(Math.round(v)),
    })
    return controls.stop
  }, [isInView])

  return (
    <div className="glass-card rounded-xl p-5">
      <div className="flex items-center justify-between mb-3">
        <div>
          <div className="text-white/40 font-mono text-xs tracking-widest uppercase mb-1">Current Level</div>
          <div className="font-display text-2xl font-bold text-white">Club Player</div>
        </div>
        <div className="text-right">
          <div className="text-white/40 font-mono text-xs tracking-widest uppercase mb-1">XP Points</div>
          <div className="font-display text-2xl font-bold gold-gradient">{xp.toLocaleString()}</div>
        </div>
      </div>

      {/* XP Bar */}
      <div className="relative h-2 bg-white/5 rounded-full overflow-hidden mb-2">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${progress}%` } : {}}
          transition={{ duration: 2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          className="h-full rounded-full relative"
          style={{ background: 'linear-gradient(90deg, #B8941F, #D4AF37, #F0D060)' }}
        >
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-gold-light shadow-[0_0_10px_rgba(212,175,55,0.8)]" />
        </motion.div>
      </div>
      <div className="flex justify-between">
        <span className="text-white/30 font-mono text-xs">{xp.toLocaleString()} XP</span>
        <span className="text-white/30 font-mono text-xs">3,500 XP → Expert</span>
      </div>
    </div>
  )
}

function LevelMap({ isInView }) {
  return (
    <div className="glass-card rounded-xl p-5">
      <div className="text-white/40 font-mono text-xs tracking-widest uppercase mb-4">Progression Path</div>
      <div className="flex items-center gap-0 overflow-x-auto pb-2">
        {levels.map((level, i) => {
          const isActive = level.name === 'Club Player'
          const isPast = i < 2
          return (
            <div key={i} className="flex items-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ delay: i * 0.1 + 0.3 }}
                className="relative flex flex-col items-center"
              >
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all"
                  style={{
                    borderColor: isActive || isPast ? level.color : 'rgba(255,255,255,0.1)',
                    backgroundColor: isActive ? level.color + '33' : isPast ? level.color + '22' : 'transparent',
                    color: isActive || isPast ? level.color : 'rgba(255,255,255,0.2)',
                    boxShadow: isActive ? `0 0 15px ${level.color}66` : 'none',
                  }}
                >
                  {isPast ? '✓' : i + 1}
                </div>
                <div className="mt-1.5 text-center" style={{ minWidth: '60px' }}>
                  <div
                    className="font-mono text-[9px] leading-tight"
                    style={{ color: isActive ? level.color : 'rgba(255,255,255,0.3)' }}
                  >
                    {level.name}
                  </div>
                </div>
              </motion.div>
              {i < levels.length - 1 && (
                <div
                  className="w-6 h-px mb-5 mx-0.5 flex-shrink-0"
                  style={{
                    background: i < 1 ? '#D4AF37' : 'rgba(255,255,255,0.1)',
                  }}
                />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default function Dashboard() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <section ref={ref} className="relative py-28 overflow-hidden">
      {/* BG */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gold/4 blur-[120px]" />
      </div>
      <div className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage: 'linear-gradient(#D4AF37 1px, transparent 1px), linear-gradient(90deg, #D4AF37 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <div className="section-line" />
            <span className="text-gold/60 font-mono text-xs tracking-[0.4em] uppercase">Your Progress</span>
            <div className="section-line rotate-180" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl md:text-5xl font-bold text-white"
          >
            Player <span className="gold-gradient">Dashboard</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left column */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            {/* XP */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
            >
              <AnimatedXP isInView={isInView} />
            </motion.div>

            {/* Level map */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
            >
              <LevelMap isInView={isInView} />
            </motion.div>

            {/* Achievements */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
              className="glass-card rounded-xl p-5"
            >
              <div className="text-white/40 font-mono text-xs tracking-widest uppercase mb-4">Achievements</div>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                {achievements.map((ach, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={isInView ? { scale: 1, opacity: 1 } : {}}
                    transition={{ delay: i * 0.07 + 0.5, type: 'spring', stiffness: 200 }}
                    className="flex flex-col items-center gap-2 group"
                  >
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl transition-all duration-300"
                      style={{
                        background: ach.unlocked
                          ? 'linear-gradient(135deg, rgba(212,175,55,0.2), rgba(212,175,55,0.05))'
                          : 'rgba(255,255,255,0.03)',
                        border: `1px solid ${ach.unlocked ? 'rgba(212,175,55,0.4)' : 'rgba(255,255,255,0.05)'}`,
                        filter: ach.unlocked ? 'none' : 'grayscale(1)',
                        opacity: ach.unlocked ? 1 : 0.3,
                        boxShadow: ach.unlocked ? '0 0 20px rgba(212,175,55,0.15)' : 'none',
                      }}
                    >
                      {ach.icon}
                    </div>
                    <span className="text-white/30 font-mono text-[10px] text-center leading-tight">{ach.label}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right column - Leaderboard */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="glass-card rounded-xl p-5"
          >
            <div className="flex items-center justify-between mb-5">
              <div className="text-white/40 font-mono text-xs tracking-widest uppercase">Leaderboard</div>
              <div className="text-gold/50 font-mono text-xs">Global</div>
            </div>

            <div className="flex flex-col gap-2">
              {leaderboard.map((player, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: i * 0.08 + 0.4 }}
                  className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-300 ${
                    player.isUser
                      ? 'bg-gold/10 border border-gold/30'
                      : 'hover:bg-white/3'
                  }`}
                >
                  {/* Rank */}
                  <div
                    className="w-6 text-center font-mono text-xs font-bold"
                    style={{ color: i === 0 ? '#FFD700' : i === 1 ? '#C0C0C0' : i === 2 ? '#CD7F32' : 'rgba(255,255,255,0.3)' }}
                  >
                    {player.rank}
                  </div>

                  {/* Badge */}
                  <div className="text-base">{player.badge}</div>

                  {/* Name & ELO */}
                  <div className="flex-1 min-w-0">
                    <div className={`font-sans text-sm font-medium truncate ${player.isUser ? 'text-gold' : 'text-white/80'}`}>
                      {player.name}
                    </div>
                    <div className="font-mono text-xs text-white/30">{player.elo} ELO</div>
                  </div>

                  {/* Change */}
                  <div
                    className="font-mono text-xs font-bold"
                    style={{ color: player.change.startsWith('+') ? '#4ade80' : '#f87171' }}
                  >
                    {player.change}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Divider + more */}
            <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
              <span className="text-white/20 font-mono text-xs">+2,840 players</span>
              <button className="text-gold/50 font-mono text-xs hover:text-gold transition-colors">View All →</button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
