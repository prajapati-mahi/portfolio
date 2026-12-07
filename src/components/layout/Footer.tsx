import React from "react";
import { ArrowUp } from "lucide-react";
import { siteConfig } from "@/data/site";
import { MonogramMark } from "@/components/ui/Icons";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-hairline)] py-8">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-xs text-[var(--text-muted)]">
          <MonogramMark className="h-5 w-5 text-[var(--text-primary)]" />
          <span>
            © {new Date().getFullYear()} {siteConfig.name} · {siteConfig.educationLine}
          </span>
        </div>

        <a
          href="#top"
          className="inline-flex items-center gap-1.5 rounded-full bg-[var(--cta-primary-bg)] px-4 py-1.5 text-xs font-semibold text-[var(--cta-primary-fg)] hover:opacity-90 transition-opacity"
        >
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to top</span>
        </a>
      </div>
    </footer>
  );
}
