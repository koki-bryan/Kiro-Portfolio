import { useState } from 'react'
import { motion } from 'motion/react'
import { Reveal } from '../lib/animations'

interface ContactProps {
  dark: boolean
}

export function Contact({ dark }: ContactProps) {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    setTimeout(() => setStatus('sent'), 1500)
  }

  const inputClass = `w-full px-4 py-3 rounded-xl text-sm outline-none border transition-all duration-300 focus:border-[#5C7A3E] focus:ring-2 focus:ring-[#5C7A3E]/15 ${
    dark
      ? 'bg-[#1A1A1A] border-white/8 text-[#F5F0E8] placeholder-[#F5F0E8]/25'
      : 'bg-white border-black/8 text-[#1A1A1A] placeholder-[#1A1A1A]/30'
  }`

  return (
    <section
      id="contact"
      className={`py-32 px-6 ${dark ? 'bg-[#0F0F0F]' : 'bg-[#F5F0E8]'}`}
      aria-label="Contact section"
    >
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="flex items-center gap-3 mb-16">
            <span className="text-xs font-medium tracking-widest uppercase text-[#5C7A3E]">06</span>
            <span className={`text-xs tracking-widest uppercase ${dark ? 'text-[#F5F0E8]/30' : 'text-[#1A1A1A]/30'}`}>Contact</span>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left: info */}
          <div>
            <Reveal>
              <h2 className={`font-display font-700 text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] tracking-tight mb-6 ${dark ? 'text-[#F5F0E8]' : 'text-[#1A1A1A]'}`}>
                Let's build<br />
                <span className="text-[#5C7A3E]">something.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className={`text-base leading-relaxed mb-10 ${dark ? 'text-[#F5F0E8]/55' : 'text-[#1A1A1A]/55'}`}>
                Have a project in mind or just want to say hello? My inbox is always open.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="flex flex-col gap-4">
                <a
                  href="mailto:seanbryan.noces@gmail.com"
                  className={`flex items-center gap-3 text-sm transition-colors duration-300 hover:text-[#5C7A3E] group ${dark ? 'text-[#F5F0E8]/60' : 'text-[#1A1A1A]/60'}`}
                >
                  <span className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-colors duration-300 group-hover:bg-[#5C7A3E]/15 ${dark ? 'bg-white/6' : 'bg-black/5'}`}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </span>
                  seanbryan.noces@gmail.com
                </a>

                <a
                  href="https://github.com/koki-bryan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-3 text-sm transition-colors duration-300 hover:text-[#5C7A3E] group ${dark ? 'text-[#F5F0E8]/60' : 'text-[#1A1A1A]/60'}`}
                >
                  <span className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-colors duration-300 group-hover:bg-[#5C7A3E]/15 ${dark ? 'bg-white/6' : 'bg-black/5'}`}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                  </span>
                  github.com/koki-bryan
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right: form */}
          <Reveal delay={0.1}>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4" aria-label="Contact form">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className={`block text-xs font-medium mb-2 ${dark ? 'text-[#F5F0E8]/50' : 'text-[#1A1A1A]/50'}`}>Name</label>
                  <input
                    id="name"
                    type="text"
                    required
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="email" className={`block text-xs font-medium mb-2 ${dark ? 'text-[#F5F0E8]/50' : 'text-[#1A1A1A]/50'}`}>Email</label>
                  <input
                    id="email"
                    type="email"
                    required
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className={`block text-xs font-medium mb-2 ${dark ? 'text-[#F5F0E8]/50' : 'text-[#1A1A1A]/50'}`}>Message</label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  placeholder="Tell me about your project..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className={`${inputClass} resize-none`}
                />
              </div>

              <motion.button
                type="submit"
                disabled={status !== 'idle'}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-3.5 rounded-xl text-sm font-medium tracking-wide transition-all duration-300 ${
                  status === 'sent'
                    ? 'bg-[#5C7A3E] text-[#F5F0E8] cursor-default'
                    : 'bg-[#5C7A3E] text-[#F5F0E8] hover:bg-[#4A5C3A] disabled:opacity-60'
                }`}
              >
                {status === 'idle' && 'Send Message'}
                {status === 'sending' && 'Sending...'}
                {status === 'sent' && '✓ Message Sent'}
              </motion.button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
