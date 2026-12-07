"use client";

import React from "react";
import { motion } from "framer-motion";
import { skillGroupsData } from "@/data/skills";

export function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-24 border-t border-[var(--border-hairline)] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-12 sm:pb-16">
          <div className="space-y-3">
            <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">
              03 / Technical Stack
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl leading-[1.02] tracking-[-0.02em] text-[var(--text-primary)]">
              Tools &amp; <span className="italic">Capabilities</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm text-[var(--text-muted)]">
            Grouped by engineering layer—from low-level C++ problem solving to full-stack concurrency and explainable ML.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {skillGroupsData.map((group, idx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 sm:p-8 backdrop-blur-xl transition-colors hover:border-[var(--border-strong)] flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                    {group.title}
                  </h3>
                  <span className="font-editorial italic text-2xl text-[var(--text-muted)]">
                    {group.index}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {group.summary}
                </p>
              </div>

              <ul className="flex flex-wrap gap-2" aria-label={group.title}>
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-1 font-mono-tech text-xs text-[var(--text-primary)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
