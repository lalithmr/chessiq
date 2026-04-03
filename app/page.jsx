'use client'

import dynamic from 'next/dynamic'
import { Suspense } from 'react'
import Navbar from '../components/Navbar'
import ParallaxSections from '../components/ParallaxSections'
import Features from '../components/Features'
import Dashboard from '../components/Dashboard'
import FinalCTA from '../components/FinalCTA'
import Footer from '../components/Footer'

const Hero3D = dynamic(() => import('../components/Hero3D'), {
  ssr: false,
  loading: () => (
    <div className="h-screen w-full flex items-center justify-center bg-obsidian">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-2 border-gold border-t-transparent rounded-full animate-spin" />
        <p className="text-gold/60 font-mono text-sm tracking-widest uppercase">Loading CHESSIQ</p>
      </div>
    </div>
  )
})

export default function Home() {
  return (
    <main className="relative bg-obsidian overflow-x-hidden">
      <Navbar />
      <Hero3D />
      <ParallaxSections />
      <Features />
      <Dashboard />
      <FinalCTA />
      <Footer />
    </main>
  )
}
