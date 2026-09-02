"use client";

import React from "react";
import { Project } from "@/types";
import { Modal } from "@/components/ui/Modal";
import { ExternalLink, CheckCircle2, AlertCircle, Wrench, ArrowRight, Layers } from "lucide-react";
import { GitHubIcon } from "@/components/ui/Icons";
import VisualCreditIQ from "./VisualCreditIQ";
import VisualZeroTrace from "./VisualZeroTrace";
import VisualSudoku from "./VisualSudoku";
import VisualHealthcare from "./VisualHealthcare";
import VisualCloset from "./VisualCloset";

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="4xl">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 text-xs font-mono font-semibold text-indigo-300">
              {project.category}
            </span>
            <span className="text-xs font-mono text-slate-400">{project.year}</span>
            <span className="text-xs font-mono text-slate-400 bg-white/5 px-2 py-0.5 rounded border border-white/5">
              {project.badgeText}
            </span>
          </div>

          <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-white tracking-tight">
            {project.title}
          </h2>
          <p className="mt-1 text-sm font-medium text-indigo-300 font-mono">
            {project.tagline}
          </p>
        </div>

        {/* Links CTAs */}
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-white hover:bg-white/20 transition-all flex items-center gap-2"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>View Source Repository</span>
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-emerald-500/40 bg-emerald-500/20 px-4 py-2 text-sm font-semibold text-emerald-300 hover:bg-emerald-500/30 transition-all flex items-center gap-2"
            >
              <ExternalLink className="h-4 w-4" />
              <span>Launch Live Application</span>
            </a>
          )}
        </div>

        {/* Interactive Sandbox if present */}
        {project.interactiveComponent && (
          <div className="mt-4">
            <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
              Interactive System Architecture Preview
            </div>
            {project.interactiveComponent === "credit-iq" && <VisualCreditIQ />}
            {project.interactiveComponent === "zero-trace" && <VisualZeroTrace />}
            {project.interactiveComponent === "sudoku" && <VisualSudoku />}
            {project.interactiveComponent === "healthcare" && <VisualHealthcare />}
            {project.interactiveComponent === "closet" && <VisualCloset />}
          </div>
        )}

        {/* Problem vs Solution Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-rose-500/20 bg-rose-950/10 p-4">
            <div className="flex items-center gap-2 text-sm font-bold text-rose-400">
              <AlertCircle className="h-4 w-4" />
              <span>The Problem</span>
            </div>
            <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
              {project.problem}
            </p>
          </div>

          <div className="rounded-xl border border-emerald-500/20 bg-emerald-950/10 p-4">
            <div className="flex items-center gap-2 text-sm font-bold text-emerald-400">
              <CheckCircle2 className="h-4 w-4" />
              <span>The Solution & Engineering Approach</span>
            </div>
            <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Verified Metrics Grid */}
        {project.metrics && project.metrics.length > 0 && (
          <div>
            <h3 className="text-sm font-mono uppercase tracking-wider text-slate-400 mb-3">
              Verified Technical Benchmarks
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {project.metrics.map((m, idx) => (
                <div key={idx} className="rounded-xl border border-white/10 bg-black/40 p-3.5">
                  <div className="text-xs text-slate-400">{m.label}</div>
                  <div className="text-xl font-bold font-mono text-white mt-1">{m.value}</div>
                  {m.description && (
                    <div className="text-[11px] text-slate-400 mt-1 leading-snug">
                      {m.description}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Architecture Flow */}
        {project.architecture && project.architecture.length > 0 && (
          <div>
            <h3 className="text-sm font-mono uppercase tracking-wider text-slate-400 mb-3">
              System Architecture Flow
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5">
              {project.architecture.map((step, idx) => (
                <div key={idx} className="rounded-xl border border-white/10 bg-white/[0.02] p-3.5 flex flex-col justify-between">
                  <div>
                    <div className="text-[10px] font-mono text-indigo-400 font-bold">STAGE 0{idx + 1}</div>
                    <div className="text-xs font-bold text-white mt-1">{step.title}</div>
                    <div className="text-[11px] text-slate-400 mt-1 leading-relaxed">{step.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Key Features & Engineering Decisions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <h3 className="text-sm font-mono uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
              <Layers className="h-4 w-4 text-indigo-400" />
              <span>Key Features</span>
            </h3>
            <ul className="space-y-2">
              {project.keyFeatures.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                  <CheckCircle2 className="h-4 w-4 text-indigo-400 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-mono uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
              <Wrench className="h-4 w-4 text-purple-400" />
              <span>Engineering Decisions</span>
            </h3>
            <ul className="space-y-2">
              {project.engineeringDecisions.map((dec, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                  <ArrowRight className="h-4 w-4 text-purple-400 shrink-0 mt-0.5" />
                  <span>{dec}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Technology Stack Tags */}
        <div className="border-t border-white/10 pt-4">
          <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2.5">
            Full Technology & Tooling Stack
          </h3>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((t) => (
              <span
                key={t}
                className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-mono text-slate-200"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
}
