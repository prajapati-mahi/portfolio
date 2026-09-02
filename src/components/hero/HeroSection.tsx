"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { HeroPortrait } from "./HeroPortrait";
import { ArrowRight, Mail, Search, Sparkles, MapPin, Clock, Zap, Terminal } from "lucide-react";
import { LinkedInIcon, LeetCodeIcon, GitHubIcon } from "@/components/ui/Icons";

interface HeroSectionProps {
  onOpenResume: () => void;
  onOpenCommandMenu: () => void;
}

export function HeroSection({ onOpenResume, onOpenCommandMenu }: HeroSectionProps) {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] pt-28 pb-16 sm:pt-36 sm:pb-24 flex items-center justify-center overflow-hidden"
    >
      {/* Background Engineering Grid & Glows */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0ea5e910_1px,transparent_1px),linear-gradient(to_bottom,#0ea5e910_1px,transparent_1px)] bg-[size:36px_36px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_35%,#000_70%,transparent_100%)] pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[350px] bg-cyan-500/12 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Headline, Positioning, CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Top Live Status Bar */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-mono font-medium text-cyan-200 backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500" />
                </span>
                <span>Full-Stack Developer • AI/ML</span>
              </div>

              {/* Live Location & Local Time Pill */}
              <div className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] font-mono text-slate-400 backdrop-blur-md">
                <MapPin className="h-3 w-3 text-cyan-400" />
                <span>Bhopal, India</span>
                {time && (
                  <>
                    <span className="text-slate-600">•</span>
                    <Clock className="h-3 w-3 text-slate-400" />
                    <span>{time} IST</span>
                  </>
                )}
              </div>

              {/* Command Palette Trigger Pill */}
              <button
                onClick={onOpenCommandMenu}
                className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-mono text-slate-300 hover:border-cyan-500/40 hover:text-white transition-all cursor-pointer"
              >
                <Search className="h-3 w-3 text-cyan-400" />
                <span>Search</span>
                <kbd className="bg-white/10 px-1.5 py-0.5 rounded text-[9px] text-cyan-300">⌘K</kbd>
              </button>
            </div>

            {/* Name & Main Headline */}
            <div>
              <p className="text-xs sm:text-sm font-mono tracking-widest text-slate-400 uppercase font-semibold">
                MAHI PRAJAPATI
              </p>
              <h1 className="mt-2 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
                Building intelligent products with{" "}
                <span className="bg-gradient-to-r from-cyan-300 via-teal-200 to-sky-400 bg-clip-text text-transparent">
                  code, data & AI.
                </span>
              </h1>
            </div>

            {/* Supporting Bio Paragraph */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed font-normal">
              Computer Science undergraduate focused on full-stack engineering, backend systems, AI/ML, and building products that solve real problems.
            </p>

            {/* Engineering Highlights Quick Row */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              <div className="rounded-xl border border-white/[0.07] bg-[#0c1017]/80 p-3 hover:border-cyan-500/30 transition-colors">
                <div className="text-[11px] font-mono text-cyan-400 font-medium">01 • SYSTEMS</div>
                <div className="text-xs font-semibold text-white mt-0.5">Postgres • BullMQ • Redis</div>
              </div>
              <div className="rounded-xl border border-white/[0.07] bg-[#0c1017]/80 p-3 hover:border-teal-500/30 transition-colors">
                <div className="text-[11px] font-mono text-teal-400 font-medium">02 • AI & NLP</div>
                <div className="text-xs font-semibold text-white mt-0.5">XGBoost • TreeSHAP • NLP</div>
              </div>
              <div className="rounded-xl border border-white/[0.07] bg-[#0c1017]/80 p-3 col-span-2 sm:col-span-1 hover:border-emerald-500/30 transition-colors">
                <div className="text-[11px] font-mono text-emerald-400 font-medium">03 • ACADEMICS</div>
                <div className="text-xs font-semibold text-white mt-0.5">9.15 CGPA @ VIT Bhopal</div>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Button
                variant="gradient"
                size="lg"
                onClick={() => {
                  const el = document.getElementById("projects");
                  el?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <span>View My Work</span>
                <ArrowRight className="h-4 w-4" />
              </Button>

              <Button
                variant="secondary"
                size="lg"
                onClick={() => {
                  const el = document.getElementById("contact");
                  el?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <span>Let's Connect</span>
                <Mail className="h-4 w-4 text-cyan-400" />
              </Button>
            </div>

            {/* Secondary Social Links & Source Truth Badge */}
            <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-white/[0.08]">
              <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                Direct Profiles:
              </span>
              <div className="flex items-center gap-2">
                <a
                  href="https://github.com/prajapati-mahi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-300 hover:text-white hover:border-cyan-500/40 hover:bg-cyan-950/30 transition-colors"
                  title="GitHub Profile"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
                <a
                  href="https://linkedin.com/in/mahi-Prajapati-35b05132b/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-300 hover:text-white hover:border-cyan-500/40 hover:bg-cyan-950/30 transition-colors"
                  title="LinkedIn Profile"
                >
                  <LinkedInIcon className="h-4 w-4 text-cyan-400" />
                </a>
                <a
                  href="https://leetcode.com/u/mahi_prajapati02/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-300 hover:text-white hover:border-amber-500/40 hover:bg-amber-950/30 transition-colors"
                  title="LeetCode Profile"
                >
                  <LeetCodeIcon className="h-4 w-4 text-amber-400" />
                </a>
                <a
                  href="mailto:mahi.prajapati021005@gmail.com"
                  className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-300 hover:text-white hover:border-cyan-500/40 hover:bg-cyan-950/30 transition-colors"
                  title="Email"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Portrait */}
          <div className="lg:col-span-5 flex justify-center">
            <HeroPortrait />
          </div>
        </div>
      </div>
    </section>
  );
}
