import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { Reveal } from '../lib/animations'
import { skills } from '../lib/data'

interface SkillBarProps {
  name: string
  level: number
  dark: boolean
  delay?: number
}

function SkillBar({ name, level, dark, delay = 0 }: SkillBarProps) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <div ref={ref} className="mb-5">
      <div className="flex justify-between items-center mb-2">
        <span className={`text-sm font-medium ${dark ? 'text-[#F5F0E8]' : 'text-[#1A1A1A]'}`}>{name}</span>
        <span className="text-xs text-[#5C7A3E] font-medium">{level}%</span>
      </div>
      <div className={`h-1.5 rounded-full overflow-hidden ${dark ? 'bg-white/8' : 'bg-black/8'}`}>
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
          className="h-full rounded-full bg-gradient-to-r from-[#5C7A3E] to-[#8AAD5E]"
        />
      </div>
    </div>
  )
}

interface SkillsProps {
  dark: boolean
}

export function Skills({ dark }: SkillsProps) {
  return (
    <section
      id="skills"
      className={`py-32 px-6 ${dark ? 'bg-[#0F0F0F]' : 'bg-[#F5F0E8]'}`}
      aria-label="Skills section"
    >
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="flex items-center gap-3 mb-16">
            <span className="text-xs font-medium tracking-widest uppercase text-[#5C7A3E]">02</span>
            <span className={`text-xs tracking-widest uppercase ${dark ? 'text-[#F5F0E8]/30' : 'text-[#1A1A1A]/30'}`}>Skills</span>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Technical skills with bars */}
          <div className="lg:col-span-2">
            <Reveal>
              <h2 className={`font-display font-700 text-[clamp(2rem,4vw,3.5rem)] leading-tight tracking-tight mb-10 ${dark ? 'text-[#F5F0E8]' : 'text-[#1A1A1A]'}`}>
                Technical<br /><span className="text-[#5C7A3E]">Proficiency</span>
              </h2>
            </Reveal>
            <div>
              {skills.technical.map((s, i) => (
                <SkillBar key={s.name} name={s.name} level={s.level} dark={dark} delay={i * 0.08} />
              ))}
            </div>
          </div>

          {/* Tools + Soft skills + Stats */}
          <div className="flex flex-col gap-10">
            <Reveal delay={0.1}>
              <div>
                <h3 className={`text-xs font-medium tracking-widest uppercase mb-5 ${dark ? 'text-[#F5F0E8]/40' : 'text-[#1A1A1A]/40'}`}>
                  Tools & Platforms
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skills.tools.map((t) => (
                    <span
                      key={t}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all duration-300 hover:border-[#5C7A3E] hover:text-[#5C7A3E] cursor-default ${
                        dark
                          ? 'border-white/10 text-[#F5F0E8]/60 bg-white/4'
                          : 'border-black/10 text-[#1A1A1A]/60 bg-black/3'
                      }`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div>
                <h3 className={`text-xs font-medium tracking-widest uppercase mb-5 ${dark ? 'text-[#F5F0E8]/40' : 'text-[#1A1A1A]/40'}`}>
                  Soft Skills
                </h3>
                <div className="flex flex-col gap-2">
                  {skills.soft.map((s) => (
                    <div key={s} className={`flex items-center gap-3 text-sm ${dark ? 'text-[#F5F0E8]/70' : 'text-[#1A1A1A]/70'}`}>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#5C7A3E] flex-shrink-0" />
                      {s}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.3}>
              <div className={`p-6 rounded-2xl ${dark ? 'bg-[#1A1A1A]' : 'bg-[#EDEAE0]'}`}>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { num: '5+', label: 'Years exp.' },
                    { num: '20+', label: 'Projects' },
                    { num: '3', label: 'Core stacks' },
                    { num: '∞', label: 'Curiosity' },
                  ].map((stat) => (
                    <div key={stat.label} className="text-center">
                      <p className={`font-display font-700 text-2xl ${dark ? 'text-[#F5F0E8]' : 'text-[#1A1A1A]'}`}>{stat.num}</p>
                      <p className={`text-xs mt-0.5 ${dark ? 'text-[#F5F0E8]/40' : 'text-[#1A1A1A]/40'}`}>{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
