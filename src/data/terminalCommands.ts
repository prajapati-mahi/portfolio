export interface CommandOutput {
  text: string;
  type?: "info" | "success" | "warning" | "error" | "table";
}

export const terminalCommands: Record<string, string | string[]> = {
  help: [
    "Available commands:",
    "  whoami        - Display my identity and core positioning",
    "  focus         - My current technical focus areas",
    "  projects      - List key production & ML systems",
    "  skills        - Core languages, frameworks, and tools",
    "  metrics       - Key verified benchmarks & achievements",
    "  education     - Academic background & CGPA",
    "  contact       - Email, LinkedIn, and GitHub links",
    "  currently     - What I am building and exploring right now",
    "  clear         - Clear terminal output"
  ],
  whoami: [
    "Mahi Prajapati",
    "Positioning: Full-Stack Developer | AI & NLP Enthusiast | Problem Solver",
    "Education: B.Tech CSE @ VIT Bhopal University (CGPA: 9.15/10)",
    "Philosophy: 'She doesn't just learn technologies. She builds things with them.'"
  ],
  focus: [
    "1. Full-Stack Systems (React 19, Next.js, Node.js, Express, Tailwind CSS)",
    "2. Machine Learning & XAI (XGBoost, Scikit-learn, TreeSHAP, Fairness Auditing)",
    "3. Distributed Backends (PostgreSQL, BullMQ, Redis, Prisma, Concurrency)",
    "4. Problem Solving & Algorithms (C++, Java, LeetCode)"
  ],
  projects: [
    "1. Healthcare Appointment & Follow-up Manager  [PostgreSQL, BullMQ, Prisma, LLMs, Redis]",
    "2. ZeroTrace — AI Plagiarism Detection         [Multi-Signal NLP, Winnowing, TF-IDF, React]",
    "3. CreditIQ — Explainable AI for Underwriting  [Tuned XGBoost 86.1% AUC, TreeSHAP, FastAPI]",
    "4. Virtual Closet — AI Wardrobe Assistant      [MERN Stack, MediaPipe Pose Landmarks]",
    "5. SudokuVerse — Real-Time Multiplayer Game    [React, Node.js, Socket.IO, Backtracking]"
  ],
  skills: [
    "Languages:   C++, Java, Python, JavaScript, TypeScript, SQL",
    "Frontend:    React.js, Next.js, Tailwind CSS, Vite",
    "Backend:     Node.js, Express.js, FastAPI, BullMQ, Socket.IO",
    "Databases:   PostgreSQL, MongoDB, Redis, Prisma ORM",
    "AI / ML:     Scikit-learn, XGBoost, TreeSHAP, NLP (TF-IDF/Winnowing), MediaPipe",
    "Tools:       Git, GitHub, Postman, Vercel, Render"
  ],
  metrics: [
    "• CreditIQ Model AUC: 86.1% ROC-AUC | 84.1% Default Recall | 88.2% Disparate Impact Ratio",
    "• Healthcare Manager: PostgreSQL Partial Unique Index + 5-min atomic slot holds",
    "• ZeroTrace Engine: 6-Signal Detection Pipeline + 70-case automated test suite",
    "• Health-Hack 2026: Top 20 Finalist among ~600 teams / 2,500+ participants",
    "• Academic Record: 9.15 / 10.0 CGPA at VIT Bhopal University"
  ],
  education: [
    "VIT Bhopal University",
    "Degree: B.Tech Computer Science & Engineering (Core)",
    "Period: 2023 – Present",
    "CGPA: 9.15 / 10.0"
  ],
  contact: [
    "Email:    mahi.prajapati021005@gmail.com",
    "LinkedIn: https://linkedin.com/in/mahi-Prajapati-35b05132b/",
    "GitHub:   https://github.com/prajapati-mahi",
    "LeetCode: https://leetcode.com/u/mahi_prajapati02/",
    "Phone:    +91 9265950729"
  ],
  currently: [
    "Building intelligent software systems that bridge strong backend engineering with practical AI/ML models.",
    "Actively solving algorithm challenges and exploring explainable AI architectures."
  ]
};
