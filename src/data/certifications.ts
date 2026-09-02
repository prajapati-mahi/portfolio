import { Achievement, Certification } from "@/types";

export const certifications: Certification[] = [
  {
    title: "Virtual Internship Program",
    issuer: "ServiceNow University",
    year: "2025",
    skillsCovered: ["Enterprise Workflows", "Application Architecture", "ITSM Fundamentals", "Cloud Integration"]
  },
  {
    title: "GenW.AI Architect — Level 2",
    issuer: "Deloitte Hacksplosion 2026",
    year: "2026",
    skillsCovered: ["Generative AI Architecture", "Enterprise LLM Solutions", "Prompt Engineering", "AI Ethics"]
  },
  {
    title: "GenW.AI Explorer — Level 1",
    issuer: "Deloitte Hacksplosion 2026",
    year: "2026",
    skillsCovered: ["Foundation Models", "GenAI Tooling", "Business Value Discovery"]
  }
];

export const achievements: Achievement[] = [
  {
    title: "Health-Hack 2026",
    organization: "National Level Healthcare Hackathon",
    year: "2026",
    category: "Hackathon",
    detail: "Secured Top 20 Finalist position among ~600 competing engineering teams and 2,500+ participants nationwide.",
    metrics: "Top 20 / 600 Teams (2,500+ Participants)",
    highlight: "National Finalist"
  },
  {
    title: "ADVITYA '25 Cricket Championship",
    organization: "Inter-College Sports Meet",
    year: "2025",
    category: "Sports",
    detail: "Champions — Led defensive strategy and team coordination to clinch the 1st place gold trophy.",
    highlight: "Winner / Gold"
  },
  {
    title: "Aarambh '25 Football Tournament",
    organization: "Inter-College Sports Tournament",
    year: "2025",
    category: "Sports",
    detail: "Runner-Up — Demonstrated exceptional competitive discipline, stamina, and strategic teamwork.",
    highlight: "Runner-Up / Silver"
  }
];

export const education = {
  institution: "VIT Bhopal University",
  degree: "Bachelor of Technology — B.Tech",
  major: "Computer Science & Engineering (Core)",
  duration: "2023 – Present",
  cgpa: "9.15 / 10.0",
  coursework: [
    "Data Structures & Algorithms",
    "Object-Oriented Programming (Java/C++)",
    "Database Management Systems (SQL)",
    "Operating Systems & Concurrency",
    "Computer Networks",
    "Software Engineering"
  ]
};
