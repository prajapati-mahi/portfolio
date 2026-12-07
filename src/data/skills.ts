import type { SkillGroup } from "@/types";

export const skillGroupsData: SkillGroup[] = [
  {
    id: "languages-dsa",
    index: "01",
    title: "Languages & Problem Solving",
    summary:
      "Competitive programming fluency and systems-oriented coding in C++, Python, TypeScript, and SQL.",
    items: [
      "C++ (Competitive Programming)",
      "Python",
      "TypeScript",
      "JavaScript",
      "SQL",
      "Data Structures & Algorithms",
    ],
  },
  {
    id: "fullstack-web",
    index: "02",
    title: "MERN & Frontend Systems",
    summary:
      "Component architectures, responsive interfaces, authentication flows, and real-time browser state.",
    items: [
      "React",
      "Next.js",
      "Vite",
      "Tailwind CSS",
      "Framer Motion",
      "Socket.IO",
      "JWT & Google OAuth",
    ],
  },
  {
    id: "backend-infra",
    index: "03",
    title: "Backend & Concurrency",
    summary:
      "API design, relational constraints, distributed job queues, caching, and cloud media pipelines.",
    items: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "PostgreSQL",
      "Prisma",
      "MongoDB",
      "Redis",
      "BullMQ",
      "Cloudinary",
    ],
  },
  {
    id: "applied-ml",
    index: "04",
    title: "Applied ML, XAI & Analytics",
    summary:
      "Tabular gradient boosting, feature engineering, model explainability, fairness audits, and BI.",
    items: [
      "LightGBM",
      "XGBoost",
      "Scikit-learn",
      "TreeSHAP",
      "Feature Engineering",
      "NumPy",
      "Pandas",
      "MediaPipe Pose",
      "Power BI",
    ],
  },
];
