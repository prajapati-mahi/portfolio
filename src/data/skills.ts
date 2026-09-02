import { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    title: "Core Languages",
    description: "Strong fundamentals in object-oriented, functional, and systems languages",
    icon: "Code2",
    skills: [
      { name: "C++", highlight: true, tag: "DSA / Competitive" },
      { name: "Java", highlight: true, tag: "OOP / Systems" },
      { name: "Python", highlight: true, tag: "AI / ML / Data" },
      { name: "JavaScript", highlight: true, tag: "ES6+ / Modern" },
      { name: "TypeScript", highlight: true, tag: "Type Safety" },
      { name: "SQL", highlight: true, tag: "Relational Queries" }
    ]
  },
  {
    title: "Frontend Engineering",
    description: "Building responsive, modern, accessible, and high-performance interfaces",
    icon: "Layout",
    skills: [
      { name: "React.js", highlight: true, tag: "Hooks / State" },
      { name: "Next.js", highlight: true, tag: "App Router / SSR" },
      { name: "Tailwind CSS", highlight: true, tag: "Utility First" },
      { name: "HTML5 / CSS3", highlight: false, tag: "Semantic Web" },
      { name: "Vite", highlight: false, tag: "Build Tooling" },
      { name: "Framer Motion", highlight: false, tag: "UI Micro-interactions" }
    ]
  },
  {
    title: "Backend & Systems",
    description: "Designing scalable REST APIs, microservices, and asynchronous architectures",
    icon: "Server",
    skills: [
      { name: "Node.js", highlight: true, tag: "Event Loop / Async" },
      { name: "Express.js", highlight: true, tag: "REST APIs" },
      { name: "FastAPI", highlight: true, tag: "Python API / Async" },
      { name: "BullMQ", highlight: true, tag: "Distributed Queues" },
      { name: "Socket.IO", highlight: true, tag: "WebSockets / Real-Time" },
      { name: "JWT Auth & OAuth 2.0", highlight: false, tag: "Security" }
    ]
  },
  {
    title: "Databases & Storage",
    description: "Relational modeling, document stores, in-memory caches, and ORMs",
    icon: "Database",
    skills: [
      { name: "PostgreSQL", highlight: true, tag: "ACID / Constraints" },
      { name: "MongoDB", highlight: true, tag: "NoSQL / Mongoose" },
      { name: "Redis", highlight: true, tag: "In-Memory / PubSub" },
      { name: "Prisma ORM", highlight: true, tag: "Type-Safe Models" }
    ]
  },
  {
    title: "AI, ML & NLP",
    description: "Supervised learning, explainable AI, natural language processing, and vision",
    icon: "Brain",
    skills: [
      { name: "Scikit-learn", highlight: true, tag: "Pipelines / Tuning" },
      { name: "XGBoost", highlight: true, tag: "Gradient Boosting" },
      { name: "SHAP / TreeSHAP", highlight: true, tag: "Explainable AI" },
      { name: "NLP & Tokenization", highlight: true, tag: "TF-IDF / Winnowing" },
      { name: "MediaPipe", highlight: false, tag: "Pose Keypoints" },
      { name: "OpenAI API", highlight: false, tag: "LLM Workflows" }
    ]
  },
  {
    title: "Developer Tools & DevOps",
    description: "Version control, API testing, containerization, and cloud deployment",
    icon: "Cpu",
    skills: [
      { name: "Git", highlight: true, tag: "Branching / PRs" },
      { name: "GitHub", highlight: true, tag: "Open Source" },
      { name: "Postman", highlight: false, tag: "API Testing" },
      { name: "Vercel", highlight: false, tag: "Frontend CI/CD" },
      { name: "Render", highlight: false, tag: "Backend Hosting" },
      { name: "Linux / Bash", highlight: false, tag: "CLI / Scripting" }
    ]
  }
];

export const whatIBuildCategories = [
  {
    number: "01",
    title: "Full-Stack Products",
    description:
      "End-to-end web applications with clean component architecture, responsive UIs, robust authentication, and persistent data layers.",
    tech: ["React.js", "Next.js", "Node.js", "Express", "Tailwind CSS", "MongoDB / Postgres"],
    icon: "Layers"
  },
  {
    number: "02",
    title: "AI / Machine Learning",
    description:
      "Production-ready predictive modeling, explainable AI (XAI) with TreeSHAP, demographic fairness auditing, and multi-signal NLP algorithms.",
    tech: ["XGBoost", "Scikit-learn", "TreeSHAP", "FastAPI", "NLP", "Model Benchmarking"],
    icon: "Sparkles"
  },
  {
    number: "03",
    title: "Backend Systems",
    description:
      "Concurrency-safe REST APIs, relational database schemas with partial constraints, distributed job queues, and WebSocket communication.",
    tech: ["PostgreSQL", "Prisma ORM", "Redis", "BullMQ", "Socket.IO", "ACID Transactions"],
    icon: "Server"
  },
  {
    number: "04",
    title: "Problem Solving",
    description:
      "Algorithmic problem solving, rigorous data structures, time/space complexity optimization, and clean modular code in C++ & Java.",
    tech: ["Data Structures", "Algorithms", "C++", "Java", "Dynamic Programming", "Graphs"],
    icon: "Cpu"
  }
];
