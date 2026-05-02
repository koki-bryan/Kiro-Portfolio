import { Reveal } from '../lib/animations'
import { experiences } from '../lib/data'

interface ExperienceProps {
  dark: boolean
}

export function Experience({ dark }: ExperienceProps) {
  return (
    <section
      id="experience"
      className={`py-32 px-6 ${dark ? 'bg-[#0F0F0F]' : 'bg-[#F5F0E8]'}`}
      aria-label="Experience section"
    >
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="flex items-center gap-3 mb-16">
            <span className="text-xs font-medium tracking-widest uppercase text-[#5C7A3E]">04</span>
            <span className={`text-xs tracking-widest uppercase ${dark ? 'text-[#F5F0E8]/30' : 'text-[#1A1A1A]/30'}`}>Experience</span>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-20">
          <div className="lg:col-span-2">
            <Reveal>
              <h2 className={`font-display font-700 text-[clamp(2rem,4vw,3.5rem)] leading-tight tracking-tight ${dark ? 'text-[#F5F0E8]' : 'text-[#1A1A1A]'}`}>
                Where I've<br /><span className="text-[#5C7A3E]">Worked</span>
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-3">
            <div className="relative">
              {/* Timeline line */}
              <div className={`absolute left-0 top-2 bottom-2 w-px ${dark ? 'bg-white/8' : 'bg-black/8'}`} />

              <div className="flex flex-col gap-12 pl-8">
                {experiences.map((exp, i) => (
                  <Reveal key={exp.company} delay={i * 0.1}>
                    <article className="relative">
                      {/* Timeline dot */}
                      <div className="absolute -left-8 top-1.5 w-2 h-2 rounded-full bg-[#5C7A3E] ring-4 ring-[#5C7A3E]/20" />

                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-3">
                        <div>
                          <h3 className={`font-display font-600 text-lg ${dark ? 'text-[#F5F0E8]' : 'text-[#1A1A1A]'}`}>{exp.role}</h3>
                          <p className="text-[#5C7A3E] text-sm font-medium">{exp.company}</p>
                        </div>
                        <span className={`text-xs font-medium px-3 py-1 rounded-full flex-shrink-0 ${dark ? 'bg-white/6 text-[#F5F0E8]/50' : 'bg-black/5 text-[#1A1A1A]/50'}`}>
                          {exp.period}
                        </span>
                      </div>

                      <ul className="flex flex-col gap-2">
                        {exp.achievements.map((a, j) => (
                          <li key={j} className={`flex items-start gap-2.5 text-sm leading-relaxed ${dark ? 'text-[#F5F0E8]/55' : 'text-[#1A1A1A]/55'}`}>
                            <span className="w-1 h-1 rounded-full bg-[#5C7A3E]/60 flex-shrink-0 mt-2" />
                            {a}
                          </li>
                        ))}
                      </ul>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
