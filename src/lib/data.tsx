import type { Project, Experience, Testimonial } from "./types";

export const projects: Project[] = [
  {
    name: "DevFlow",
    description:
      "A full-stack project management tool built for developer teams — real-time updates, kanban boards, and GitHub integration.",
    stack: ["React", "Express", "PostgreSQL", "Socket.io"],
    demo: "#",
    github: "https://github.com/koki-bryan",
    year: "2024",
  },
  {
    name: "PulseAPI",
    description:
      "RESTful API monitoring dashboard with uptime tracking, latency graphs, and automated alerting via webhooks.",
    stack: ["Python", "FastAPI", "Redis", "React"],
    demo: "#",
    github: "https://github.com/koki-bryan",
    year: "2024",
  },
  {
    name: "Folio CMS",
    description:
      "Headless content management system with a drag-and-drop editor, media library, and multi-tenant support.",
    stack: ["React", "Node.js", "MongoDB", "AWS S3"],
    demo: "#",
    github: "https://github.com/koki-bryan",
    year: "2023",
  },
];

export const experiences: Experience[] = [
  {
    company: "[Company Name]",
    role: "Full Stack Developer",
    period: "2023 — Present",
    achievements: [
      "Architected and shipped a customer-facing dashboard serving 10k+ monthly active users.",
      "Reduced API response times by 40% through query optimization and Redis caching.",
    ],
  },
  {
    company: "[Previous Company]",
    role: "Frontend Developer",
    period: "2021 — 2023",
    achievements: [
      "Led migration from legacy jQuery codebase to React, improving maintainability and performance.",
      "Collaborated with design team to build a reusable component library used across 5 products.",
    ],
  },
  {
    company: "[Freelance / Agency]",
    role: "Web Developer",
    period: "2019 — 2021",
    achievements: [
      "Delivered 20+ client websites with a focus on performance and accessibility.",
      "Built custom Python automation scripts that saved clients 10+ hours per week.",
    ],
  },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "Sean has an exceptional ability to translate complex requirements into clean, maintainable code. He's one of the most reliable engineers I've worked with.",
    name: "John Doe",
    role: "Engineering Manager, [Company]",
  },
  {
    quote:
      "Working with Sean was a pleasure. He brings both technical depth and a strong design sensibility — rare in a full-stack developer.",
    name: "Jane Doe",
    role: "Product Lead, [Company]",
  },
  {
    quote:
      "Sean delivered our project ahead of schedule and exceeded every expectation. His Python work saved us countless hours of manual processing.",
    name: "Kiro Sheesh",
    role: "Founder, [Startup]",
  },
];

export const skills = {
  technical: [
    { name: "React", level: 92 },
    { name: "TypeScript", level: 85 },
    { name: "Python", level: 88 },
    { name: "Express / Node.js", level: 83 },
    { name: "PostgreSQL", level: 78 },
    { name: "REST APIs", level: 90 },
  ],
  tools: ["Git", "Docker", "AWS", "Figma", "Linux", "Redis", "MongoDB", "Vite"],
  soft: [
    "Problem Solving",
    "System Design",
    "Team Collaboration",
    "Technical Writing",
    "Mentoring",
  ],
};

export const highlights = [
  {
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
    label: "Performance-first",
    desc: "Every millisecond matters.",
  },
  {
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
    label: "Detail-oriented",
    desc: "Precision in code and design.",
  },
  {
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    label: "Collaborative",
    desc: "Great products are team efforts.",
  },
  {
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18M9 21V9" />
      </svg>
    ),
    label: "Systems thinker",
    desc: "Architecture before implementation.",
  },
  {
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 22V12" />
        <path d="M12 12C12 12 7 9.5 7 5a5 5 0 0 1 10 0c0 4.5-5 7-5 7z" />
        <path d="M9 18c-1.5.5-3 .8-4 .5" />
        <path d="M15 18c1.5.5 3 .8 4 .5" />
      </svg>
    ),
    label: "Always learning",
    desc: "Curiosity drives growth.",
  },
];

export const navLinks = [
  "home",
  "about",
  "skills",
  "projects",
  "experience",
  "contact",
];
