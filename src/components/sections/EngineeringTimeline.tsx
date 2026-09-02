"use client";

import React from "react";
import { timelineMilestones } from "@/data/timeline";
import { GitCommit, ArrowRight, CheckCircle2, Milestone } from "lucide-react";

export function EngineeringTimeline() {
  return (
    <section id="timeline" className="py-20 border-t border-white/[0.06] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Milestone className="h-4 w-4 text-indigo-400" />
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-indigo-400">
              Evolution & Milestones
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            My Engineering Journey
          </h2>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl">
            A progression through shipped systems, expanding from foundational full-stack architectures into high-throughput concurrency, real-time engines, and explainable AI pipelines.
          </p>
        </div>

        {/* Timeline Flow */}
        <div className="mt-12 relative border-l border-indigo-500/20 ml-4 sm:ml-8 space-y-10">
          {timelineMilestones.map((item, idx) => (
            <div key={idx} className="relative pl-6 sm:pl-10 group">
              {/* Timeline Marker Dot */}
              <div className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full border-2 border-indigo-500 bg-[#090b12] group-hover:bg-indigo-500 group-hover:scale-125 transition-all shadow-md shadow-indigo-500/50" />

              <div className="rounded-2xl border border-white/[0.08] bg-[#0c0e18]/80 backdrop-blur-md p-6 transition-all duration-300 hover:border-indigo-500/40 hover:bg-[#0f121e]">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/[0.06]">
                  <div className="flex items-center gap-2">
                    <span className="rounded-md border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 text-xs font-mono font-bold text-indigo-300">
                      {item.year}
                    </span>
                    <span className="text-xs font-mono font-semibold text-slate-300">
                      {item.category}
                    </span>
                  </div>
                  <span className="text-xs font-mono font-semibold text-indigo-400">
                    {item.project}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold text-white tracking-tight">
                  {item.phase}
                </h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  {item.description}
                </p>

                {/* Key Technical Learnings */}
                <div className="mt-4 pt-3 border-t border-white/5">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2">
                    Key Technical Learnings:
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {item.keyLearnings.map((learn, lIdx) => (
                      <div
                        key={lIdx}
                        className="rounded-lg border border-white/5 bg-black/30 p-2 text-xs text-slate-300 flex items-start gap-1.5"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-indigo-400 shrink-0 mt-0.5" />
                        <span>{learn}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tags */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded bg-white/5 px-2 py-0.5 text-[11px] font-mono text-slate-400"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
