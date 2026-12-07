"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { PortraitMosaic } from "@/components/hero/PortraitMosaic";

export function Hero() {
  return (
    <section
      id="top"
      className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 pt-14 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left: Editorial Intro */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 space-y-7"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3.5 py-1.5 text-xs font-mono-tech text-[var(--text-muted)]">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[var(--accent-emerald)]"
              aria-hidden="true"
            />
            <span>{siteConfig.availability}</span>
          </div>

          <div className="space-y-3">
            <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">
              {siteConfig.hero.eyebrow}
            </p>
            <h1 className="font-editorial text-5xl sm:text-6xl lg:text-[5.25rem] leading-[0.98] tracking-[-0.025em] text-[var(--text-primary)]">
              {siteConfig.hero.headlineStart}
              <span className="italic">{siteConfig.hero.headlineItalic}</span>
            </h1>
          </div>

          <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]">
            {siteConfig.hero.summary}
          </p>

          {/* High-Contrast Monochrome Pill CTAs */}
          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--cta-primary-bg)] px-6 py-3 text-sm font-semibold text-[var(--cta-primary-fg)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>{siteConfig.hero.primaryCta}</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--cta-ghost-bg)] px-6 py-3 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--cta-ghost-hover)] transition-colors"
            >
              <span>{siteConfig.hero.secondaryCta}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        {/* Right: Portrait Collage Frame */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <PortraitMosaic />
        </motion.div>
      </div>
    </section>
  );
}
