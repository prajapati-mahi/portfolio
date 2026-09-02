"use client";

import React from "react";
import { skillCategories } from "@/data/skills";
import { Terminal, Code2, Cpu, Database, Server, Brain } from "lucide-react";

export function AboutMinimal() {
  return (
    <section id="about" className="py-24 border-t border-white/[0.08] relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Story & Philosophy */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="font-handwriting text-xl text-cyan-300 font-bold">who I am ✦</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-1">
                About Me
              </h2>
            </div>

            <div className="space-y-4 text-neutral-300 text-sm sm:text-base leading-relaxed">
              <p>
                I am a developer who enjoys building software end-to-end. From designing schema relationships and concurrency safeguards in PostgreSQL to architecting explainable ML inference pipelines, I care deeply about how systems perform in the real world.
              </p>
              <p>
                Currently pursuing my B.Tech in Computer Science at VIT Bhopal (CGPA: 9.15/10). When I'm not writing code or analyzing model metrics, you'll find me competing on the cricket pitch, playing football, or solving algorithmic puzzles.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#12141c] p-5 space-y-2">
              <div className="text-xs font-mono text-neutral-400 uppercase tracking-wider">
                Current Positioning:
              </div>
              <div className="text-sm font-semibold text-white">
                Full-Stack Developer | AI & NLP Enthusiast | Problem Solver
              </div>
              <div className="text-xs font-mono text-emerald-400">
                Available for Software Engineering Roles (Summer / Fall '26)
              </div>
            </div>
          </div>

          {/* Right Column: Stack & Technologies */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="font-handwriting text-xl text-amber-300 font-bold">technical toolkit ✦</span>
              <h3 className="text-2xl font-bold text-white tracking-tight mt-1">
                Skills & Technologies
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {skillCategories.map((cat) => (
                <div
                  key={cat.title}
                  className="rounded-2xl border border-white/[0.08] bg-[#12141c]/80 p-5 space-y-3"
                >
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <span className="text-xs font-bold font-mono text-white">
                      {cat.title}
                    </span>
                    <span className="text-[10px] font-mono text-neutral-400">
                      {cat.skills.length} tools
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {cat.skills.map((s) => (
                      <span
                        key={s.name}
                        className="rounded-md bg-white/[0.04] px-2 py-1 text-xs font-mono text-neutral-300 hover:text-white transition-colors"
                      >
                        {s.name}
                      </span>
                    ))}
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
