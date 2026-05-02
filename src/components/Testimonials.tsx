import { Reveal } from '../lib/animations'
import { testimonials } from '../lib/data'

interface TestimonialsProps {
  dark: boolean
}

export function Testimonials({ dark }: TestimonialsProps) {
  return (
    <section
      className={`py-32 px-6 ${dark ? 'bg-[#111111]' : 'bg-[#EDEAE0]'}`}
      aria-label="Testimonials section"
    >
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="flex items-center gap-3 mb-16">
            <span className="text-xs font-medium tracking-widest uppercase text-[#5C7A3E]">05</span>
            <span className={`text-xs tracking-widest uppercase ${dark ? 'text-[#F5F0E8]/30' : 'text-[#1A1A1A]/30'}`}>Testimonials</span>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <blockquote
                className={`relative p-7 rounded-2xl flex flex-col h-full border transition-all duration-300 hover:-translate-y-1 ${
                  dark ? 'bg-[#141414] border-white/6' : 'bg-white border-black/6'
                }`}
              >
                <span className="font-display font-800 text-6xl leading-none text-[#5C7A3E]/20 mb-2 select-none" aria-hidden="true">"</span>
                <p className={`text-sm leading-relaxed flex-1 mb-6 ${dark ? 'text-[#F5F0E8]/65' : 'text-[#1A1A1A]/65'}`}>
                  {t.quote}
                </p>
                <footer>
                  <p className={`text-sm font-medium ${dark ? 'text-[#F5F0E8]' : 'text-[#1A1A1A]'}`}>{t.name}</p>
                  <p className={`text-xs mt-0.5 ${dark ? 'text-[#F5F0E8]/40' : 'text-[#1A1A1A]/40'}`}>{t.role}</p>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
