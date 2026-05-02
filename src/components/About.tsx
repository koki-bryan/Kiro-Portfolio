import { motion } from "motion/react";
import { Reveal, fadeUp, stagger } from "../lib/animations";
import { highlights } from "../lib/data";
import pfp from "/pfp.jpg";

interface AboutProps {
  dark: boolean;
}

export function About({ dark }: AboutProps) {
  return (
    <section
      id="about"
      className={`py-32 px-6 ${dark ? "bg-[#111111]" : "bg-[#EDEAE0]"}`}
      aria-label="About section"
    >
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="flex items-center gap-3 mb-16">
            <span className="text-xs font-medium tracking-widest uppercase text-[#5C7A3E]">
              01
            </span>
            <span
              className={`text-xs tracking-widest uppercase ${dark ? "text-[#F5F0E8]/30" : "text-[#1A1A1A]/30"}`}
            >
              About
            </span>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left: text */}
          <div>
            <Reveal>
              <h2
                className={`font-display font-700 text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] tracking-tight mb-8 ${dark ? "text-[#F5F0E8]" : "text-[#1A1A1A]"}`}
              >
                Building things
                <br />
                <span className="text-[#5C7A3E]">that matter.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <p
                className={`text-base leading-relaxed mb-4 ${dark ? "text-[#F5F0E8]/60" : "text-[#1A1A1A]/60"}`}
              >
                I'm Sean Bryan, a full stack developer based in the Philippines
                with a passion for crafting clean, performant web applications.
                I work across the entire stack — from designing intuitive React
                interfaces to architecting scalable Python and Node.js backends.
              </p>
              <p
                className={`text-base leading-relaxed mb-10 ${dark ? "text-[#F5F0E8]/60" : "text-[#1A1A1A]/60"}`}
              >
                I believe great software is invisible — it just works, feels
                natural, and solves real problems. My approach blends
                engineering rigor with a designer's eye for detail.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <a
                href="https://github.com/koki-bryan"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#5C7A3E] hover:text-[#C4714A] transition-colors duration-300 group"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                </svg>
                github.com/koki-bryan
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300"
                >
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="7 7 17 7 17 17" />
                </svg>
              </a>
            </Reveal>
          </div>

          {/* Right: photo + highlights */}
          <div className="flex flex-col gap-8">
            {/* Photo placeholder */}
            <Reveal delay={0.15}>
              <div
                className={`aspect-[4/3] rounded-2xl overflow-hidden ${dark ? "bg-[#1E1E1E]" : "bg-[#D8D3C8]"}`}
              >
                {(() => {
                  const photo = pfp; // 👈 swap null → profilePhoto when ready

                  return photo ? (
                    <img
                      src={photo}
                      alt="Sean Bryan — Full Stack Developer"
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="text-center">
                        <div
                          className={`w-20 h-20 rounded-full mx-auto mb-3 ${dark ? "bg-[#2A2A2A]" : "bg-[#C4BFB4]"} flex items-center justify-center`}
                        >
                          <svg
                            width="32"
                            height="32"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke={dark ? "#F5F0E8" : "#1A1A1A"}
                            strokeWidth="1.5"
                            opacity="0.4"
                          >
                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                            <circle cx="12" cy="7" r="4" />
                          </svg>
                        </div>
                        <p
                          className={`text-xs ${dark ? "text-[#F5F0E8]/20" : "text-[#1A1A1A]/25"}`}
                        >
                          [Photo Placeholder]
                        </p>
                      </div>
                    </div>
                  );
                })()}
              </div>
            </Reveal>

            {/* Highlights */}
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="grid grid-cols-1 gap-3"
            >
              {highlights.map((h) => (
                <motion.div
                  key={h.label}
                  variants={fadeUp}
                  className={`flex items-center gap-4 p-4 rounded-xl transition-all duration-300 group cursor-default ${
                    dark
                      ? "bg-[#1A1A1A] hover:bg-[#222222]"
                      : "bg-[#F5F0E8] hover:bg-white"
                  }`}
                >
                  <div
                    className={`flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center transition-colors duration-300 ${
                      dark
                        ? "bg-[#5C7A3E]/15 text-[#5C7A3E] group-hover:bg-[#5C7A3E]/25"
                        : "bg-[#5C7A3E]/10 text-[#5C7A3E] group-hover:bg-[#5C7A3E]/20"
                    }`}
                  >
                    {h.icon}
                  </div>
                  <div>
                    <p
                      className={`text-sm font-medium ${dark ? "text-[#F5F0E8]" : "text-[#1A1A1A]"}`}
                    >
                      {h.label}
                    </p>
                    <p
                      className={`text-xs ${dark ? "text-[#F5F0E8]/40" : "text-[#1A1A1A]/40"}`}
                    >
                      {h.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
