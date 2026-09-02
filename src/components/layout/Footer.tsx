import React from "react";
import { Mail, Code2 } from "lucide-react";
import { LinkedInIcon, LeetCodeIcon, GitHubIcon } from "@/components/ui/Icons";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#05070c] py-12 relative overflow-hidden">
      {/* Subtle top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start justify-between">
          {/* Left Column: Brand & Philosophy */}
          <div className="md:col-span-6 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="h-8 w-8 rounded-lg bg-cyan-600 flex items-center justify-center text-white font-bold font-mono text-sm border border-cyan-400/30 shadow-sm shadow-cyan-600/30">
                MP
              </div>
              <span className="text-base font-bold text-white tracking-tight">
                Mahi Prajapati
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 max-w-md leading-relaxed">
              Full-Stack Developer | AI & NLP Enthusiast | Problem Solver. B.Tech Computer Science @ VIT Bhopal University.
            </p>
            <div className="text-[11px] font-mono text-cyan-400/90 font-medium">
              "She doesn't just learn technologies. She builds things with them."
            </div>
          </div>

          {/* Right Column: Socials & Quick Links */}
          <div className="md:col-span-6 flex flex-col md:items-end space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://github.com/prajapati-mahi"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300 hover:border-cyan-500/40 hover:text-white transition-all"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href="https://linkedin.com/in/mahi-Prajapati-35b05132b/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300 hover:border-cyan-500/40 hover:text-white transition-all"
              >
                <LinkedInIcon className="h-3.5 w-3.5 text-cyan-400" />
                <span>LinkedIn</span>
              </a>
              <a
                href="https://leetcode.com/u/mahi_prajapati02/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300 hover:border-amber-500/40 hover:text-white transition-all"
              >
                <LeetCodeIcon className="h-3.5 w-3.5 text-amber-400" />
                <span>LeetCode</span>
              </a>
              <a
                href="mailto:mahi.prajapati021005@gmail.com"
                className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300 hover:border-cyan-500/40 hover:text-white transition-all"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Email</span>
              </a>
            </div>

            <div className="text-xs text-slate-400 text-left md:text-right">
              Built with Next.js 15, TypeScript, Tailwind CSS & Framer Motion.
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © {new Date().getFullYear()} Mahi Prajapati. All rights reserved.
          </div>
          <div className="flex items-center gap-1 font-mono text-[11px] text-slate-400">
            <span>Verified Source of Truth:</span>
            <a
              href="https://github.com/prajapati-mahi"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 hover:underline"
            >
              github.com/prajapati-mahi
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
