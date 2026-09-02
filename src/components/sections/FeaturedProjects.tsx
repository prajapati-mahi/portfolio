"use client";

import React, { useState } from "react";
import { projects, secondaryProjects } from "@/data/projects";
import { Project, ProjectCategory } from "@/types";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectModal } from "@/components/projects/ProjectModal";
import { Sparkles, ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/ui/Icons";

export function FeaturedProjects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories: ProjectCategory[] = ["All", "Full-Stack", "AI / ML", "Backend", "Real-Time"];

  const filteredProjects = projects.filter((p) => {
    if (activeCategory === "All") return true;
    return p.categories.includes(activeCategory);
  });

  return (
    <section id="projects" className="py-20 border-t border-white/[0.06] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-cyan-400" />
              <span className="text-xs font-mono font-semibold uppercase tracking-widest text-cyan-400">
                Primary Engineering Showcase
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Selected Work
            </h2>
            <p className="text-sm sm:text-base text-slate-400 max-w-xl">
              Systems I've designed, built, and shipped. Verified against source repositories with interactive architecture sandboxes.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/[0.08] bg-white/[0.03] p-1.5 backdrop-blur-md">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-medium font-mono transition-all cursor-pointer ${
                    isActive
                      ? "bg-cyan-600 text-white font-semibold shadow-md shadow-cyan-600/30"
                      : "text-slate-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Projects Grid */}
        <div className="mt-10 space-y-8">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpenDetails={(p) => setSelectedProject(p)}
            />
          ))}
        </div>

        {/* Secondary Notable Projects */}
        <div className="mt-16 pt-10 border-t border-white/[0.06]">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-white tracking-tight">
              Other Notable Engineering Projects
            </h3>
            <a
              href="https://github.com/prajapati-mahi?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono text-cyan-400 hover:underline flex items-center gap-1"
            >
              <span>Explore all on GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {secondaryProjects.map((p) => (
              <div
                key={p.id}
                className="rounded-2xl border border-white/[0.08] bg-[#0c1017]/60 p-6 backdrop-blur-md flex flex-col justify-between hover:border-cyan-500/30 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-semibold text-cyan-400">
                      {p.badgeText}
                    </span>
                    <span className="text-xs font-mono text-slate-400">{p.year}</span>
                  </div>
                  <h4 className="text-lg font-bold text-white mt-2">{p.title}</h4>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                    {p.summary}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-white/5 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {p.technologies.map((t) => (
                      <span key={t} className="rounded bg-white/5 px-2 py-0.5 text-[11px] font-mono text-slate-400">
                        {t}
                      </span>
                    ))}
                  </div>

                  <a
                    href={p.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded-lg border border-white/10 bg-white/5 text-slate-300 hover:text-white hover:border-cyan-500/40 transition-colors"
                    title="View GitHub Repository"
                  >
                    <GitHubIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Project Deep-Dive Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
