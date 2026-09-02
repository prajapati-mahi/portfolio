"use client";

import React from "react";
import { Trophy, Medal, Sparkles, BookOpen, Brain, Terminal, Heart } from "lucide-react";
import { LeetCodeIcon } from "@/components/ui/Icons";

export function CoolStuffSection() {
  const coolStuff = [
    {
      title: "Advitya '25 Cricket Champions",
      tag: "SPORTS / GOLD MEDAL 🏆",
      note: "team victory!",
      description:
        "Led and competed in the university-wide championship tournament, securing 1st place and the Gold Medal through strategic teamwork, focus under pressure, and coordination.",
      icon: <Trophy className="h-6 w-6 text-amber-400" />,
      color: "border-amber-500/30 bg-amber-950/20"
    },
    {
      title: "Health-Hack 2026 Finalist",
      tag: "HACKATHON / TOP 20 🚀",
      note: "out of 600+ teams!",
      description:
        "Ranked in the Top 20 among 600+ teams and 2,500+ developers nationwide for architecting a concurrency-safe healthcare booking engine with dual-stage LLM triage.",
      icon: <Sparkles className="h-6 w-6 text-cyan-400" />,
      color: "border-cyan-500/30 bg-cyan-950/20"
    },
    {
      title: "Aarambh '25 Football Tournament",
      tag: "SPORTS / SILVER MEDAL 🥈",
      note: "runner-up match",
      description:
        "Competed in the annual inter-college football cup, demonstrating endurance, fast tactical decision-making, and high agility to claim the Silver Medal.",
      icon: <Medal className="h-6 w-6 text-slate-300" />,
      color: "border-slate-500/30 bg-slate-900/30"
    },
    {
      title: "200+ Algorithmic Problems Solved",
      tag: "LEETCODE / DSA ♟️",
      note: "logic & recursion",
      description:
        "Obsessed with algorithmic optimization. Regularly solving medium and hard problems across graphs, recursion, backtracking, and dynamic programming.",
      icon: <LeetCodeIcon className="h-6 w-6 text-amber-400" />,
      color: "border-amber-500/30 bg-amber-950/20"
    },
    {
      title: "Explainability in Machine Learning",
      tag: "THE RECENT READ 📚",
      note: "TreeSHAP & Fairness",
      description:
        "Deeply exploring why black-box ML models fail in high-stakes decisions and how SHAP force plots and Disparate Impact metrics protect real-world users.",
      icon: <BookOpen className="h-6 w-6 text-emerald-400" />,
      color: "border-emerald-500/30 bg-emerald-950/20"
    },
    {
      title: "Zero to One Builder",
      tag: "ENGINEERING PHILOSOPHY ⚡",
      note: "building things with care",
      description:
        "“She doesn't just learn technologies. She builds things with them.” I believe software engineering is most rewarding when an idea turns into a deployed tool that solves a real frustration.",
      icon: <Heart className="h-6 w-6 text-rose-400" />,
      color: "border-rose-500/30 bg-rose-950/20"
    }
  ];

  return (
    <section id="cool-stuff" className="py-24 border-t border-white/[0.08] relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="font-handwriting text-xl text-amber-300 font-bold">fun facts & milestones ✦</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mt-1">
              Some more cool stuff
            </h2>
          </div>
          <p className="text-sm text-neutral-400 font-mono">
            [ Beyond the Codebase ]
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coolStuff.map((item, idx) => (
            <div
              key={idx}
              className={`relative rounded-3xl border ${item.color} p-7 flex flex-col justify-between backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white/30 shadow-lg`}
            >
              {/* Handwriting sticky note tag */}
              <div className="absolute -top-3.5 right-6 rotate-3 rounded-md bg-neutral-900 border border-white/10 px-2.5 py-0.5 shadow-md">
                <span className="font-handwriting text-sm text-amber-300 font-bold">
                  {item.note}
                </span>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-2xl bg-black/40 border border-white/10 w-fit">
                    {item.icon}
                  </div>
                  <span className="text-[10px] font-mono tracking-wider text-neutral-400">
                    {item.tag}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold text-white tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-neutral-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
