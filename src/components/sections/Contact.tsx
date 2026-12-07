"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, FileText, Mail } from "lucide-react";
import { siteConfig } from "@/data/site";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/Icons";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const isEmailPlaceholder = siteConfig.contact.email === "YOUR_EMAIL";
  const isLinkedInPlaceholder = siteConfig.contact.linkedin === "YOUR_LINKEDIN";

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-[var(--border-hairline)] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[24px] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-7 sm:p-12 lg:p-14 backdrop-blur-xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            {/* Editorial Display CTA */}
            <div className="lg:col-span-7 space-y-5">
              <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">
                {siteConfig.contact.eyebrow}
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl leading-[1.02] tracking-[-0.02em] text-[var(--text-primary)]">
                {siteConfig.contact.headlineStart}
                <span className="italic">{siteConfig.contact.headlineItalic}</span>
              </h2>
              <p className="max-w-xl text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                {siteConfig.contact.subtext}
              </p>
            </div>

            {/* Direct Channels */}
            <div className="lg:col-span-5 space-y-4">
              {/* Email Box */}
              <div className="flex items-center justify-between gap-3 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-5 py-3">
                {isEmailPlaceholder ? (
                  <span className="flex items-center gap-2 font-mono-tech text-xs sm:text-sm text-[var(--text-primary)] truncate">
                    <Mail className="h-4 w-4 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
                    <span>{siteConfig.contact.email}</span>
                  </span>
                ) : (
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="flex items-center gap-2 font-mono-tech text-xs sm:text-sm text-[var(--text-primary)] hover:underline truncate"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
                    <span className="truncate">{siteConfig.contact.email}</span>
                  </a>
                )}

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email value"
                  className="inline-flex items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--cta-ghost-bg)] px-3 py-1 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--cta-ghost-hover)] transition-colors cursor-pointer shrink-0"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-[var(--accent-emerald)]" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>

              {/* Action Pills: GitHub, LinkedIn, Resume */}
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={siteConfig.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--cta-primary-bg)] px-5 py-2.5 text-xs font-semibold text-[var(--cta-primary-fg)] hover:opacity-90 transition-opacity"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                {isLinkedInPlaceholder ? (
                  <span
                    title="Placeholder: update YOUR_LINKEDIN in src/data/site.ts"
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--cta-ghost-bg)] px-5 py-2.5 text-xs font-medium text-[var(--text-secondary)]"
                  >
                    <LinkedInIcon className="h-3.5 w-3.5" />
                    <span>{siteConfig.contact.linkedin}</span>
                  </span>
                ) : (
                  <a
                    href={siteConfig.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--cta-ghost-bg)] px-5 py-2.5 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--cta-ghost-hover)] transition-colors"
                  >
                    <LinkedInIcon className="h-3.5 w-3.5" />
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}

                <a
                  href={siteConfig.contact.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--cta-ghost-bg)] px-5 py-2.5 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--cta-ghost-hover)] transition-colors"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Resume</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
