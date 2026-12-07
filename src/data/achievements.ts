import type { AchievementItem } from "@/types";

export const achievementsData: AchievementItem[] = [
  {
    id: "health-hack-2026",
    index: "01",
    period: "2026",
    title: "Health-Hack 2026 — Placement",
    organisation: "Organised with Johns Hopkins University",
    outcome: "Placed for clinical scheduling & doctor-gated AI workflow",
    detail:
      "Recognised for engineering a concurrency-safe healthcare scheduling architecture combining PostgreSQL slot constraints, BullMQ workers, and human-in-the-loop clinical LLM triage.",
    tags: ["Johns Hopkins", "Healthcare Systems", "PostgreSQL", "LLM Triage"],
  },
  {
    id: "gridlock-hackerearth",
    index: "02",
    period: "2026",
    title: "Gridlock Hackathon — Placement",
    organisation: "HackerEarth",
    outcome: "~91% R-squared on traffic demand (LightGBM, 5-fold CV)",
    detail:
      "Built a tabular forecasting pipeline with 29 engineered temporal and spatial features validated under 5-fold cross-validation using LightGBM.",
    tags: ["LightGBM", "~91% R²", "5-Fold CV", "29 Features"],
  },
  {
    id: "mahakumbh-hackathon",
    index: "03",
    period: "2026",
    title: "Mahakumbh Crowd-Flow Prediction — Round 2",
    organisation: "Crowd Analytics & Routing Hackathon",
    outcome: "FastAPI + React crowd simulation, heatmaps & route optimisation",
    detail:
      "Advanced to Round 2 with a real-time crowd density simulation platform rendering spatial heatmaps and route optimisation paths via FastAPI and React.",
    tags: ["FastAPI", "React", "Crowd Simulation", "Route Optimisation"],
  },
  {
    id: "deloitte-genwai-2026",
    index: "04",
    period: "2026",
    title: "Deloitte GenW.AI — Level 1 (Explorer) & Level 2 (Architect)",
    organisation: "Deloitte Hacksplosion 2026",
    outcome: "Completed both Explorer and Architect GenAI tracks",
    detail:
      "Earned both Level 1 (Explorer) and Level 2 (Architect) credentials during Deloitte Hacksplosion 2026, covering applied generative AI system design.",
    tags: ["GenW.AI", "Level 1 Explorer", "Level 2 Architect", "Hacksplosion"],
  },
];
