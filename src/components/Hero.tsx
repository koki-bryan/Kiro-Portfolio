import { motion } from 'motion/react'

interface HeroProps {
  dark: boolean
}

export function Hero({ dark }: HeroProps) {
  return (
    <section
      id="home"
      className={`relative min-h-screen flex flex-col justify-center overflow-hidden px-6 ${dark ? 'bg-[#0F0F0F]' : 'bg-[#F5F0E8]'}`}
      aria-label="Hero section"
    >
      {/* Background watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <motion.span
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: dark ? 0.04 : 0.06, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-800 text-[22vw] leading-none tracking-tighter text-[#5C7A3E] whitespace-nowrap"
          aria-hidden="true"
        >
          FOLIO
        </motion.span>
      </div>

      <div className="relative max-w-6xl mx-auto w-full pt-24">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center gap-3 mb-8"
        >
          <span className="block w-8 h-px bg-[#5C7A3E]" />
          <span className={`text-sm font-medium tracking-widest uppercase ${dark ? 'text-[#F5F0E8]/50' : 'text-[#1A1A1A]/40'}`}>
            Full Stack Developer
          </span>
        </motion.div>

        {/* Name */}
        <div className="overflow-hidden mb-2">
          <motion.h1
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className={`font-display font-800 text-[clamp(3.5rem,10vw,9rem)] leading-[0.9] tracking-tight ${dark ? 'text-[#F5F0E8]' : 'text-[#1A1A1A]'}`}
          >
            Sean
          </motion.h1>
        </div>
        <div className="overflow-hidden mb-10">
          <motion.h1
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-800 text-[clamp(3.5rem,10vw,9rem)] leading-[0.9] tracking-tight text-[#5C7A3E]"
          >
            Bryan.
          </motion.h1>
        </div>

        {/* Value prop + CTA */}
        <div className="flex flex-col md:flex-row md:items-end gap-8 md:gap-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className={`max-w-sm text-base leading-relaxed ${dark ? 'text-[#F5F0E8]/60' : 'text-[#1A1A1A]/55'}`}
          >
            I build fast, thoughtful digital products — from pixel-perfect interfaces to robust backend systems.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.85 }}
            className="flex items-center gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 bg-[#5C7A3E] text-[#F5F0E8] px-6 py-3 rounded-full text-sm font-medium tracking-wide hover:bg-[#4A5C3A] transition-all duration-300 hover:gap-4"
            >
              View Work
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
            <a
              href="#contact"
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium tracking-wide border transition-all duration-300 ${
                dark
                  ? 'border-white/15 text-[#F5F0E8]/70 hover:border-white/40 hover:text-[#F5F0E8]'
                  : 'border-black/15 text-[#1A1A1A]/60 hover:border-black/40 hover:text-[#1A1A1A]'
              }`}
            >
              Get in Touch
            </a>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="absolute bottom-10 right-0 flex flex-col items-center gap-2"
        >
          <span className={`text-xs tracking-widest uppercase rotate-90 origin-center ${dark ? 'text-[#F5F0E8]/30' : 'text-[#1A1A1A]/30'}`}>
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
            className="w-px h-10 bg-gradient-to-b from-[#5C7A3E] to-transparent"
          />
        </motion.div>
      </div>
    </section>
  )
}
