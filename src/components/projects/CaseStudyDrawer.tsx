"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, X } from "lucide-react";
import type { ProjectItem } from "@/types";
import { GitHubIcon } from "@/components/ui/Icons";
import { ProjectPreviewArtwork } from "@/components/projects/ProjectPreviewArtwork";

interface CaseStudyDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function CaseStudyDrawer({ project, onClose }: CaseStudyDrawerProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [project, onClose]);

  const handleCopyLink = async () => {
    if (!project) return;
    try {
      await navigator.clipboard.writeText(project.githubUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          className="fixed inset-0 z-50 flex items-center justify-start p-3 sm:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          {/* Left-Anchored Frosted Glass Case Study Drawer (Vadim reference layout) */}
          <motion.div
            initial={{ opacity: 0, x: -24, scale: 0.99 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -20, scale: 0.99 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-[22px] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] backdrop-blur-2xl shadow-2xl"
          >
            {/* Top Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] px-5 py-4 sm:px-8">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--cta-ghost-bg)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--cta-ghost-hover)] transition-colors cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Close</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--cta-ghost-bg)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--cta-ghost-hover)] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-[var(--accent-emerald)]" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{copied ? "Copied URL" : "Copy link"}</span>
                </button>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--cta-primary-bg)] px-4 py-1.5 text-xs font-semibold text-[var(--cta-primary-fg)] transition-opacity hover:opacity-90"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>View Repository</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-8 sm:py-8 space-y-7">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                    {project.index}
                  </span>
                  <span className="text-xs text-[var(--text-muted)]">·</span>
                  <span className="text-xs font-medium text-[var(--text-muted)]">
                    {project.category}
                  </span>
                  {project.sourceNote && (
                    <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-0.5 font-mono-tech text-[11px] text-[var(--text-secondary)]">
                      {project.sourceNote}
                    </span>
                  )}
                </div>

                <h3
                  id="case-study-title"
                  className="font-editorial italic text-4xl sm:text-5xl tracking-[-0.02em] text-[var(--text-primary)]"
                >
                  {project.title}
                </h3>

                <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                  {project.summary}
                </p>
              </div>

              <ProjectPreviewArtwork title={project.title} visual={project.visual} />

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-2">
                <div className="md:col-span-5 space-y-2">
                  <h4 className="font-mono-tech text-xs uppercase tracking-wider text-[var(--text-muted)]">
                    Problem
                  </h4>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.problem}
                  </p>
                </div>

                <div className="md:col-span-7 space-y-2.5">
                  <h4 className="font-mono-tech text-xs uppercase tracking-wider text-[var(--text-muted)]">
                    What I Built
                  </h4>
                  <ul className="space-y-2">
                    {project.whatIBuilt.map((point, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--text-muted)]"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-[var(--border-hairline)]">
                <h4 className="font-mono-tech text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  Stack & Links
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-1 font-mono-tech text-xs text-[var(--text-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom CTA Footer Strip (matching Vadim modal footer) */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] bg-[var(--bg-footer-strip)] px-5 py-4 sm:px-8">
              <div>
                <p className="text-[11px] text-[var(--text-muted)]">
                  Interested in how this was built?
                </p>
                <p className="font-editorial italic text-xl sm:text-2xl text-[var(--text-primary)]">
                  Let&apos;s build the next system together.
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <a
                  href="#contact"
                  onClick={onClose}
                  className="rounded-full bg-[var(--cta-primary-bg)] px-4 py-2 text-xs font-semibold text-[var(--cta-primary-fg)] hover:opacity-90 transition-opacity"
                >
                  Get in touch
                </a>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-[var(--border-hairline)] bg-[var(--cta-ghost-bg)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--cta-ghost-hover)] transition-colors"
                >
                  GitHub Repo
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
