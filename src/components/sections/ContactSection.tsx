"use client";

import React, { useState } from "react";
import { Mail, Copy, Check, Phone, Sparkles } from "lucide-react";
import { LinkedInIcon, GitHubIcon } from "@/components/ui/Icons";
import { Button } from "@/components/ui/Button";
import { Toast } from "@/components/ui/Toast";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const email = "mahi.prajapati021005@gmail.com";
  const phone = "+91 9265950729";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setToastMessage("Email address copied to clipboard!");
    setShowToast(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="py-24 border-t border-white/[0.06] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-cyan-500/25 bg-gradient-to-b from-[#0c1420] via-[#090e18] to-[#05070d] p-8 sm:p-14 shadow-2xl relative overflow-hidden text-center">
          {/* Ambient Glows */}
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-cyan-500/15 blur-3xl rounded-full pointer-events-none" />

          <div className="max-w-2xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-mono font-semibold text-cyan-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Let's Build Together</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Have an interesting problem to solve?
            </h2>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              I'm always interested in building, learning, and working on challenging problems across backend engineering, distributed systems, and applied AI/ML.
            </p>

            {/* Email Copy Card */}
            <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
              <div className="w-full sm:w-auto flex-1 rounded-xl border border-white/10 bg-black/50 px-4 py-2.5 text-xs sm:text-sm font-mono text-slate-200 flex items-center justify-between gap-2 shadow-inner">
                <span className="truncate">{email}</span>
                <button
                  onClick={handleCopyEmail}
                  className="rounded-lg p-1 text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                  title="Copy email address"
                  aria-label="Copy email address"
                >
                  {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>

              <a
                href={`mailto:${email}`}
                className="w-full sm:w-auto rounded-xl bg-cyan-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-cyan-500 transition-all flex items-center justify-center gap-2 shadow-lg shadow-cyan-600/30"
              >
                <Mail className="h-4 w-4" />
                <span>Email Me</span>
              </a>
            </div>

            {/* Secondary Direct Profiles */}
            <div className="pt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href="https://linkedin.com/in/mahi-Prajapati-35b05132b/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 hover:bg-white/10 hover:border-cyan-500/40 hover:text-white transition-all flex items-center gap-2"
              >
                <LinkedInIcon className="h-4 w-4 text-cyan-400" />
                <span>LinkedIn</span>
              </a>

              <a
                href="https://github.com/prajapati-mahi"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 hover:bg-white/10 hover:border-cyan-500/40 hover:text-white transition-all flex items-center gap-2"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>

              <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-mono text-slate-300 flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-emerald-400" />
                <span>{phone}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showToast && (
        <Toast
          message={toastMessage}
          type="success"
          onClose={() => setShowToast(false)}
        />
      )}
    </section>
  );
}
