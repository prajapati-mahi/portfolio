import type { SiteConfig } from "@/types";

export const siteConfig: SiteConfig = {
  name: "Mahi",
  monogram: "MP",
  roleLine: "CSE Undergrad · MERN Stack, C++ & Applied ML",
  educationLine: "B.Tech Computer Science Engineering, VIT Bhopal · CGPA 9.15",
  currently: {
    label: "Currently",
    value: "B.Tech CSE, VIT Bhopal (9.15 CGPA)",
  },
  basedIn: {
    label: "Based in",
    city: "Bhopal, India",
    timeZone: "Asia/Kolkata",
  },
  availability: "Seeking placement / entry-level software & data roles",
  photo: {
    src: "/mahi.jpg",
    alt: "Portrait of Mahi, Computer Science Engineering undergraduate",
  },
  hero: {
    eyebrow: "Portfolio — Selected Engineering & ML Systems",
    headlineStart: "Building reliable systems across ",
    headlineItalic: "web, data & applied AI.",
    summary:
      "I am Mahi, a Computer Science Engineering undergraduate at VIT Bhopal (9.15 CGPA) focused on MERN full-stack engineering, competitive programming in C++, and applied machine learning with LightGBM, feature engineering, and explainable AI.",
    primaryCta: "Explore Selected Work",
    secondaryCta: "Get in Touch",
  },
  about: {
    eyebrow: "01 / About",
    leadStart: "Engineering software from ",
    leadItalic: "database invariants to explainable models.",
    paragraphs: [
      "I am pursuing my B.Tech in Computer Science Engineering at VIT Bhopal with a 9.15 CGPA, focused on placement and entry-level opportunities in software engineering and data science.",
      "My work spans full-stack MERN products with real-time concurrency guarantees, competitive programming in C++, and applied ML pipelines—from deterministic fixed-income pricing kernels in Python and NumPy to SHAP-audited credit risk models and LightGBM demand forecasting.",
    ],
    highlights: [
      { label: "Degree", value: "B.Tech CSE, VIT Bhopal" },
      { label: "Academic Standing", value: "9.15 / 10 CGPA" },
      { label: "Core Focus", value: "MERN · C++ DSA · Applied ML" },
      { label: "Target Roles", value: "Software & Data (Entry-Level)" },
    ],
  },
  contact: {
    eyebrow: "05 / Contact",
    headlineStart: "Have a role or team in mind? ",
    headlineItalic: "Let's build together.",
    subtext:
      "Open to software engineering, full-stack, and data/ML placement opportunities. Reach out directly or inspect my code and resume below.",
    // TODO: Replace YOUR_EMAIL with your real email address (e.g. mahi@example.com)
    email: "YOUR_EMAIL",
    // TODO: Replace YOUR_LINKEDIN with your full LinkedIn URL (e.g. https://linkedin.com/in/mahi-Prajapati-35b05132b/)
    linkedin: "YOUR_LINKEDIN",
    github: "https://github.com/prajapati-mahi",
    // TODO: Place your PDF at public/resume.pdf or update this path
    resumeUrl: "/resume.pdf",
  },
  nav: [
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Achievements", href: "#achievements" },
    { label: "Contact", href: "#contact" },
  ],
};
