export type ProjectCategory = "All" | "Full-Stack" | "AI / ML" | "Backend" | "Real-Time";

export interface ProjectMetric {
  label: string;
  value: string;
  description?: string;
}

export interface ProjectArchitectureStep {
  title: string;
  detail: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  category: "Full-Stack" | "AI / ML" | "Backend" | "Real-Time";
  categories: ("Full-Stack" | "AI / ML" | "Backend" | "Real-Time")[];
  year: string;
  summary: string;
  description: string;
  problem: string;
  solution: string;
  keyFeatures: string[];
  technologies: string[];
  engineeringDecisions: string[];
  challenges: string[];
  metrics?: ProjectMetric[];
  architecture?: ProjectArchitectureStep[];
  githubUrl: string;
  liveUrl?: string;
  featured: boolean;
  colorAccent: string; // Tailwind color or hex
  badgeText: string;
  interactiveComponent?: string; // "credit-iq" | "zero-trace" | "sudoku" | "healthcare" | "closet"
}

export interface SkillCategory {
  title: string;
  description: string;
  icon: string;
  skills: {
    name: string;
    level?: string;
    highlight?: boolean;
    tag?: string;
  }[];
}

export interface TimelineMilestone {
  year: string;
  phase: string;
  project: string;
  category: string;
  description: string;
  keyLearnings: string[];
  tags: string[];
}

export interface Achievement {
  title: string;
  organization: string;
  year: string;
  category: "Hackathon" | "Sports" | "Academic";
  detail: string;
  metrics?: string;
  highlight?: string;
}

export interface Certification {
  title: string;
  issuer: string;
  year: string;
  skillsCovered: string[];
  link?: string;
}

export interface GitHubRepo {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  topics?: string[];
}
