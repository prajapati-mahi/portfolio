"use client";

import React, { useState } from "react";
import { skillCategories } from "@/data/skills";
import { Code2, Layout, Server, Database, Brain, Cpu, Check, Layers } from "lucide-react";

export function TechConstellation() {
  const [selectedCategory, setSelectedCategory] = useState<string>("Core Languages");

  const iconMap: Record<string, React.ReactNode> = {
    Code2: <Code2 className="h-5 w-5 text-indigo-400" />,
    Layout: <Layout className="h-5 w-5 text-sky-400" />,
    Server: <Server className="h-5 w-5 text-purple-400" />,
    Database: <Database className="h-5 w-5 text-emerald-400" />,
    Brain: <Brain className="h-5 w-5 text-pink-400" />,
    Cpu: <Cpu className="h-5 w-5 text-amber-400" />
  };

  const activeCategoryData = skillCategories.find((c) => c.title === selectedCategory) || skillCategories[0];

  return (
    <section id="skills" className="py-20 border-t border-white/[0.06] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-indigo-400" />
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-indigo-400">
              Technical Stack & Domain Competencies
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Technology Map
          </h2>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl">
            A comprehensive overview of programming languages, frameworks, datastores, ML libraries, and tooling across the software engineering spectrum.
          </p>
        </div>

        {/* Category Navigation Tabs */}
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {skillCategories.map((cat) => {
            const isSelected = selectedCategory === cat.title;
            return (
              <button
                key={cat.title}
                onClick={() => setSelectedCategory(cat.title)}
                className={`rounded-xl border p-3.5 text-left transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                  isSelected
                    ? "border-indigo-500 bg-indigo-600/20 text-white shadow-lg shadow-indigo-950/50"
                    : "border-white/[0.08] bg-[#0c0e18]/80 text-slate-400 hover:border-white/20 hover:text-slate-200"
                }`}
              >
                <div className="p-2 rounded-lg bg-white/5 w-fit border border-white/5">
                  {iconMap[cat.icon]}
                </div>
                <div>
                  <div className="text-xs font-bold font-mono tracking-tight text-white line-clamp-1">
                    {cat.title}
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5">
                    {cat.skills.length} competencies
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Category Display Grid */}
        <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#0c0e18]/90 backdrop-blur-md p-6 sm:p-8 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-white/[0.08]">
            <div>
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                {iconMap[activeCategoryData.icon]}
                <span>{activeCategoryData.title}</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                {activeCategoryData.description}
              </p>
            </div>
            <div className="text-xs font-mono text-indigo-400 bg-indigo-950/40 px-3 py-1.5 rounded-lg border border-indigo-500/20 w-fit">
              Production Tested
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
            {activeCategoryData.skills.map((skill) => (
              <div
                key={skill.name}
                className="group rounded-xl border border-white/5 bg-white/[0.02] p-4 transition-all hover:border-indigo-500/40 hover:bg-white/[0.04] flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-indigo-400 group-hover:scale-125 transition-transform" />
                  <div>
                    <div className="text-sm font-bold text-white font-mono">
                      {skill.name}
                    </div>
                    {skill.tag && (
                      <div className="text-[11px] text-slate-400 font-mono mt-0.5">
                        {skill.tag}
                      </div>
                    )}
                  </div>
                </div>

                <div className="h-6 w-6 rounded-md bg-white/5 flex items-center justify-center text-slate-400 border border-white/5 group-hover:text-emerald-400 group-hover:border-emerald-500/30 transition-colors">
                  <Check className="h-3.5 w-3.5" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
