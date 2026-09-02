"use client";

import React from "react";
import { whatIBuildCategories } from "@/data/skills";
import { Layers, Sparkles, Server, Cpu, ArrowUpRight } from "lucide-react";

export function WhatIBuild() {
  const iconMap: Record<string, React.ReactNode> = {
    Layers: <Layers className="h-6 w-6 text-sky-400" />,
    Sparkles: <Sparkles className="h-6 w-6 text-indigo-400" />,
    Server: <Server className="h-6 w-6 text-purple-400" />,
    Cpu: <Cpu className="h-6 w-6 text-emerald-400" />
  };

  return (
    <section id="what-i-build" className="py-20 border-t border-white/[0.06] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="space-y-2">
          <span className="text-xs font-mono font-semibold uppercase tracking-widest text-indigo-400">
            Core Engineering Pillars
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            What I Build
          </h2>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl">
            From distributed backend systems and explainable machine learning models to responsive end-to-end applications.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {whatIBuildCategories.map((cat) => (
            <div
              key={cat.number}
              className="group relative rounded-2xl border border-white/[0.08] bg-[#0c0e18]/80 backdrop-blur-md p-7 transition-all duration-300 hover:border-indigo-500/40 hover:bg-[#0f121e] hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-950/30 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.08] group-hover:scale-110 transition-transform">
                    {iconMap[cat.icon]}
                  </div>
                  <span className="font-mono text-xl font-extrabold text-slate-400 group-hover:text-indigo-400 transition-colors">
                    {cat.number}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold text-white tracking-tight group-hover:text-indigo-300 transition-colors">
                  {cat.title}
                </h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  {cat.description}
                </p>
              </div>

              {/* Technologies Pills */}
              <div className="mt-6 pt-4 border-t border-white/[0.06] flex flex-wrap gap-1.5">
                {cat.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-white/5 bg-white/[0.03] px-2.5 py-1 text-xs font-mono text-slate-400 group-hover:text-slate-200 transition-colors"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
