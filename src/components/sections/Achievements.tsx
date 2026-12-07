"use client";

import React from "react";
import { motion } from "framer-motion";
import { achievementsData } from "@/data/achievements";

export function Achievements() {
  return (
    <section
      id="achievements"
      className="scroll-mt-24 border-t border-[var(--border-hairline)] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-12 sm:pb-16">
          <div className="space-y-3">
            <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">
              04 / Milestones
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl leading-[1.02] tracking-[-0.02em] text-[var(--text-primary)]">
              Hackathons &amp; <span className="italic">Recognition</span>
            </h2>
          </div>

          <p className="font-mono-tech text-xs text-[var(--text-muted)]">
            {achievementsData.length} verified milestones
          </p>
        </div>

        {/* Chronological Editorial Timeline */}
        <ol className="relative border-l border-[var(--border-hairline)] ml-2 sm:ml-4 space-y-10">
          {achievementsData.map((item, idx) => (
            <motion.li
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative pl-7 sm:pl-10"
            >
              {/* Hairline Node Indicator */}
              <span
                aria-hidden="true"
                className="absolute -left-[5px] top-7 h-2.5 w-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)]"
              />

              <div className="rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 sm:p-8 backdrop-blur-xl transition-colors hover:border-[var(--border-strong)]">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  {/* Left Index & Period */}
                  <div className="lg:col-span-4 space-y-1.5">
                    <div className="flex items-center gap-3">
                      <span className="font-editorial italic text-2xl text-[var(--text-muted)]">
                        {item.index}
                      </span>
                      <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                        {item.period}
                      </span>
                    </div>
                    <p className="text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
                      {item.organisation}
                    </p>
                  </div>

                  {/* Right Details */}
                  <div className="lg:col-span-8 space-y-3">
                    <h3 className="font-editorial italic text-2xl sm:text-3xl text-[var(--text-primary)] tracking-[-0.01em]">
                      {item.title}
                    </h3>
                    <p className="text-sm font-medium text-[var(--text-primary)]">
                      {item.outcome}
                    </p>
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.detail}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-0.5 font-mono-tech text-[11px] text-[var(--text-secondary)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
