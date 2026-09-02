import React from "react";
import { Terminal, Lightbulb, Compass, Code, ArrowUpRight } from "lucide-react";

export function AboutSection() {
  return (
    <section id="about" className="py-20 border-t border-white/[0.06] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Narrative */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-2">
              <Compass className="h-4 w-4 text-indigo-400" />
              <span className="text-xs font-mono font-semibold uppercase tracking-widest text-indigo-400">
                Engineering Philosophy
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              About Me
            </h2>

            <div className="space-y-4 text-base text-slate-300 leading-relaxed font-normal">
              <p>
                I'm a Computer Science undergraduate who enjoys turning ideas into working software. My interests sit at the intersection of full-stack engineering, backend systems, AI/ML, and problem solving.
              </p>
              <p>
                I enjoy understanding how systems work under the hood — whether that's designing concurrency-safe database constraints in PostgreSQL, dissecting how local Shapley feature attributions operate in TreeSHAP, or creating low-latency WebSocket rooms for real-time applications.
              </p>
              <p>
                My approach to software is simple: build things that solve real problems, write production-ready code with solid architectures, and maintain an uncompromising curiosity for how complex systems scale.
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3 font-mono text-xs text-indigo-300">
              <span className="rounded-lg border border-indigo-500/30 bg-indigo-950/40 px-3 py-1.5">
                • BUILD. SHIP. LEARN. ITERATE.
              </span>
            </div>
          </div>

          {/* Right Highlights Box */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl border border-white/[0.08] bg-[#0c0e18]/90 backdrop-blur-md p-6 space-y-4">
              <h3 className="text-sm font-mono uppercase tracking-wider text-slate-400">
                Guiding Principles
              </h3>

              <div className="space-y-3">
                <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3.5">
                  <div className="text-xs font-bold text-white flex items-center gap-1.5">
                    <Code className="h-3.5 w-3.5 text-indigo-400" />
                    <span>Systems Underneath, Not Just Frameworks</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                    Prioritizing understanding concurrency models, transaction guarantees, and algorithmic complexity over skin-deep syntax.
                  </p>
                </div>

                <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3.5">
                  <div className="text-xs font-bold text-white flex items-center gap-1.5">
                    <Lightbulb className="h-3.5 w-3.5 text-purple-400" />
                    <span>Explainable & Auditable Intelligence</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                    Building AI features that provide mathematical explainability, fairness guarantees, and human-in-the-loop oversight.
                  </p>
                </div>

                <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3.5">
                  <div className="text-xs font-bold text-white flex items-center gap-1.5">
                    <Terminal className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Product-Minded Execution</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                    Connecting deep backend rigor with refined user interfaces and intuitive interaction flows.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
