import { Reveal } from "../lib/animations";
import { skills } from "../lib/data";

interface SkillsProps {
  dark: boolean;
}

const stats = [
  { num: "5+", label: "Years exp." },
  { num: "20+", label: "Projects" },
  { num: "4", label: "Layers owned" },
  { num: "∞", label: "Curiosity" },
];

interface ChipProps {
  label: string;
  primary?: boolean;
  dark: boolean;
}

function Chip({ label, primary, dark }: ChipProps) {
  return (
    <span
      className={`text-sm font-medium px-3.5 py-1.5 rounded-full border transition-all duration-300 cursor-default ${
        primary
          ? dark
            ? "bg-[#5C7A3E]/20 border-[#8AAD5E]/40 text-[#8AAD5E]"
            : "bg-[#5C7A3E]/10 border-[#5C7A3E]/35 text-[#3d5429]"
          : dark
            ? "bg-white/4 border-white/10 text-[#F5F0E8]/60 hover:border-[#5C7A3E]/40 hover:text-[#8AAD5E]"
            : "bg-black/3 border-black/10 text-[#1A1A1A]/60 hover:border-[#5C7A3E]/40 hover:text-[#3d5429]"
      }`}
    >
      {label}
    </span>
  );
}

export function Skills({ dark }: SkillsProps) {
  return (
    <section
      id="skills"
      className={`py-32 px-6 ${dark ? "bg-[#0F0F0F]" : "bg-[#F5F0E8]"}`}
      aria-label="Skills section"
    >
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="flex items-center gap-3 mb-16">
            <span className="text-xs font-medium tracking-widest uppercase text-[#5C7A3E]">
              02
            </span>
            <span
              className={`text-xs tracking-widest uppercase ${dark ? "text-[#F5F0E8]/30" : "text-[#1A1A1A]/30"}`}
            >
              Skills
            </span>
          </div>
        </Reveal>

        <Reveal>
          <h2
            className={`font-display font-700 text-[clamp(2rem,4vw,3.5rem)] leading-tight tracking-tight mb-12 ${dark ? "text-[#F5F0E8]" : "text-[#1A1A1A]"}`}
          >
            Full-stack
            <br />
            <span className="text-[#5C7A3E]">Toolkit</span>
          </h2>
        </Reveal>

        {/* Stack layers grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          {/* Frontend — spans full width */}
          <Reveal>
            <div
              className={`md:col-span-2 p-6 rounded-2xl border ${dark ? "bg-[#141414] border-white/6" : "bg-white border-black/6"}`}
            >
              <p
                className={`text-xs font-medium tracking-widest uppercase mb-4 ${dark ? "text-[#F5F0E8]/30" : "text-[#1A1A1A]/30"}`}
              >
                Frontend
              </p>
              <div className="flex flex-wrap gap-2">
                {["React", "TypeScript"].map((t) => (
                  <Chip key={t} label={t} primary dark={dark} />
                ))}
                {["Tailwind CSS", "Figma", "Vite"].map((t) => (
                  <Chip key={t} label={t} dark={dark} />
                ))}
              </div>
            </div>
          </Reveal>

          {/* Backend */}
          <Reveal delay={0.05}>
            <div
              className={`p-6 rounded-2xl border ${dark ? "bg-[#141414] border-white/6" : "bg-white border-black/6"}`}
            >
              <p
                className={`text-xs font-medium tracking-widest uppercase mb-4 ${dark ? "text-[#F5F0E8]/30" : "text-[#1A1A1A]/30"}`}
              >
                Backend
              </p>
              <div className="flex flex-wrap gap-2">
                {["Python", "Express / Node.js"].map((t) => (
                  <Chip key={t} label={t} primary dark={dark} />
                ))}
                {["REST APIs", "FastAPI", "PHP"].map((t) => (
                  <Chip key={t} label={t} dark={dark} />
                ))}
              </div>
            </div>
          </Reveal>

          {/* Data */}
          <Reveal delay={0.1}>
            <div
              className={`p-6 rounded-2xl border ${dark ? "bg-[#141414] border-white/6" : "bg-white border-black/6"}`}
            >
              <p
                className={`text-xs font-medium tracking-widest uppercase mb-4 ${dark ? "text-[#F5F0E8]/30" : "text-[#1A1A1A]/30"}`}
              >
                Data & Storage
              </p>
              <div className="flex flex-wrap gap-2">
                {["PostgreSQL"].map((t) => (
                  <Chip key={t} label={t} primary dark={dark} />
                ))}
                {["Redis", "MongoDB", "AWS S3"].map((t) => (
                  <Chip key={t} label={t} dark={dark} />
                ))}
              </div>
            </div>
          </Reveal>

          {/* DevOps */}
          <Reveal delay={0.15}>
            <div
              className={`p-6 rounded-2xl border ${dark ? "bg-[#141414] border-white/6" : "bg-white border-black/6"}`}
            >
              <p
                className={`text-xs font-medium tracking-widest uppercase mb-4 ${dark ? "text-[#F5F0E8]/30" : "text-[#1A1A1A]/30"}`}
              >
                DevOps & Tooling
              </p>
              <div className="flex flex-wrap gap-2">
                {["Git", "Docker", "AWS", "Linux", "Postman", "NGINX"].map(
                  (t) => (
                    <Chip key={t} label={t} dark={dark} />
                  ),
                )}
              </div>
            </div>
          </Reveal>

          {/* Strengths */}
          <Reveal delay={0.2}>
            <div
              className={`p-6 rounded-2xl border ${dark ? "bg-[#141414] border-white/6" : "bg-white border-black/6"}`}
            >
              <p
                className={`text-xs font-medium tracking-widest uppercase mb-4 ${dark ? "text-[#F5F0E8]/30" : "text-[#1A1A1A]/30"}`}
              >
                Strengths
              </p>
              <div className="flex flex-col">
                {skills.soft.map((s, i) => (
                  <div
                    key={s}
                    className={`flex items-center gap-3 py-2.5 text-sm ${
                      dark ? "text-[#F5F0E8]/60" : "text-[#1A1A1A]/60"
                    } ${i < skills.soft.length - 1 ? `border-b ${dark ? "border-white/6" : "border-black/6"}` : ""}`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#5C7A3E] flex-shrink-0" />
                    {s}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Stats */}
          <Reveal delay={0.25}>
            <div
              className={`p-6 rounded-2xl border grid grid-cols-2 gap-px ${dark ? "bg-white/6 border-white/6" : "bg-black/6 border-black/6"}`}
            >
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className={`flex flex-col items-center justify-center p-5 ${dark ? "bg-[#141414]" : "bg-white"} first:rounded-tl-xl [&:nth-child(2)]:rounded-tr-xl [&:nth-child(3)]:rounded-bl-xl last:rounded-br-xl`}
                >
                  <span
                    className={`font-display font-700 text-2xl ${dark ? "text-[#F5F0E8]" : "text-[#1A1A1A]"}`}
                  >
                    {stat.num}
                  </span>
                  <span
                    className={`text-xs mt-1 ${dark ? "text-[#F5F0E8]/30" : "text-[#1A1A1A]/30"}`}
                  >
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
