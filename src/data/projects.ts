import type { ProjectItem } from "@/types";

export const projectsData: ProjectItem[] = [
  {
    id: "virtual-closet",
    index: "001",
    title: "Virtual Closet",
    category: "MERN · Computer Vision · E-Commerce",
    outcome:
      "AI-powered fashion e-commerce and digital wardrobe with 2D MediaPipe Pose try-on across 44K+ Cloudinary-hosted catalog items.",
    summary:
      "Full-stack MERN wardrobe and shopping platform combining authentication, automated garment background removal, pose-aligned 2D virtual try-on, weather-aware rule-based outfit generation, closet analytics, social feeds, and an admin console.",
    problem:
      "Online apparel shoppers struggle to visualize garment proportions on their own frame or pair new pieces with clothes they already own, leading to low styling confidence.",
    whatIBuilt: [
      "Full-stack MERN application secured with JWT authentication and Google OAuth.",
      "44K+ item fashion dataset hosted and served via Cloudinary with automated background removal.",
      "MediaPipe Pose 2D virtual try-on pipeline aligning garment overlays to upper-body keypoints.",
      "Rule-based outfit generator integrated with live weather context, closet analytics, admin dashboard, and social sharing features.",
    ],
    stack: [
      "MongoDB",
      "Express.js",
      "React",
      "Node.js",
      "MediaPipe Pose",
      "Cloudinary",
      "JWT",
      "Google OAuth",
    ],
    githubUrl: "https://github.com/prajapati-mahi/virtual-closet",
    visual: {
      palette: ["#3B82F6", "#1D4ED8", "#0F172A"],
      motif: "mesh",
      metricCallout: "44K+ items · 2D Pose Try-On",
    },
  },
  {
    id: "healthcare-appointment-manager",
    index: "002",
    title: "Healthcare Appointment Manager",
    category: "Backend Systems · Concurrency · Clinical LLM",
    outcome:
      "Concurrency-safe clinical scheduling engine with PostgreSQL unique slot locks, BullMQ background workers, and doctor-gated LLM triage.",
    summary:
      "Production-oriented appointment and follow-up platform built to eliminate double-bookings under simultaneous requests while automating pre-visit triage, doctor-reviewed post-visit care plans, and Google Calendar sync.",
    problem:
      "Concurrent patient bookings can race on shared time slots, while synchronous email and calendar updates degrade API reliability and unreviewed AI notes pose clinical risk.",
    whatIBuilt: [
      "Concurrency-safe slot holds enforced at the PostgreSQL layer via partial unique constraints and Prisma transactions.",
      "Asynchronous Redis and BullMQ worker queues handling reminders and Google Calendar synchronization outside request latency.",
      "LLM-assisted pre-visit triage and post-visit care plan generation strictly gated behind explicit doctor approval before patient delivery.",
    ],
    stack: [
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma",
      "Redis",
      "BullMQ",
      "Google Calendar API",
      "LLM Workflows",
    ],
    githubUrl: "https://github.com/prajapati-mahi/healthcare-appointment-manager",
    visual: {
      palette: ["#0EA5E9", "#0369A1", "#082F49"],
      motif: "pulse",
      metricCallout: "DB-Enforced Slot Locks · BullMQ",
    },
  },
  {
    id: "creditiq-explainable-ai",
    index: "003",
    title: "CreditIQ Explainable AI",
    category: "Applied ML · XAI · FastAPI + React",
    outcome:
      "Tuned XGBoost underwriting platform achieving 86.1% ROC-AUC with exact TreeSHAP explanations and an 88.2% disparate-impact fairness audit.",
    summary:
      "Credit-risk evaluation platform pairing a FastAPI inference service and React dashboard to benchmark tree ensembles against linear baselines while surfacing per-applicant SHAP drivers and fairness ratios.",
    problem:
      "Black-box credit scoring models cannot satisfy underwriting transparency or regulatory fairness checks without instance-level feature attributions and demographic parity auditing.",
    whatIBuilt: [
      "Trained and benchmarked tuned XGBoost (86.1% ROC-AUC) against Logistic Regression and Random Forest baselines.",
      "Integrated exact TreeSHAP feature attributions to explain individual credit risk approvals and rejections.",
      "Implemented an automated fairness audit reporting an 88.2% disparate-impact ratio inside a FastAPI + React interface.",
    ],
    stack: [
      "Python",
      "FastAPI",
      "React",
      "XGBoost",
      "TreeSHAP",
      "Scikit-learn",
      "Fairness Auditing",
    ],
    githubUrl: "https://github.com/prajapati-mahi/CreditIQ-Explainable-AI",
    visual: {
      palette: ["#10B981", "#047857", "#022C22"],
      motif: "bars",
      metricCallout: "86.1% ROC-AUC · 88.2% Fairness",
    },
  },
  {
    id: "sudokuverse",
    index: "004",
    title: "SudokuVerse",
    category: "Real-Time Systems · WebSockets",
    outcome:
      "Interactive multiplayer Sudoku platform with live Socket.IO rooms, Redis state, persistent leaderboards, achievements, and themes.",
    summary:
      "Full-stack competitive puzzle platform engineered with React/Vite on the frontend and Node/Express, PostgreSQL, Redis, and Socket.IO powering real-time multiplayer matches and progression.",
    problem:
      "Browser puzzle games often feel isolated and static without synchronized multiplayer state, streak persistence, or responsive board interactions.",
    whatIBuilt: [
      "Real-time multiplayer match synchronization powered by Socket.IO WebSockets and Redis.",
      "PostgreSQL-backed player profiles, global leaderboards, and unlockable achievement tracking.",
      "Interactive React/Vite board with custom themes and responsive controls.",
    ],
    stack: [
      "React",
      "Vite",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Redis",
      "Socket.IO",
    ],
    githubUrl: "https://github.com/prajapati-mahi/sudoku",
    visual: {
      palette: ["#F59E0B", "#B45309", "#1C1917"],
      motif: "grid",
      metricCallout: "Socket.IO 1v1 · Redis + Postgres",
    },
  },
  {
    id: "zerotrace",
    index: "005",
    title: "ZeroTrace",
    category: "AI · NLP · MERN",
    outcome:
      "AI plagiarism detection platform generating structured similarity analysis and downloadable PDF reports.",
    summary:
      "Document authenticity and plagiarism detection application built on the MERN stack to analyze submitted text, flag overlapping sources, and export formatted PDF audit reports.",
    problem:
      "Reviewers need quick, structured similarity breakdowns and shareable PDF reports rather than opaque single-number plagiarism scores.",
    whatIBuilt: [
      "End-to-end MERN workflow for document submission, similarity analysis, and source comparison.",
      "AI-assisted text evaluation pipeline paired with structured PDF report generation.",
    ],
    stack: ["MongoDB", "Express.js", "React", "Node.js", "NLP", "PDF Reports"],
    githubUrl: "https://github.com/prajapati-mahi/ZeroTrace",
    visual: {
      palette: ["#6366F1", "#4338CA", "#1E1B4B"],
      motif: "scan",
      metricCallout: "MERN · Automated PDF Reports",
    },
  },
  {
    id: "customer-churn-revenue-forecasting",
    index: "006",
    title: "Customer Churn & Revenue Forecasting",
    category: "SQL · Python · Power BI",
    outcome:
      "Telco churn prediction and revenue impact analysis combining SQL segmentation, logistic regression (83% accuracy), and Power BI dashboards.",
    summary:
      "End-to-end analytics pipeline translating customer tenure, contract, and billing records into churn risk predictions and executive revenue-at-risk reporting. Adapted from an open-source reference.",
    problem:
      "Retention teams need quantifiable churn probabilities tied directly to monthly recurring revenue exposure rather than raw customer tables.",
    whatIBuilt: [
      "SQL data cleaning, deduplication, and cohort KPI aggregation across contract and payment segments.",
      "Python logistic regression churn classifier achieving 83% accuracy.",
      "Executive Power BI dashboard visualizing churn drivers and revenue retention scenarios.",
    ],
    stack: ["SQL", "Python", "Scikit-learn", "Power BI", "Logistic Regression"],
    githubUrl: "https://github.com/prajapati-mahi/customer-churn-revenue-forecasting",
    sourceNote: "Adapted from an open-source reference",
    visual: {
      palette: ["#EC4899", "#9D174D", "#2A0A18"],
      motif: "curve",
      metricCallout: "83% Accuracy · Power BI",
    },
  },
  {
    id: "bond-pricing-engine",
    index: "007",
    title: "Bond Pricing Engine",
    category: "Quantitative Python · Vectorised NumPy",
    outcome:
      "Deterministic fixed-income valuation engine computing day counts, schedules, YTM, duration, Z-spread, and vectorised batch pricing.",
    summary:
      "Built for the Yubi Engineering Campus Challenge: a high-precision Python and NumPy fixed-income valuation kernel covering standard day-count conventions, coupon schedule generation, curve analytics, and contiguous tensor batch pricing.",
    problem:
      "Fixed-income pricing requires strict adherence to day-count and holiday conventions alongside fast vectorised computation across large bond portfolios.",
    whatIBuilt: [
      "Day-count engines (30/360, 30E/360, ACT/360, ACT/365F, ACT/ACT ISDA & ICMA) and holiday-adjusted coupon schedules.",
      "Bracketed Newton YTM, clean/dirty pricing, Macaulay/modified duration, convexity, DV01, and Z-spread calculations.",
      "Contiguous (N, M) NumPy tensor kernel for deterministic vectorised batch pricing and row-level error isolation.",
    ],
    stack: ["Python", "NumPy", "Fixed Income", "Vectorisation", "Pytest", "Docker"],
    githubUrl: "https://github.com/prajapati-mahi/Yubi-Task",
    visual: {
      palette: ["#94A3B8", "#475569", "#0F172A"],
      motif: "matrix",
      metricCallout: "Yubi Challenge · Vectorised NumPy",
    },
  },
];
