export interface Project {
  name: string;
  description: string;
  stack: string[];
  demo?: string;
  github?: string;
  year: string;
  image?: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  achievements: string[];
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}
