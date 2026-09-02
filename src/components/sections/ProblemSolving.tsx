import React from "react";
import { Code2, ArrowUpRight, CheckCircle2, Terminal, Cpu } from "lucide-react";

export function ProblemSolving() {
  const topics = [
    { title: "Dynamic Programming", desc: "Optimal substructure, memoization & tabulation" },
    { title: "Graph Algorithms", desc: "BFS, DFS, Dijkstra, Topo-Sort & Disjoint Sets" },
    { title: "Trees & Binary Search", desc: "BST traversals, segment trees & binary partitions" },
    { title: "Concurrency & Data Structures", desc: "Hash maps, heaps, stacks & monotonic queues" }
  ];

  return (
    <section className="py-20 border-t border-white/[0.06] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-white/[0.08] bg-gradient-to-b from-[#0e1220] to-[#080a11] p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          {/* Subtle glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 blur-3xl rounded-full pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Info */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-mono font-medium text-amber-300">
                <Code2 className="h-3.5 w-3.5" />
                <span>Algorithmic Rigor & Data Structures</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Problem Solving Mindset
              </h2>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                "Solving problems. Learning patterns. Getting better every day."
              </p>

              <p className="text-xs sm:text-sm text-slate-400 max-w-xl leading-relaxed">
                Approaching engineering problems through first-principles algorithmic analysis. Deep focus on time/space complexity optimization, memory access patterns, and clean implementations in C++ and Java.
              </p>

              <div className="pt-2">
                <a
                  href="https://leetcode.com/u/mahi_prajapati02/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-amber-500/40 bg-amber-500/20 px-5 py-2.5 text-sm font-bold text-amber-200 hover:bg-amber-500/30 transition-all shadow-md shadow-amber-950/50"
                >
                  <Code2 className="h-4 w-4 text-amber-400" />
                  <span>View LeetCode Profile</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Right Topic Cards */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {topics.map((t, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-white/5 bg-black/40 p-4 flex flex-col justify-between"
                >
                  <div>
                    <div className="text-[10px] font-mono font-bold text-amber-400">FOCUS 0{idx + 1}</div>
                    <div className="text-xs sm:text-sm font-bold text-white mt-1">{t.title}</div>
                  </div>
                  <div className="text-[11px] text-slate-400 mt-2 leading-relaxed">
                    {t.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
