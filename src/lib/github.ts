import { GitHubRepo } from "@/types";

export const fallbackRepos: GitHubRepo[] = [
  {
    name: "healthcare-appointment-manager",
    description: "Production-grade clinical scheduling platform with PostgreSQL partial unique constraints, 5-minute atomic slot holds, dual-stage LLM triage, and BullMQ worker queues.",
    html_url: "https://github.com/prajapati-mahi/healthcare-appointment-manager",
    language: "TypeScript",
    stargazers_count: 0,
    forks_count: 0,
    updated_at: "2026-03-01T00:00:00Z",
    topics: ["typescript", "postgresql", "bullmq", "prisma", "react", "redis", "openai"]
  },
  {
    name: "CreditIQ-Explainable-AI",
    description: "Explainable AI platform for credit risk underwriting using Tuned XGBoost (86.1% ROC-AUC), exact TreeSHAP attributions, and EEOC 80% fairness auditing.",
    html_url: "https://github.com/prajapati-mahi/CreditIQ-Explainable-AI",
    language: "Python",
    stargazers_count: 0,
    forks_count: 0,
    updated_at: "2026-02-28T00:00:00Z",
    topics: ["xgboost", "shap", "fastapi", "react", "machine-learning", "explainable-ai"]
  },
  {
    name: "ZeroTrace",
    description: "AI-Powered Plagiarism & Content Authenticity Detection Platform using Multi-Signal NLP (NFC, Winnowing, TF-IDF, Vector Embeddings) and React.",
    html_url: "https://github.com/prajapati-mahi/ZeroTrace",
    language: "JavaScript",
    stargazers_count: 0,
    forks_count: 0,
    updated_at: "2026-02-20T00:00:00Z",
    topics: ["nlp", "plagiarism-detection", "react", "nodejs", "mongodb", "winnowing"]
  },
  {
    name: "sudoku",
    description: "Modern full-stack Sudoku game with dynamic backtracking generation, real-time multiplayer battles via Socket.IO, smart hints, and leaderboards.",
    html_url: "https://github.com/prajapati-mahi/sudoku",
    language: "JavaScript",
    stargazers_count: 0,
    forks_count: 0,
    updated_at: "2026-02-15T00:00:00Z",
    topics: ["socket-io", "react", "mongodb", "nodejs", "websockets", "game"]
  },
  {
    name: "virtual-closet",
    description: "AI-assisted virtual wardrobe and try-on web app combining MERN stack with MediaPipe body pose landmarks and 3D outfit staging.",
    html_url: "https://github.com/prajapati-mahi/virtual-closet",
    language: "JavaScript",
    stargazers_count: 0,
    forks_count: 0,
    updated_at: "2026-02-10T00:00:00Z",
    topics: ["react", "mediapipe", "computer-vision", "mongodb", "nodejs"]
  },
  {
    name: "customer-churn-revenue-forecasting",
    description: "Customer churn analysis and revenue forecasting project using Python, SQL, machine learning, and Power BI dashboards.",
    html_url: "https://github.com/prajapati-mahi/customer-churn-revenue-forecasting",
    language: "Python",
    stargazers_count: 0,
    forks_count: 0,
    updated_at: "2025-11-01T00:00:00Z",
    topics: ["python", "sql", "machine-learning", "powerbi", "churn-prediction"]
  },
  {
    name: "fossee-hybrid-app",
    description: "CSV upload, visualization on web and desktop environments with Python and responsive charting.",
    html_url: "https://github.com/prajapati-mahi/fossee-hybrid-app",
    language: "Python",
    stargazers_count: 0,
    forks_count: 0,
    updated_at: "2025-09-01T00:00:00Z",
    topics: ["python", "desktop", "web", "data-visualization"]
  },
  {
    name: "LeetCode",
    description: "Algorithmic problem solutions in C++ covering dynamic programming, graphs, trees, arrays, and binary search.",
    html_url: "https://github.com/prajapati-mahi/LeetCode",
    language: "C++",
    stargazers_count: 0,
    forks_count: 0,
    updated_at: "2026-01-01T00:00:00Z",
    topics: ["leetcode", "cpp", "data-structures", "algorithms"]
  }
];

export async function getGitHubRepositories(): Promise<GitHubRepo[]> {
  try {
    const response = await fetch("https://api.github.com/users/prajapati-mahi/repos?sort=updated&per_page=15", {
      headers: {
        Accept: "application/vnd.github.v3+json",
        "User-Agent": "Mahi-Prajapati-Portfolio"
      },
      next: { revalidate: 3600 } // Cache for 1 hour
    });

    if (!response.ok) {
      return fallbackRepos;
    }

    const data = await response.json();
    if (!Array.isArray(data)) {
      return fallbackRepos;
    }

    // Filter out profile repository if empty
    const filtered = data
      .filter((repo: { name: string }) => repo.name !== "prajapati-mahi" && repo.name !== "self-introduction")
      .map((r: { name: string; description: string | null; html_url: string; language: string | null; stargazers_count: number; forks_count: number; updated_at: string; topics?: string[] }) => ({
        name: r.name,
        description: r.description,
        html_url: r.html_url,
        language: r.language,
        stargazers_count: r.stargazers_count || 0,
        forks_count: r.forks_count || 0,
        updated_at: r.updated_at,
        topics: r.topics || []
      }));

    return filtered.length > 0 ? filtered : fallbackRepos;
  } catch {
    return fallbackRepos;
  }
}
