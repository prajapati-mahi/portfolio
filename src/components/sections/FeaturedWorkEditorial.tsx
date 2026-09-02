"use client";

import React, { useState } from "react";
import { projects } from "@/data/projects";
import { Project } from "@/types";
import { ArrowUpRight, Sparkles, ExternalLink, Code2 } from "lucide-react";
import { GitHubIcon } from "@/components/ui/Icons";
import VisualCreditIQ from "@/components/projects/VisualCreditIQ";
import VisualZeroTrace from "@/components/projects/VisualZeroTrace";
import VisualSudoku from "@/components/projects/VisualSudoku";
import VisualHealthcare from "@/components/projects/VisualHealthcare";
import VisualCloset from "@/components/projects/VisualCloset";
import { ProjectModal } from "@/components/projects/ProjectModal";

export function FeaturedWorkEditorial() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [expandedDemoId, setExpandedDemoId] = useState<string | null>(null);

  const toggleDemo = (id: string) => {
    setExpandedDemoId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="work" className="py-24 border-t border-white/[0.08] relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-16">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-handwriting text-xl text-amber-300 font-bold">hand-crafted systems ✦</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mt-1">
              Featured Work
            </h2>
          </div>
          <p className="text-sm text-neutral-400 font-mono">
            [ 05 Selected Production Projects ]
          </p>
        </div>

        {/* Numbered Project Cards */}
        <div className="space-y-12">
          {projects.map((project, index) => {
            const num = `00${index + 1}`;
            const isDemoOpen = expandedDemoId === project.id;

            return (
              <div
                key={project.id}
                className="group relative rounded-3xl border border-white/[0.08] bg-[#12141c]/90 hover:border-white/20 transition-all duration-300 p-6 sm:p-10 shadow-xl"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Left Column: Huge Number & Meta */}
                  <div className="lg:col-span-3 space-y-3">
                    <span className="text-5xl sm:text-6xl font-extrabold font-mono text-neutral-600 group-hover:text-white transition-colors">
                      {num}
                    </span>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-400 bg-white/[0.04] px-2.5 py-1 rounded-md border border-white/5">
                        {project.category}
                      </span>
                      <span className="text-[11px] font-mono text-neutral-500 py-1">
                        {project.year}
                      </span>
                    </div>
                  </div>

                  {/* Right Column: Title, Core Metrics, Summary & Actions */}
                  <div className="lg:col-span-9 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <h3
                        onClick={() => setSelectedProject(project)}
                        className="text-2xl sm:text-3xl font-bold text-white tracking-tight group-hover:text-amber-300 transition-colors cursor-pointer flex items-center gap-2"
                      >
                        <span>{project.title}</span>
                        <ArrowUpRight className="h-5 w-5 text-neutral-500 group-hover:text-amber-300 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                      </h3>

                      <div className="flex items-center gap-2 shrink-0">
                        {project.interactiveComponent && (
                          <button
                            onClick={() => toggleDemo(project.id)}
                            className={`rounded-full px-3.5 py-1.5 text-xs font-mono font-medium transition-all cursor-pointer ${
                              isDemoOpen
                                ? "bg-amber-400 text-black font-semibold"
                                : "bg-white/5 hover:bg-white/10 text-neutral-300 border border-white/10"
                            }`}
                          >
                            {isDemoOpen ? "Hide Sandbox" : "⚡ Live Sandbox"}
                          </button>
                        )}
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-full border border-white/10 bg-white/5 text-neutral-300 hover:text-white hover:bg-white/10 transition-colors"
                          title="View GitHub Repository"
                        >
                          <GitHubIcon className="h-4 w-4" />
                        </a>
                      </div>
                    </div>

                    <p className="text-sm font-mono text-neutral-400">
                      {project.tagline}
                    </p>

                    <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                      {project.summary}
                    </p>

                    {/* Key Metrics / Highlights Strip */}
                    {project.metrics && project.metrics.length > 0 && (
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                        {project.metrics.map((m, idx) => (
                          <div
                            key={idx}
                            className="rounded-xl border border-white/5 bg-black/40 p-3"
                          >
                            <div className="text-[10px] font-mono uppercase tracking-wider text-neutral-400">
                              {m.label}
                            </div>
                            <div className="text-sm font-bold font-mono text-white mt-0.5">
                              {m.value}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Interactive Sandbox Expander */}
                    {isDemoOpen && project.interactiveComponent && (
                      <div className="mt-4 pt-4 border-t border-white/10 animate-in fade-in duration-200">
                        <div className="text-xs font-mono text-amber-300 mb-2 flex items-center gap-1.5">
                          <Sparkles className="h-3.5 w-3.5" />
                          <span>Interactive Architecture Simulation:</span>
                        </div>
                        <div className="rounded-2xl border border-white/10 overflow-hidden bg-black/50 p-2 sm:p-4">
                          {project.interactiveComponent === "credit-iq" && <VisualCreditIQ />}
                          {project.interactiveComponent === "zero-trace" && <VisualZeroTrace />}
                          {project.interactiveComponent === "sudoku" && <VisualSudoku />}
                          {project.interactiveComponent === "healthcare" && <VisualHealthcare />}
                          {project.interactiveComponent === "closet" && <VisualCloset />}
                        </div>
                      </div>
                    )}

                    {/* Technologies Pills */}
                    <div className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06]">
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.map((t) => (
                          <span
                            key={t}
                            className="rounded-md bg-white/[0.04] px-2.5 py-1 text-[11px] font-mono text-neutral-400"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <button
                        onClick={() => setSelectedProject(project)}
                        className="text-xs font-mono text-neutral-400 hover:text-white flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <span>Full Architecture Breakdown</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Deep Dive Architecture Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
