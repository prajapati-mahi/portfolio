"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projectsData } from "@/data/projects";
import type { ProjectItem } from "@/types";
import { GitHubIcon } from "@/components/ui/Icons";
import { ProjectPreviewArtwork } from "@/components/projects/ProjectPreviewArtwork";
import { CaseStudyDrawer } from "@/components/projects/CaseStudyDrawer";

export function SelectedWork() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section
      id="work"
      className="scroll-mt-24 border-t border-[var(--border-hairline)] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-12 sm:pb-16">
          <div className="space-y-3">
            <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">
              02 / Selected Work
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl leading-[1.02] tracking-[-0.02em] text-[var(--text-primary)]">
              Engineering <span className="italic">Case Studies</span>
            </h2>
          </div>

          <p className="font-mono-tech text-xs text-[var(--text-muted)]">
            {projectsData.length} of {projectsData.length} shipped projects · Click any card for details
          </p>
        </div>

        {/* Case Study Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {projectsData.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{
                duration: 0.55,
                delay: idx % 2 === 1 ? 0.08 : 0,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`group relative flex flex-col justify-between rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 sm:p-8 backdrop-blur-xl transition-all duration-300 hover:border-[var(--border-strong)] ${
                idx === 0 ? "lg:col-span-2" : ""
              }`}
            >
              <div className={idx === 0 ? "grid grid-cols-1 lg:grid-cols-12 gap-8 items-center" : "space-y-6"}>
                {/* Visual Preview Tile */}
                <div
                  className={
                    idx === 0
                      ? "lg:col-span-6 transition-transform duration-500 group-hover:scale-[1.015]"
                      : "transition-transform duration-500 group-hover:scale-[1.015]"
                  }
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Open case study for ${project.title}`}
                    className="block w-full text-left cursor-pointer rounded-[12px]"
                  >
                    <ProjectPreviewArtwork title={project.title} visual={project.visual} />
                  </button>
                </div>

                {/* Metadata, Outcome, Stack & Actions */}
                <div className={idx === 0 ? "lg:col-span-6 space-y-5" : "space-y-4"}>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="font-editorial italic text-2xl sm:text-3xl text-[var(--text-muted)] group-hover:text-[var(--text-primary)] transition-colors">
                        {project.index}
                      </span>
                      <span className="text-xs font-medium text-[var(--text-muted)]">
                        {project.category}
                      </span>
                    </div>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} on GitHub`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--cta-ghost-bg)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--cta-ghost-hover)] transition-colors shrink-0"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                  </div>

                  <div className="space-y-2">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-left group/title cursor-pointer"
                    >
                      <h3 className="font-editorial italic text-3xl sm:text-4xl leading-tight tracking-[-0.015em] text-[var(--text-primary)] inline-flex items-center gap-2">
                        <span>{project.title}</span>
                        <ArrowUpRight
                          className="h-5 w-5 text-[var(--text-muted)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--text-primary)]"
                          aria-hidden="true"
                        />
                      </h3>
                    </button>

                    <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                      {project.outcome}
                    </p>

                    {project.sourceNote && (
                      <p className="inline-block rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-0.5 font-mono-tech text-[11px] text-[var(--text-muted)]">
                        {project.sourceNote}
                      </p>
                    )}
                  </div>

                  {/* Stack Chips */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-0.5 font-mono-tech text-[11px] text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Hover-revealed / subtle Case Study Trigger */}
                  <div className="pt-2 flex items-center justify-between border-t border-[var(--border-hairline)]">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-xs font-medium text-[var(--text-muted)] group-hover:text-[var(--text-primary)] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Read architecture &amp; problem breakdown</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Case Study Drawer Modal */}
      <CaseStudyDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
