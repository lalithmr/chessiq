'use client'

export default function Footer() {
  return (
    <footer className="relative border-t border-gold/10 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-6 h-6">
              <svg viewBox="0 0 32 32" fill="none">
                <path d="M16 2L19 8H25L20 12L22 18L16 14L10 18L12 12L7 8H13L16 2Z" fill="#D4AF37" />
                <rect x="10" y="24" width="12" height="3" rx="1" fill="#D4AF37" opacity="0.7" />
              </svg>
            </div>
            <span className="font-display font-bold tracking-widest text-white text-sm">
              CHESS<span className="text-gold">IQ</span>
            </span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6">
            {['Academy', 'Pricing', 'Blog', 'Privacy', 'Terms'].map((l) => (
              <a key={l} href="#" className="text-white/30 hover:text-gold transition-colors font-sans text-xs tracking-wide">
                {l}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-white/20 font-mono text-xs">
            © 2025 CHESSIQ
          </div>
        </div>
      </div>
    </footer>
  )
}
