import { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "healthcare-appointment-manager",
    slug: "healthcare-appointment-manager",
    title: "Healthcare Appointment & Follow-up Manager",
    tagline: "Concurrency-Safe Clinical Scheduling, Dual-Stage LLM Triage & Background Automation",
    category: "Backend",
    categories: ["Backend", "Full-Stack", "AI / ML"],
    year: "2026",
    summary:
      "A production-grade clinical scheduling platform with database-level double-booking prevention, 5-minute atomic slot holds, dual-stage AI clinical summaries with doctor approval gates, and asynchronous BullMQ workers.",
    description:
      "Designed and implemented to solve real-world healthcare scheduling conflicts and asynchronous notification burdens. Guarantees zero double-booking under race conditions using PostgreSQL partial unique indexes and ACID transactions, while leveraging background job queues for notifications and Google Calendar sync.",
    problem:
      "Clinical scheduling systems face high race-condition concurrency when multiple patients or receptionists claim the same doctor slot. Additionally, doctors spend excessive time on post-visit documentation, and synchronous email/calendar sync introduces latency and points of failure.",
    solution:
      "Implemented a PostgreSQL Partial Unique Index alongside a 5-minute atomic SlotHold engine. Created dual-stage OpenAI GPT-4o-mini clinical workflows (pre-visit urgency triage and doctor-reviewed post-visit patient recovery summaries), backed by decoupled Redis BullMQ worker queues with exponential backoff.",
    keyFeatures: [
      "Double-Booking Prevention via PostgreSQL Partial Unique Index: WHERE status IN ('BOOKED', 'CONFIRMED', 'HOLD')",
      "5-Minute Server-Side Atomic SlotHold engine with BullMQ cron auto-release",
      "Dual-Stage Clinical LLM Workflows: Pre-Visit Triage & Post-Visit Recovery Plans",
      "Human-in-the-Loop Doctor Approval Gate for clinical summaries before patient dispatch",
      "Decoupled BullMQ Worker Queues for Nodemailer emails & Google Calendar OAuth 2.0 sync",
      "Doctor Leave Conflict Resolution with automatic appointment state transitions and alerts"
    ],
    technologies: [
      "TypeScript",
      "React.js",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma ORM",
      "Redis",
      "BullMQ",
      "OpenAI API",
      "Google Calendar API",
      "Tailwind CSS"
    ],
    engineeringDecisions: [
      "Utilized PostgreSQL partial unique constraints over application-level locks to ensure hard concurrency guarantees even across multiple server replicas.",
      "Separated email notifications and Google Calendar sync into BullMQ Redis queues with retry backoff, ensuring external API latency never blocks appointment transactions.",
      "Enforced a human-in-the-loop doctor approval gate so no AI-generated care instructions are sent to patients without explicit medical practitioner sign-off."
    ],
    challenges: [
      "Preventing race conditions during simultaneous slot bookings without creating database lock bottlenecks.",
      "Handling doctor unexpected leaves gracefully by batch-updating conflicting visits and queuing prioritized notification jobs.",
      "Maintaining HIPAA-conscious data isolation and transactional consistency across Prisma ORM relations."
    ],
    metrics: [
      {
        label: "Database Integrity",
        value: "ACID Guaranteed",
        description: "PostgreSQL partial unique constraint prevents duplicate slots"
      },
      {
        label: "Slot Hold Window",
        value: "5 Minutes",
        description: "Atomic reservation with 60s background cron cleanup"
      },
      {
        label: "Queue Concurrency",
        value: "5 Workers",
        description: "Decoupled BullMQ background job processing"
      }
    ],
    architecture: [
      {
        title: "Client Booking Request",
        detail: "React client initiates atomic 5-min slot hold via Express API."
      },
      {
        title: "Prisma ACID Transaction",
        detail: "Verifies hold ownership & writes to PostgreSQL with partial unique constraint."
      },
      {
        title: "LLM Clinical Workflow",
        detail: "OpenAI generates pre-visit triage assessment & post-visit care draft."
      },
      {
        title: "BullMQ Background Queue",
        detail: "Asynchronously dispatches emails, medication reminders, and Google Calendar sync."
      }
    ],
    githubUrl: "https://github.com/prajapati-mahi/healthcare-appointment-manager",
    liveUrl: "https://healthcare-appointment-manager-lac.vercel.app",
    featured: true,
    colorAccent: "#38bdf8",
    badgeText: "CONCURRENCY & DISTRIBUTED QUEUES",
    interactiveComponent: "healthcare"
  },
  {
    id: "zerotrace",
    slug: "zerotrace",
    title: "ZeroTrace",
    tagline: "AI-Powered Plagiarism & Content Authenticity Detection Platform",
    category: "AI / ML",
    categories: ["AI / ML", "Full-Stack", "Backend"],
    year: "2026",
    summary:
      "A high-performance multi-signal plagiarism and content authenticity detection platform with token-level lexical analysis, Winnowing fingerprinting, TF-IDF cosine similarity, dense vector embeddings, and structural code analysis.",
    description:
      "ZeroTrace combines classical lexical information retrieval algorithms with dense semantic vector embeddings to detect direct copying, paraphrasing, structural code plagiarism (C++, Java, Python, JS), and AI-generated text.",
    problem:
      "Traditional plagiarism checkers only catch exact string matches and fail when content is paraphrased, rearranged, or translated into code. Furthermore, educators and publishers lack granular passage-level alignment and transparent scoring models.",
    solution:
      "Architected a multi-signal detection pipeline incorporating NFC text normalization, Token LCS/Jaccard, N-gram Winnowing fingerprinting, TF-IDF cosine similarity, dense semantic embeddings, and Serper API web search, complete with PDF/DOCX parsing.",
    keyFeatures: [
      "Multi-Signal Detection Pipeline: Exact NFC, Token LCS, N-gram Winnowing, TF-IDF, Dense Vectors",
      "Structural Code Plagiarism Detection across Python, JavaScript, C++, and Java",
      "Separate AI-Generated Content Probability Evaluation",
      "Adaptive Multi-Strategy Web Search (Quoted phrases, distinctive windows, technical keywords)",
      "Direct Document A vs. Document B side-by-side passage alignment",
      "Automated PDF and DOCX text extraction with formatted report generation"
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "NLP Algorithms",
      "TF-IDF",
      "Vector Embeddings",
      "Tailwind CSS",
      "Vercel",
      "Serper API"
    ],
    engineeringDecisions: [
      "Implemented a layered filtration architecture: fast exact hashing and winnowing filter out 90% of candidates before running expensive dense semantic similarity.",
      "Decoupled lexical matching from AI-generated text probability to prevent false positive plagiarism flags on original AI-assisted writing.",
      "Designed custom tokenizers capable of stripping code syntax comments and normalizing variable identifiers for AST-like structural similarity."
    ],
    challenges: [
      "Optimizing multi-pass string matching across multi-page PDF documents within sub-second response times.",
      "Balancing lexical sensitivity (catching close rewordings) with false positive resistance on common academic phrasing.",
      "Building a 70-case automated test suite and benchmark runner to validate detection accuracy against synthetic paraphrasing."
    ],
    metrics: [
      {
        label: "Detection Pipeline",
        value: "6 Signals",
        description: "Exact, Lexical, Shingles, Winnowing, TF-IDF, Semantic"
      },
      {
        label: "Code Languages",
        value: "4 Supported",
        description: "Python, JavaScript, C++, and Java AST-level normalization"
      },
      {
        label: "Automated Tests",
        value: "70 Cases",
        description: "Comprehensive plagiarism benchmark suite"
      }
    ],
    architecture: [
      {
        title: "Document Ingestion & Extraction",
        detail: "Extracts and sanitizes text from PDF, DOCX, or raw inputs."
      },
      {
        title: "Normalizer & Tokenizer",
        detail: "Applies Unicode NFC normalization, sentence splitting, and N-gram shingling."
      },
      {
        title: "Multi-Signal Scoring Engine",
        detail: "Computes Winnowing hashes, TF-IDF cosine similarity, and semantic vector distances."
      },
      {
        title: "Passage Alignment & Reporting",
        detail: "Aligns matching source segments with confidence ratings and exports PDF reports."
      }
    ],
    githubUrl: "https://github.com/prajapati-mahi/ZeroTrace",
    featured: true,
    colorAccent: "#818cf8",
    badgeText: "MULTI-SIGNAL NLP & DOC INTELLIGENCE",
    interactiveComponent: "zero-trace"
  },
  {
    id: "creditiq",
    slug: "creditiq",
    title: "CreditIQ — Explainable AI for Credit Risk & Underwriting",
    category: "AI / ML",
    categories: ["AI / ML", "Backend", "Full-Stack"],
    year: "2026",
    tagline: "Explainable Machine Learning, Exact TreeSHAP Attributions & Demographic Fairness Auditing",
    summary:
      "A full-stack machine learning platform delivering auditable credit underwriting decisions using Tuned XGBoost, exact local Shapley forces (TreeSHAP), loss-weighted thresholding, and demographic fairness compliance auditing.",
    description:
      "CreditIQ transforms black-box credit risk assessment into transparent, mathematically sound decisions. Features multi-model benchmarking (Logistic Regression vs. Random Forest vs. XGBoost), loss-weighted threshold tuning (0.40), and EEOC 80% 4/5ths Disparate Impact auditing.",
    problem:
      "Financial credit scoring models are often opaque 'black boxes', making adverse action notices difficult to substantiate. Furthermore, biased algorithms risk violating Fair Lending laws without rigorous demographic disparity testing.",
    solution:
      "Engineered an end-to-end XAI pipeline using FastAPI and React 19. Trained and benchmarked a Tuned XGBoost champion model yielding 86.1% ROC-AUC and 84.1% default recall, coupled with exact TreeSHAP feature attributions and an 88.2% Disparate Impact Ratio audit.",
    keyFeatures: [
      "Tuned XGBoost Champion Model: 86.1% ROC-AUC, 85.3% PR-AUC, 84.1% Default Catch Rate",
      "Exact Local Shapley Attributions (TreeSHAP) with mathematical force consistency",
      "Multi-Model Benchmarking Matrix: Logistic Regression vs. Random Forest vs. XGBoost",
      "Loss-Weighted Classification Threshold ($0.40$) optimizing financial default mitigation",
      "Demographic Fairness Compliance: 88.2% Disparate Impact Ratio across age brackets (EEOC 80% rule)",
      "Prescriptive Borrower Advisory Engine converting adverse SHAP drivers into credit improvements"
    ],
    technologies: [
      "Python",
      "FastAPI",
      "React 19",
      "XGBoost",
      "Scikit-learn",
      "SHAP / TreeSHAP",
      "Tailwind CSS v4",
      "REST API",
      "Vite"
    ],
    engineeringDecisions: [
      "Selected Tuned XGBoost over Random Forest and Logistic Regression due to superior probability calibration (Brier Score 0.1554) and sub-millisecond inference latency.",
      "Shifted decision boundary threshold from 0.50 to 0.40, reflecting the 5x–10x financial asymmetry of loan charge-offs vs. manual review costs.",
      "Enforced strict 99th-percentile Winsorization fitted solely on training splits to eliminate look-ahead data leakage."
    ],
    challenges: [
      "Reconciling complex non-linear feature interactions (such as high debt-to-income compounded with revolving utilization spikes) in real-time.",
      "Computing exact local Shapley values efficiently on high-dimensional feature vectors during live REST API requests.",
      "Auditing demographic fairness across protected cohorts to guarantee regulatory compliance without sacrificing predictive performance."
    ],
    metrics: [
      {
        label: "ROC-AUC Score",
        value: "86.1%",
        description: "Top-tier discriminatory accuracy on holdout test data"
      },
      {
        label: "Default Recall",
        value: "84.1%",
        description: "Optimized at 0.40 loss-weighted decision threshold"
      },
      {
        label: "Fairness Ratio",
        value: "88.2%",
        description: "Exceeds EEOC 80% Disparate Impact requirement"
      }
    ],
    architecture: [
      {
        title: "Applicant Feature Ingestion",
        detail: "FastAPI validates applicant payload and computes 7 engineered credit ratios."
      },
      {
        title: "Tuned XGBoost Scoring",
        detail: "Generates calibrated default probability with 0.40 loss-weighted classification."
      },
      {
        title: "TreeSHAP Local Attribution",
        detail: "Decomposes risk probability into exact mathematical Shapley force vectors."
      },
      {
        title: "Fairness & Advisory Output",
        detail: "Evaluates EEOC demographic ratio and produces prescriptive credit advice."
      }
    ],
    githubUrl: "https://github.com/prajapati-mahi/CreditIQ-Explainable-AI",
    featured: true,
    colorAccent: "#6366f1",
    badgeText: "EXPLAINABLE AI & FAIRNESS AUDIT",
    interactiveComponent: "credit-iq"
  },
  {
    id: "virtual-closet",
    slug: "virtual-closet",
    title: "Virtual Closet",
    tagline: "AI-Assisted Virtual Wardrobe & Computer Vision Try-On Platform",
    category: "Full-Stack",
    categories: ["Full-Stack", "AI / ML"],
    year: "2026",
    summary:
      "A product-oriented full-stack application combining MERN stack architecture with MediaPipe computer vision pose landmarks and 3D outfit visualization concepts for intelligent wardrobe management.",
    description:
      "Virtual Closet allows users to digitize their wardrobe, analyze outfit pairings, and visualize clothing items overlaid on user body geometry via pose landmark estimation.",
    problem:
      "Managing personal wardrobes and coordinating outfits digitally is often clunky, lacking spatial understanding of garment fit, seasonal weather context, and intelligent categorization.",
    solution:
      "Created a modern MERN application integrating MediaPipe computer vision for body pose estimation, smart tagging pipelines, and interactive canvas overlays for virtual outfit visualization.",
    keyFeatures: [
      "Digitized Wardrobe Management with automatic garment categorization",
      "MediaPipe Pose Landmark Estimation for spatial body geometry mapping",
      "Interactive Outfit Pairing Canvas and Layer Stacking",
      "RESTful API backend for wardrobe persistence and metadata querying",
      "Responsive, fashion-first aesthetic built with Tailwind CSS"
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "MediaPipe",
      "Vite",
      "Tailwind CSS",
      "REST APIs"
    ],
    engineeringDecisions: [
      "Leveraged client-side MediaPipe landmark inference to preserve user privacy and reduce server compute costs.",
      "Structured MongoDB schemas with flexible metadata arrays to support varied garment attributes, color palettes, and seasonal tags."
    ],
    challenges: [
      "Real-time coordinate mapping of clothing overlays against live or uploaded pose landmarks.",
      "Designing a clean, frictionless UI for rapid multi-item wardrobe cataloging."
    ],
    metrics: [
      {
        label: "Pose Tracking",
        value: "33 Landmarks",
        description: "MediaPipe body keypoints for virtual fit estimation"
      },
      {
        label: "Architecture",
        value: "MERN Stack",
        description: "Clean modular separation of client, API, and storage"
      }
    ],
    architecture: [
      {
        title: "Image Upload & Analysis",
        detail: "Extracts garment bounds and runs client-side MediaPipe keypoint detection."
      },
      {
        title: "Metadata Ingestion",
        detail: "Stores clothing attributes, tags, and category taxonomies in MongoDB."
      },
      {
        title: "Visual Staging Canvas",
        detail: "Renders responsive layered outfit previews with scale and rotation controls."
      }
    ],
    githubUrl: "https://github.com/prajapati-mahi/virtual-closet",
    featured: true,
    colorAccent: "#ec4899",
    badgeText: "COMPUTER VISION & PRODUCT DESIGN",
    interactiveComponent: "closet"
  },
  {
    id: "sudoku",
    slug: "sudoku",
    title: "SudokuVerse",
    tagline: "Full-Stack Real-Time Multiplayer Sudoku Engine",
    category: "Real-Time",
    categories: ["Real-Time", "Full-Stack", "Backend"],
    year: "2026",
    summary:
      "A modern full-stack Sudoku game featuring dynamic puzzle generation, real-time multiplayer battles via Socket.IO, daily streaks, smart hints, leaderboards, and achievements.",
    description:
      "SudokuVerse goes beyond standard puzzle apps by implementing a live WebSocket engine for synchronized 1v1 multiplayer races, dynamic backtrack-solver board generation, and persistent player ranking.",
    problem:
      "Most digital Sudoku implementations are static single-player games with pre-baked puzzles, lacking competitive real-time features, interactive validation, and low-latency multiplayer state sync.",
    solution:
      "Engineered an event-driven Node.js & Socket.IO backend supporting live match rooms, coupled with a fast backtracking puzzle generator algorithm and persistent MongoDB leaderboards.",
    keyFeatures: [
      "Real-Time Multiplayer 1v1 Battles powered by Socket.IO WebSockets",
      "Dynamic Algorithmic Puzzle Generator with configurable difficulty levels",
      "Backtracking Solver Engine for instant hint generation and board validation",
      "Live Player Lobby with match pairing and race progress synchronization",
      "Streak Tracking, Achievements System, and Global Leaderboards"
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO",
      "WebSockets",
      "Tailwind CSS",
      "Backtracking Algorithms"
    ],
    engineeringDecisions: [
      "Utilized room-based Socket.IO namespaces to isolate game events and ensure low-latency state synchronization between players.",
      "Implemented board validation logic both on client (for instant UI feedback) and server (to prevent cheating during multiplayer matches)."
    ],
    challenges: [
      "Handling WebSocket disconnections and reconnect state hydration mid-match.",
      "Generating uniquely solvable Sudoku boards with balanced difficulty curves in real-time."
    ],
    metrics: [
      {
        label: "Sync Latency",
        value: "<20ms",
        description: "Optimized WebSocket event payloads for multiplayer matches"
      },
      {
        label: "Board Generator",
        value: "Algorithmic",
        description: "Dynamic backtracking solver with unique solution verification"
      }
    ],
    architecture: [
      {
        title: "Matchmaking & Room Creation",
        detail: "Socket.IO pairs players into isolated match rooms with unique seeds."
      },
      {
        title: "Real-Time Move Broadcasting",
        detail: "Dispatches progress metrics, mistakes, and cell updates to opponents."
      },
      {
        title: "Server-Side Validation",
        detail: "Validates final board submission and updates player ratings in MongoDB."
      }
    ],
    githubUrl: "https://github.com/prajapati-mahi/sudoku",
    featured: true,
    colorAccent: "#10b981",
    badgeText: "REAL-TIME WEBSOCKETS & GAME LOGIC",
    interactiveComponent: "sudoku"
  }
];

export const secondaryProjects: Project[] = [
  {
    id: "customer-churn-revenue-forecasting",
    slug: "customer-churn-revenue-forecasting",
    title: "Customer Churn & Revenue Forecasting",
    tagline: "End-to-End Predictive ML, SQL Feature Stores & Power BI Analytics",
    category: "AI / ML",
    categories: ["AI / ML", "Backend"],
    year: "2025",
    summary:
      "Customer churn analysis and financial revenue forecasting pipeline using Python, SQL, machine learning classification, and Power BI dashboards.",
    description:
      "Combines SQL data transformations with scikit-learn predictive modeling to identify high-risk churn segments and forecast customer lifetime revenue.",
    problem:
      "Companies struggle to anticipate customer churn early enough to enact targeted retention strategies before revenue impact occurs.",
    solution:
      "Built an analytics pipeline transforming raw transaction tables with SQL, training ensemble ML models, and visualizing business KPIs in interactive Power BI dashboards.",
    keyFeatures: [
      "Predictive Churn Classification Pipeline",
      "SQL Data Extraction, Cleaning, and Feature Engineering",
      "Revenue Forecast Projections",
      "Executive Power BI Reporting"
    ],
    technologies: ["Python", "SQL", "Scikit-learn", "Power BI", "Pandas"],
    engineeringDecisions: ["Built modular data pipelines separating ingestion, feature scaling, and visualization."],
    challenges: ["Handling unbalanced customer retention datasets and feature collinearity."],
    githubUrl: "https://github.com/prajapati-mahi/customer-churn-revenue-forecasting",
    featured: false,
    colorAccent: "#f59e0b",
    badgeText: "ANALYTICS & PREDICTIVE ML"
  },
  {
    id: "fossee-hybrid-app",
    slug: "fossee-hybrid-app",
    title: "FOSSEE Hybrid Data Platform",
    tagline: "CSV Upload & Real-Time Data Visualization for Desktop & Web",
    category: "Full-Stack",
    categories: ["Full-Stack"],
    year: "2025",
    summary:
      "A cross-platform hybrid application for CSV ingestion, automated data sanitization, and responsive charting across web and desktop environments.",
    description:
      "Allows users to load complex tabular datasets, inspect distributions, and render responsive visualizations smoothly.",
    problem: "Researchers and engineers need lightweight data inspection tools that function consistently across local desktops and web browsers.",
    solution: "Developed a hybrid Python and web interface capable of loading large CSV files and generating dynamic charting views.",
    keyFeatures: [
      "Fast CSV Ingestion and Schema Parsing",
      "Web and Desktop Hybrid Execution",
      "Interactive Charting and Distribution Views"
    ],
    technologies: ["Python", "JavaScript", "HTML/CSS", "Data Visualization"],
    engineeringDecisions: ["Optimized memory-efficient parsing for large CSV uploads."],
    challenges: ["Ensuring identical UI rendering and performance across native desktop and browser runtimes."],
    githubUrl: "https://github.com/prajapati-mahi/fossee-hybrid-app",
    featured: false,
    colorAccent: "#a855f7",
    badgeText: "DATA VISUALIZATION"
  }
];
