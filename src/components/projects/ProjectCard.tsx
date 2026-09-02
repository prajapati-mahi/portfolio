"use client";

import React from "react";
import { Project } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/ui/Icons";
import VisualCreditIQ from "./VisualCreditIQ";
import VisualZeroTrace from "./VisualZeroTrace";
import VisualSudoku from "./VisualSudoku";
import VisualHealthcare from "./VisualHealthcare";
import VisualCloset from "./VisualCloset";

interface ProjectCardProps {
  project: Project;
  onOpenDetails: (project: Project) => void;
}

export function ProjectCard({ project, onOpenDetails }: ProjectCardProps) {
  const categoryColors: Record<string, string> = {
    Backend: "border-sky-500/30 text-sky-400 bg-sky-500/10",
    "AI / ML": "border-indigo-500/30 text-indigo-400 bg-indigo-500/10",
    "Full-Stack": "border-purple-500/30 text-purple-400 bg-purple-500/10",
    "Real-Time": "border-emerald-500/30 text-emerald-400 bg-emerald-500/10"
  };

  return (
    <div
      className="group relative rounded-2xl border border-white/[0.08] bg-[#0c0e17]/90 backdrop-blur-md p-6 sm:p-7 transition-all duration-300 hover:border-indigo-500/40 hover:shadow-2xl hover:shadow-indigo-950/40 flex flex-col justify-between"
    >
      {/* Top Bar: Category & Year */}
      <div>
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/[0.06]">
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wider font-mono uppercase ${
                categoryColors[project.category] || "border-white/10 text-slate-300"
              }`}
            >
              {project.category}
            </span>
            <span className="text-[11px] font-mono text-slate-400">
              {project.year}
            </span>
          </div>

          <span className="text-[11px] font-mono font-medium text-slate-400 bg-white/[0.03] px-2 py-0.5 rounded border border-white/5">
            {project.badgeText}
          </span>
        </div>

        {/* Title & Tagline */}
        <div className="mt-4">
          <h3
            onClick={() => onOpenDetails(project)}
            className="text-xl sm:text-2xl font-bold text-white tracking-tight group-hover:text-indigo-300 transition-colors cursor-pointer flex items-center gap-2"
          >
            <span>{project.title}</span>
            <ArrowUpRight className="h-5 w-5 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all text-indigo-400" />
          </h3>
          <p className="mt-1 text-xs sm:text-sm font-medium text-indigo-300/80 line-clamp-1 font-mono">
            {project.tagline}
          </p>
          <p className="mt-3 text-sm text-slate-300 leading-relaxed line-clamp-3">
            {project.summary}
          </p>
        </div>

        {/* Verified Metrics / Architecture Badges */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {project.metrics.map((m, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-white/[0.06] bg-black/40 p-2.5 flex flex-col justify-between"
              >
                <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400">
                  {m.label}
                </span>
                <span className="text-sm sm:text-base font-bold font-mono text-white mt-0.5">
                  {m.value}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Interactive Mini Preview Container if Available */}
        {project.interactiveComponent && (
          <div className="mt-5 overflow-hidden rounded-xl border border-white/10 bg-black/40">
            {project.interactiveComponent === "credit-iq" && <VisualCreditIQ />}
            {project.interactiveComponent === "zero-trace" && <VisualZeroTrace />}
            {project.interactiveComponent === "sudoku" && <VisualSudoku />}
            {project.interactiveComponent === "healthcare" && <VisualHealthcare />}
            {project.interactiveComponent === "closet" && <VisualCloset />}
          </div>
        )}

        {/* Technology Pills */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 7).map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center rounded-md border border-white/5 bg-white/[0.03] px-2 py-1 text-xs font-mono text-slate-300"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 7 && (
            <span className="inline-flex items-center rounded-md border border-white/5 bg-white/[0.03] px-2 py-1 text-xs font-mono text-slate-400">
              +{project.technologies.length - 7} more
            </span>
          )}
        </div>
      </div>

      {/* Action Footer */}
      <div className="mt-6 pt-4 border-t border-white/[0.08] flex items-center justify-between gap-3">
        <button
          onClick={() => onOpenDetails(project)}
          className="text-xs sm:text-sm font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <span>Architecture & Deep-Dive</span>
          <ArrowUpRight className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/20 transition-all flex items-center gap-1"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Live Demo</span>
            </a>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-white/10 hover:text-white transition-all flex items-center gap-1.5"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </div>
  );
}
