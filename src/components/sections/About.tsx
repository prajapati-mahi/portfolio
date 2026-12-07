"use client";

import React from "react";
import { motion } from "framer-motion";
import { siteConfig } from "@/data/site";

export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-24 border-t border-[var(--border-hairline)] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
        >
          {/* Left: Editorial Lead */}
          <div className="lg:col-span-5 space-y-4">
            <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">
              {siteConfig.about.eyebrow}
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl leading-[1.04] tracking-[-0.02em] text-[var(--text-primary)]">
              {siteConfig.about.leadStart}
              <span className="italic">{siteConfig.about.leadItalic}</span>
            </h2>
          </div>

          {/* Right: Concise Narrative + Key Metadata */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4 text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]">
              {siteConfig.about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {siteConfig.about.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4 backdrop-blur-md"
                >
                  <dt className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
