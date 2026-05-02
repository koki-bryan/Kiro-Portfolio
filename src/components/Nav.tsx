import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { useScrollSpy } from '../lib/hooks'
import { navLinks } from '../lib/data'

interface NavProps {
  dark: boolean
  toggleDark: () => void
}

export function Nav({ dark, toggleDark }: NavProps) {
  const active = useScrollSpy(navLinks)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? dark
            ? 'bg-[#0F0F0F]/90 backdrop-blur-md border-b border-white/5'
            : 'bg-[#F5F0E8]/90 backdrop-blur-md border-b border-black/5'
          : 'bg-transparent'
      }`}
      role="banner"
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between" aria-label="Main navigation">
        {/* Logo */}
        <a href="#home" className="font-display font-800 text-lg tracking-tight group">
          <span className={dark ? 'text-[#F5F0E8]' : 'text-[#1A1A1A]'}>SB</span>
          <span className="text-[#5C7A3E] group-hover:text-[#C4714A] transition-colors duration-300">.</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8" role="list">
          {navLinks.map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={`text-sm font-medium capitalize tracking-wide transition-all duration-300 relative after:absolute after:bottom-0 after:left-0 after:h-px after:bg-[#5C7A3E] after:transition-all after:duration-300 ${
                  active === id
                    ? 'text-[#5C7A3E] after:w-full'
                    : dark
                    ? 'text-[#F5F0E8]/60 hover:text-[#F5F0E8] after:w-0 hover:after:w-full'
                    : 'text-[#1A1A1A]/50 hover:text-[#1A1A1A] after:w-0 hover:after:w-full'
                }`}
              >
                {id}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          {/* Dark mode toggle */}
          <button
            onClick={toggleDark}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
              dark ? 'bg-white/10 hover:bg-white/20 text-[#F5F0E8]' : 'bg-black/5 hover:bg-black/10 text-[#1A1A1A]'
            }`}
          >
            {dark ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>

          {/* Mobile hamburger */}
          <button
            className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span className={`block h-px w-6 transition-all duration-300 ${dark ? 'bg-[#F5F0E8]' : 'bg-[#1A1A1A]'} ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block h-px w-6 transition-all duration-300 ${dark ? 'bg-[#F5F0E8]' : 'bg-[#1A1A1A]'} ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block h-px w-6 transition-all duration-300 ${dark ? 'bg-[#F5F0E8]' : 'bg-[#1A1A1A]'} ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className={`md:hidden overflow-hidden ${dark ? 'bg-[#0F0F0F]/95' : 'bg-[#F5F0E8]/95'} backdrop-blur-md`}
          >
            <ul className="px-6 py-4 flex flex-col gap-4">
              {navLinks.map((id) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={() => setMenuOpen(false)}
                    className={`text-base font-medium capitalize block py-1 transition-colors duration-200 ${
                      active === id ? 'text-[#5C7A3E]' : dark ? 'text-[#F5F0E8]/70' : 'text-[#1A1A1A]/60'
                    }`}
                  >
                    {id}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
