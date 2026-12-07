export interface NavItem {
  label: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  monogram: string;
  roleLine: string;
  educationLine: string;
  currently: {
    label: string;
    value: string;
  };
  basedIn: {
    label: string;
    city: string;
    timeZone: string;
  };
  availability: string;
  photo: {
    src: string;
    alt: string;
  };
  hero: {
    eyebrow: string;
    headlineStart: string;
    headlineItalic: string;
    summary: string;
    primaryCta: string;
    secondaryCta: string;
  };
  about: {
    eyebrow: string;
    leadStart: string;
    leadItalic: string;
    paragraphs: string[];
    highlights: Array<{
      label: string;
      value: string;
    }>;
  };
  contact: {
    eyebrow: string;
    headlineStart: string;
    headlineItalic: string;
    subtext: string;
    email: string;
    linkedin: string;
    github: string;
    resumeUrl: string;
  };
  nav: NavItem[];
}

export interface ProjectVisualMeta {
  palette: [string, string, string];
  motif: "mesh" | "pulse" | "bars" | "grid" | "scan" | "curve" | "matrix";
  metricCallout: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  outcome: string;
  summary: string;
  problem: string;
  whatIBuilt: string[];
  stack: string[];
  githubUrl: string;
  sourceNote?: string;
  visual: ProjectVisualMeta;
}

export interface SkillGroup {
  id: string;
  index: string;
  title: string;
  summary: string;
  items: string[];
}

export interface AchievementItem {
  id: string;
  index: string;
  period: string;
  title: string;
  organisation: string;
  outcome: string;
  detail: string;
  tags: string[];
}
