"use client";

import React, { useState, useEffect } from "react";
import { GitHubRepo } from "@/types";
import { fallbackRepos } from "@/lib/github";
import { ArrowUpRight, Code } from "lucide-react";
import { GitHubIcon } from "@/components/ui/Icons";

export function GitHubActivity() {
  const [repos, setRepos] = useState<GitHubRepo[]>(fallbackRepos);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchRepos() {
      setLoading(true);
      try {
        const res = await fetch("/api/github");
        if (res.ok) {
          const data = await res.json();
          if (data.repos && Array.isArray(data.repos) && data.repos.length > 0) {
            setRepos(data.repos);
          }
        }
      } catch {
        // Use static fallback
      } finally {
        setLoading(false);
      }
    }
    fetchRepos();
  }, []);

  const languageColors: Record<string, string> = {
    TypeScript: "bg-blue-400",
    JavaScript: "bg-amber-400",
    Python: "bg-emerald-400",
    "C++": "bg-purple-400"
  };

  return (
    <section className="py-20 border-t border-white/[0.06] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <GitHubIcon className="h-4 w-4 text-indigo-400" />
              <span className="text-xs font-mono font-semibold uppercase tracking-widest text-indigo-400">
                Open Source & Engineering Activity
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Built in Public
            </h2>
            <p className="text-sm sm:text-base text-slate-400 max-w-xl">
              Public repositories directly retrieved from GitHub. Every system is backed by documented source code.
            </p>
          </div>

          <a
            href="https://github.com/prajapati-mahi"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-mono font-bold text-white hover:bg-white/10 hover:border-white/20 transition-all flex items-center gap-2 w-fit"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>github.com/prajapati-mahi</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Repositories Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {repos.slice(0, 6).map((repo) => (
            <a
              key={repo.name}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-white/[0.08] bg-[#0c0e18]/80 backdrop-blur-md p-5 transition-all duration-300 hover:border-indigo-500/40 hover:bg-[#0f121e] hover:-translate-y-0.5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-white group-hover:text-indigo-300 transition-colors flex items-center gap-1.5 truncate">
                    <Code className="h-3.5 w-3.5 text-indigo-400 shrink-0" />
                    <span className="truncate">{repo.name}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-white transition-colors shrink-0" />
                </div>

                <p className="mt-2.5 text-xs text-slate-300 line-clamp-3 leading-relaxed">
                  {repo.description || "Public repository developed and maintained by Mahi Prajapati."}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs text-slate-400 font-mono">
                {repo.language ? (
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${
                        languageColors[repo.language] || "bg-slate-400"
                      }`}
                    />
                    <span>{repo.language}</span>
                  </div>
                ) : (
                  <span className="text-slate-400">Software</span>
                )}

                <span className="text-[11px] text-slate-400">Public Repo</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
