"use client";

import React from "react";
import { Briefcase, GraduationCap, Award, CheckCircle2 } from "lucide-react";

export function ExperienceSection() {
  const experiences = [
    {
      company: "VIT Bhopal University",
      role: "B.Tech in Computer Science & Engineering (Core)",
      period: "2023 – Present",
      location: "Bhopal, India",
      highlight: "CGPA: 9.15 / 10.0",
      points: [
        "Core focus in Data Structures & Algorithms, Operating Systems, Database Management Systems, Computer Networks, and Artificial Intelligence.",
        "Consistently maintained high academic standing (9.15 CGPA) while actively building and shipping production-grade software."
      ]
    },
    {
      company: "Deloitte Hacksplosion 2026",
      role: "GenW.AI Architect (Level 2) & Explorer (Level 1)",
      period: "2026",
      location: "Deloitte AI Track",
      highlight: "Dual Verified Credential",
      points: [
        "Mastered advanced generative AI architecture paradigms, prompt engineering, agentic orchestration, and enterprise LLM deployment patterns.",
        "Designed and evaluated end-to-end multi-agent AI systems with strict verification and governance controls."
      ]
    },
    {
      company: "ServiceNow University",
      role: "Virtual Internship Program",
      period: "2025",
      location: "ServiceNow",
      highlight: "Enterprise Systems",
      points: [
        "Hands-on architectural training in enterprise workflow automation, cloud platform scaling, and ServiceNow administration.",
        "Designed modular business rules, automated scripting triggers, and enterprise integration patterns."
      ]
    }
  ];

  return (
    <section id="experience" className="py-24 border-t border-white/[0.08] relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16">
          <span className="font-handwriting text-xl text-emerald-300 font-bold">education & experience ✦</span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mt-1">
            Experience & Journey
          </h2>
        </div>

        {/* Experience List */}
        <div className="space-y-8">
          {experiences.map((exp, idx) => (
            <div
              key={idx}
              className="rounded-3xl border border-white/[0.08] bg-[#12141c]/80 p-6 sm:p-8 backdrop-blur-md transition-all hover:border-white/20"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-white/[0.06]">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                    {exp.company}
                  </h3>
                  <div className="text-sm font-medium text-neutral-300 mt-0.5">
                    {exp.role}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-white/[0.06] px-3 py-1 text-xs font-mono text-neutral-300 border border-white/10">
                    {exp.period}
                  </span>
                  <span className="rounded-full bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 px-3 py-1 text-xs font-mono font-semibold">
                    {exp.highlight}
                  </span>
                </div>
              </div>

              <div className="mt-4 space-y-2">
                {exp.points.map((pt, pIdx) => (
                  <p key={pIdx} className="text-sm sm:text-base text-neutral-300 leading-relaxed flex items-start gap-2.5">
                    <span className="text-neutral-500 font-mono mt-1">✦</span>
                    <span>{pt}</span>
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
