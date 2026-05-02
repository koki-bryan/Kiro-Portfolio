import type { Project, Experience, Testimonial } from "./types";
import pic1 from "/resumind.png";
import pic2 from "/prefixTree.png";
import pic3 from "/fi-track.png";

export const projects: Project[] = [
  {
    name: "Resumind",
    description:
      "AI-powered resume analyzer that surfaces gaps in keywords, structure, and ATS compatibility — built on Puter's client-side AI with zero backend.",
    stack: ["React", "Puter", "Tailwind CSS"],
    demo: "https://ai-resume-analyzer-eight-delta.vercel.app/",
    github: "https://github.com/koki-bryan/ai-resume-analyzer",
    year: "2025",
    image: pic1,
  },
  {
    name: "Autoprefixer Sim",
    description:
      "Interactive simulation of CSS autoprefixing — paste any stylesheet and watch vendor prefixes get injected in real time across browser targets.",
    stack: ["React", "Tailwind CSS"],
    demo: "#",
    github: "https://github.com/koki-bryan/Prefix-Tree",
    year: "2025",
    image: pic2,
  },
  {
    name: "Fi-Track",
    description:
      "Personal finance tracker with transaction logging, budget breakdowns, and interactive spending charts across categories and time ranges.",
    stack: ["React", "TypeScript", "Express", "PostgreSQL", "Recharts"],
    demo: "#",
    github: "https://github.com/koki-bryan/finance-tracker",
    year: "2025",
    image: pic3,
  },
];

export const experiences: Experience[] = [
  {
    company: "The Wagyu Wagon",
    role: "Frontend Developer",
    period: "Apr 2026 - Present",
    achievements: [
      "Enhanced Marketing and Data Insights",
      "Expanded Reach and Improved Customer Service",
    ],
  },
  {
    company: "Alorica",
    role: "Customer Service Representative",
    period: "Jun 2025 - Oct 2025",
    achievements: [
      "Leveraged my background as a Computer Science student to improve team efficiency by automating a repetitive copy-paste process using Google Apps Script—saving time, reducing errors, and allowing colleagues to focus on higher-value tasks.",
      "Accurately assess and validate consumer reports, resolving 1000+ cases weekly with strong attention to detail and compliance standards.",
    ],
  },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "Sean has an exceptional ability to translate complex requirements into clean, maintainable code. He's one of the most reliable engineers I've worked with.",
    name: "John Doe",
    role: "Engineering Manager, Alorica",
  },
  {
    quote:
      "Working with Sean was a pleasure. He brings both technical depth and a strong design sensibility — rare in a full-stack developer.",
    name: "Jane Doe",
    role: "Product Lead, Accenture",
  },
  {
    quote:
      "Sean delivered our project ahead of schedule and exceeded every expectation. His Python work saved us countless hours of manual processing.",
    name: "Kiro Sheesh",
    role: "Founder, Frista",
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
    "Critical Thinking",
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
