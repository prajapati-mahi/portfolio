"use client";

import React, { useState } from "react";
import { Mail, Copy, Check, Phone, ArrowUpRight, Sparkles } from "lucide-react";
import { LinkedInIcon, GitHubIcon, LeetCodeIcon } from "@/components/ui/Icons";
import { Toast } from "@/components/ui/Toast";

export function ContactMinimal() {
  const [copied, setCopied] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const email = "mahi.prajapati021005@gmail.com";
  const phone = "+91 9265950729";

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setShowToast(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <footer id="contact" className="py-24 border-t border-white/[0.08] bg-[#0b0c10] relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          {/* Main Large Editorial Prompt (Aanchal inspired) */}
          <div className="space-y-4 max-w-3xl">
            <span className="font-handwriting text-2xl text-amber-300 font-bold">let's connect ✦</span>
            <h2 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-[1.1]">
              Let’s build, design & solve incredible things together.
            </h2>
            <p className="text-base sm:text-lg text-neutral-400">
              Whether you have an interesting engineering challenge, a software role, or just want to chat about AI & distributed systems — my inbox is always open.
            </p>
          </div>

          {/* Email Action Bar */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 max-w-xl">
            <div className="flex-1 rounded-2xl border border-white/10 bg-[#141620] px-5 py-3.5 flex items-center justify-between text-sm sm:text-base font-mono text-white">
              <span className="truncate">{email}</span>
              <button
                onClick={handleCopy}
                className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-white/10 transition-colors ml-2 cursor-pointer"
                title="Copy email address"
              >
                {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
              </button>
            </div>

            <a
              href={`mailto:${email}`}
              className="rounded-2xl bg-white text-black font-bold px-7 py-3.5 text-sm hover:bg-neutral-200 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95"
            >
              <Mail className="h-4 w-4" />
              <span>Send Email</span>
            </a>
          </div>

          {/* Social Links & Details Grid */}
          <div className="pt-8 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <div className="text-xs font-mono text-neutral-500 uppercase tracking-wider mb-2">
                Social
              </div>
              <div className="space-y-1.5">
                <a
                  href="https://linkedin.com/in/mahi-Prajapati-35b05132b/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-neutral-300 hover:text-white flex items-center gap-1.5 transition-colors"
                >
                  <LinkedInIcon className="h-4 w-4 text-cyan-400" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3 w-3 text-neutral-500" />
                </a>
                <a
                  href="https://github.com/prajapati-mahi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-neutral-300 hover:text-white flex items-center gap-1.5 transition-colors"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3 w-3 text-neutral-500" />
                </a>
                <a
                  href="https://leetcode.com/u/mahi_prajapati02/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-neutral-300 hover:text-white flex items-center gap-1.5 transition-colors"
                >
                  <LeetCodeIcon className="h-4 w-4 text-amber-400" />
                  <span>LeetCode</span>
                  <ArrowUpRight className="h-3 w-3 text-neutral-500" />
                </a>
              </div>
            </div>

            <div>
              <div className="text-xs font-mono text-neutral-500 uppercase tracking-wider mb-2">
                Phone & Location
              </div>
              <div className="space-y-1 text-sm text-neutral-300">
                <div className="font-mono">{phone}</div>
                <div>VIT Bhopal, India</div>
              </div>
            </div>

            <div>
              <div className="text-xs font-mono text-neutral-500 uppercase tracking-wider mb-2">
                Academics
              </div>
              <div className="space-y-1 text-sm text-neutral-300">
                <div>B.Tech CSE (Core)</div>
                <div className="text-emerald-400 font-mono font-semibold">9.15 / 10.0 CGPA</div>
              </div>
            </div>

            <div>
              <div className="text-xs font-mono text-neutral-500 uppercase tracking-wider mb-2">
                Philosophy
              </div>
              <p className="text-xs text-neutral-400 leading-relaxed italic">
                “She doesn't just learn technologies. She builds things with them.”
              </p>
            </div>
          </div>

          {/* Bottom Copyright */}
          <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500 font-mono">
            <div>© {new Date().getFullYear()} Mahi Prajapati. All rights reserved.</div>
            <div>Built with Next.js 15, TypeScript & Tailwind CSS.</div>
          </div>
        </div>
      </div>

      {showToast && (
        <Toast
          message="Email address copied to clipboard!"
          type="success"
          onClose={() => setShowToast(false)}
        />
      )}
    </footer>
  );
}
