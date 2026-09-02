import { TimelineMilestone } from "@/types";

export const timelineMilestones: TimelineMilestone[] = [
  {
    year: "2026",
    phase: "Explainable Machine Learning & Auditable Systems",
    project: "CreditIQ — Explainable AI Platform",
    category: "AI / ML & Systems",
    description:
      "Trained and evaluated multi-model risk classifiers, achieving 86.1% ROC-AUC with Tuned XGBoost. Integrated exact TreeSHAP force vectors, loss-weighted classification thresholds ($0.40$), and audited EEOC 80% demographic fairness compliance (88.2% Disparate Impact ratio).",
    keyLearnings: [
      "Mathematical Shapley additivity in production APIs",
      "Demographic fairness auditing & disparate impact metrics",
      "FastAPI sub-millisecond inference pipelines"
    ],
    tags: ["XGBoost", "TreeSHAP", "FastAPI", "Fair Lending", "React 19"]
  },
  {
    year: "2026",
    phase: "Multi-Signal NLP & Document Intelligence",
    project: "ZeroTrace — Plagiarism & Authenticity Engine",
    category: "AI / NLP & Search",
    description:
      "Architected a 6-signal text and structural code analysis pipeline combining exact NFC hashing, token LCS/Jaccard, N-gram Winnowing, TF-IDF cosine distance, dense vector embeddings, and Serper API web search integration.",
    keyLearnings: [
      "Layered filtration for sub-second document analysis",
      "Structural code similarity across C++, Java, JS, and Python",
      "Comprehensive 70-case automated evaluation benchmarks"
    ],
    tags: ["NLP", "Winnowing", "TF-IDF", "Serper API", "Node.js", "Express"]
  },
  {
    year: "2026",
    phase: "Distributed Backend & Concurrency-Safe Architecture",
    project: "Healthcare Appointment & Follow-up Manager",
    category: "Backend Systems",
    description:
      "Solved clinical double-booking race conditions using PostgreSQL partial unique constraints and a 5-minute atomic slot hold engine. Integrated dual-stage LLM clinical summaries with doctor approval gates and decoupled BullMQ asynchronous worker queues.",
    keyLearnings: [
      "Database-level partial unique constraints for zero race conditions",
      "Decoupled background queues with Redis and exponential retry backoff",
      "Human-in-the-loop doctor verification workflows"
    ],
    tags: ["PostgreSQL", "Prisma", "BullMQ", "Redis", "TypeScript", "OAuth 2.0"]
  },
  {
    year: "2026",
    phase: "Product Engineering & Computer Vision",
    project: "Virtual Closet — AI Wardrobe Assistant",
    category: "Product & Vision",
    description:
      "Built a full-stack digital wardrobe platform incorporating MediaPipe pose landmark estimation for spatial body tracking and interactive outfit try-on canvas layers.",
    keyLearnings: [
      "Client-side computer vision landmark inference",
      "Polished product aesthetic and responsive layout design",
      "Flexible NoSQL metadata schemas for garment attributes"
    ],
    tags: ["React", "MediaPipe", "Node.js", "MongoDB", "Tailwind CSS"]
  },
  {
    year: "2026",
    phase: "Real-Time WebSockets & Event-Driven Logic",
    project: "SudokuVerse — Multiplayer Sudoku Game",
    category: "Real-Time Systems",
    description:
      "Developed an interactive multiplayer game engine featuring WebSocket room matchmaking, dynamic backtracking puzzle generation, streak tracking, smart hint algorithms, and persistent leaderboards.",
    keyLearnings: [
      "Socket.IO room-based event streaming and state sync",
      "Recursive backtracking puzzle generation with unique solution checks",
      "Real-time race progress synchronization across players"
    ],
    tags: ["Socket.IO", "WebSockets", "MongoDB", "Node.js", "Game Logic"]
  }
];
