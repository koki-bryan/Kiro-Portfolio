import { motion } from "motion/react";
import { Reveal } from "../lib/animations";
import { projects } from "../lib/data";
import type { Project } from "../lib/types";

interface ProjectCardProps {
  project: Project;
  dark: boolean;
  index: number;
}

function ProjectCard({ project, dark, index }: ProjectCardProps) {
  return (
    <Reveal delay={index * 0.1}>
      <motion.article
        whileHover={{ y: -6 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className={`group relative flex flex-col h-full rounded-2xl overflow-hidden border transition-all duration-500 ${
          dark
            ? "bg-[#141414] border-white/6 hover:border-[#5C7A3E]/40"
            : "bg-white border-black/6 hover:border-[#5C7A3E]/40"
        }`}
        aria-label={`Project: ${project.name}`}
      >
        {/* Top accent bar */}
        <div className="h-1 w-full bg-gradient-to-r from-[#5C7A3E] to-[#8AAD5E] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Preview */}
        <div
          className={`aspect-video w-full ${dark ? "bg-[#1E1E1E]" : "bg-[#EDEAE0]"} relative overflow-hidden`}
        >
          {project.image ? (
            <img
              src={project.image}
              alt={`${project.name} preview`}
              className="w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <span
                className={`font-display font-800 text-[5rem] leading-none tracking-tighter opacity-5 select-none ${dark ? "text-[#F5F0E8]" : "text-[#1A1A1A]"}`}
              >
                {project.name.slice(0, 2).toUpperCase()}
              </span>
              <span
                className={`text-xs absolute ${dark ? "text-[#F5F0E8]/20" : "text-[#1A1A1A]/20"}`}
              >
                [Project Preview]
              </span>
            </div>
          )}
          <span
            className={`absolute top-3 right-3 text-xs font-medium px-2 py-1 rounded-full z-10 ${dark ? "bg-black/40 text-[#F5F0E8]/50" : "bg-white/60 text-[#1A1A1A]/50"} backdrop-blur-sm`}
          >
            {project.year}
          </span>
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col flex-1">
          <h3
            className={`font-display font-700 text-xl mb-2 ${dark ? "text-[#F5F0E8]" : "text-[#1A1A1A]"}`}
          >
            {project.name}
          </h3>
          <p
            className={`text-sm leading-relaxed mb-5 flex-1 ${dark ? "text-[#F5F0E8]/55" : "text-[#1A1A1A]/55"}`}
          >
            {project.description}
          </p>

          {/* Stack tags */}
          <div className="flex flex-wrap gap-1.5 mb-6">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                  dark
                    ? "bg-[#5C7A3E]/15 text-[#8AAD5E]"
                    : "bg-[#5C7A3E]/10 text-[#4A5C3A]"
                }`}
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="flex items-center gap-4 pt-4 border-t border-current/5">
            {project.demo && project.demo !== "#" && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5C7A3E] hover:text-[#C4714A] transition-colors duration-300 group/link"
              >
                Live Demo
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform duration-300"
                >
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="7 7 17 7 17 17" />
                </svg>
              </a>
            )}
            {project.github && project.github !== "#" && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 text-xs font-medium transition-colors duration-300 ${
                  dark
                    ? "text-[#F5F0E8]/40 hover:text-[#F5F0E8]"
                    : "text-[#1A1A1A]/40 hover:text-[#1A1A1A]"
                }`}
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                </svg>
                GitHub
              </a>
            )}
            {(!project.demo || project.demo === "#") &&
              (!project.github || project.github === "#") && (
                <span
                  className={`text-xs ${dark ? "text-[#F5F0E8]/20" : "text-[#1A1A1A]/20"}`}
                >
                  Coming soon
                </span>
              )}
          </div>
        </div>
      </motion.article>
    </Reveal>
  );
}

interface ProjectsProps {
  dark: boolean;
}

export function Projects({ dark }: ProjectsProps) {
  return (
    <section
      id="projects"
      className={`py-32 px-6 ${dark ? "bg-[#111111]" : "bg-[#EDEAE0]"}`}
      aria-label="Projects section"
    >
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs font-medium tracking-widest uppercase text-[#5C7A3E]">
              03
            </span>
            <span
              className={`text-xs tracking-widest uppercase ${dark ? "text-[#F5F0E8]/30" : "text-[#1A1A1A]/30"}`}
            >
              Projects
            </span>
          </div>
        </Reveal>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <Reveal>
            <h2
              className={`font-display font-700 text-[clamp(2rem,4vw,3.5rem)] leading-tight tracking-tight ${dark ? "text-[#F5F0E8]" : "text-[#1A1A1A]"}`}
            >
              Selected
              <br />
              <span className="text-[#5C7A3E]">Work</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <a
              href="https://github.com/koki-bryan"
              target="_blank"
              rel="noopener noreferrer"
              className={`text-sm font-medium transition-colors duration-300 hover:text-[#5C7A3E] ${dark ? "text-[#F5F0E8]/40" : "text-[#1A1A1A]/40"}`}
            >
              View all on GitHub →
            </a>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <ProjectCard key={p.name} project={p} dark={dark} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
