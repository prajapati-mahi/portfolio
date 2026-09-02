"use client";

import React from "react";
import Image from "next/image";
import { ArrowDownRight, Mail, Sparkles, Trophy, MapPin, Award, ExternalLink } from "lucide-react";
import { GitHubIcon, LinkedInIcon, LeetCodeIcon } from "@/components/ui/Icons";

interface HeroSectionProps {
  onOpenResume: () => void;
}

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  return (
    <section className="relative pt-24 sm:pt-32 pb-16 overflow-hidden">
      {/* Ticker / Marquee Bar (Aanchal inspired marquee banner) */}
      <div className="w-full overflow-hidden border-y border-white/[0.08] bg-white/[0.02] py-2.5 my-4">
        <div className="animate-marquee whitespace-nowrap text-[12px] sm:text-[13px] font-mono tracking-widest uppercase text-neutral-400">
          <span className="mx-4">Hey, I'm Mahi</span>
          <span className="mx-4 text-white font-bold">FULL-STACK DEVELOPER</span>
          <span className="mx-4 text-neutral-600">✦</span>
          <span className="mx-4">AI & NLP ENTHUSIAST</span>
          <span className="mx-4 text-neutral-600">✦</span>
          <span className="mx-4 text-white font-bold">PROBLEM SOLVER</span>
          <span className="mx-4 text-neutral-600">✦</span>
          <span className="mx-4">VIT BHOPAL • 9.15 CGPA</span>
          <span className="mx-4 text-neutral-600">✦</span>
          <span className="mx-4">HEALTH-HACK '26 TOP 20</span>
          <span className="mx-4 text-neutral-600">✦</span>
          <span className="mx-4">Hey, I'm Mahi</span>
          <span className="mx-4 text-white font-bold">FULL-STACK DEVELOPER</span>
          <span className="mx-4 text-neutral-600">✦</span>
          <span className="mx-4">AI & NLP ENTHUSIAST</span>
          <span className="mx-4 text-neutral-600">✦</span>
          <span className="mx-4 text-white font-bold">PROBLEM SOLVER</span>
          <span className="mx-4 text-neutral-600">✦</span>
          <span className="mx-4">VIT BHOPAL • 9.15 CGPA</span>
          <span className="mx-4 text-neutral-600">✦</span>
          <span className="mx-4">HEALTH-HACK '26 TOP 20</span>
          <span className="mx-4 text-neutral-600">✦</span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Bold Typography & Storytelling */}
          <div className="lg:col-span-7 space-y-6">
            {/* Personality Emoji Pills */}
            <div className="flex items-center gap-2">
              <span className="text-2xl hover:scale-125 transition-transform cursor-default" title="Chess & Logic">♟️</span>
              <span className="text-2xl hover:scale-125 transition-transform cursor-default" title="Chai & Late Night Code">☕</span>
              <span className="text-2xl hover:scale-125 transition-transform cursor-default" title="Cricket Champion">🏏</span>
              <span className="text-2xl hover:scale-125 transition-transform cursor-default" title="Building Products">⚡</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.12]">
              I build full-stack products, distributed backends & applied AI.
            </h1>

            {/* Clean, Non-Stuffed Bio */}
            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed font-normal max-w-xl">
              I'm <span className="text-white font-semibold">Mahi Prajapati</span>, a Computer Science undergraduate at VIT Bhopal (9.15 CGPA). I focus on taking complex engineering ideas from architecture to polished, reliable software that people love using.
            </p>

            {/* Quick Links & CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="rounded-full bg-white text-black font-semibold text-sm px-6 py-3 hover:bg-neutral-200 transition-all flex items-center gap-2 shadow-md active:scale-95 cursor-pointer"
              >
                <span>View Featured Work</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="rounded-full bg-white/[0.06] hover:bg-white/10 text-white font-medium text-sm px-6 py-3 border border-white/10 transition-all flex items-center gap-2 active:scale-95"
              >
                <span>Let's Talk</span>
                <Mail className="h-4 w-4 text-neutral-400" />
              </a>
            </div>

            {/* Social Links Row */}
            <div className="pt-4 flex items-center gap-4 text-xs font-mono text-neutral-400">
              <span className="text-neutral-500 uppercase">Find Me:</span>
              <a
                href="https://github.com/prajapati-mahi"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors flex items-center gap-1"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
              <span>•</span>
              <a
                href="https://linkedin.com/in/mahi-Prajapati-35b05132b/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors flex items-center gap-1"
              >
                <LinkedInIcon className="h-3.5 w-3.5 text-cyan-400" />
                <span>LinkedIn</span>
              </a>
              <span>•</span>
              <a
                href="https://leetcode.com/u/mahi_prajapati02/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors flex items-center gap-1"
              >
                <LeetCodeIcon className="h-3.5 w-3.5 text-amber-400" />
                <span>LeetCode</span>
              </a>
            </div>
          </div>

          {/* Right Column: Polaroid / Sticker Portrait (Aanchal design aesthetic) */}
          <div className="lg:col-span-5 flex justify-center relative">
            <div className="relative w-full max-w-[340px] sm:max-w-[380px]">
              {/* Main Photo Card (Polaroid style) */}
              <div className="relative rounded-3xl bg-[#151720] border border-white/10 p-4 shadow-2xl transition-transform duration-300 hover:rotate-1">
                {/* Photo Image Frame */}
                <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden bg-gradient-to-b from-[#1e2230] to-[#12141c] flex items-end justify-center">
                  <Image
                    src="/images/portrait-cutout.png"
                    alt="Mahi Prajapati"
                    fill
                    priority
                    className="object-contain object-bottom scale-95 hover:scale-100 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 380px"
                  />
                </div>

                {/* Polaroid Caption */}
                <div className="pt-3.5 pb-1 flex items-center justify-between text-xs text-neutral-400">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] text-neutral-300">
                    <MapPin className="h-3 w-3 text-neutral-400" />
                    <span>VIT Bhopal, India</span>
                  </div>
                  <span className="font-mono text-[11px] text-emerald-400 font-semibold">
                    Open to Work
                  </span>
                </div>
              </div>

              {/* Handwriting Sticker 1: About Me */}
              <div className="absolute -top-5 -left-4 sm:-left-6 rotate-[-10deg] rounded-lg bg-amber-100 text-neutral-900 px-3 py-1.5 shadow-lg border border-amber-200">
                <span className="font-handwriting text-lg font-bold">about me ✌️</span>
              </div>

              {/* Handwriting Sticker 2: Recent Win */}
              <div className="absolute -bottom-4 -left-4 sm:-left-6 rotate-[-6deg] rounded-lg bg-neutral-900 text-white px-3.5 py-1.5 shadow-xl border border-white/15 flex items-center gap-1.5">
                <Trophy className="h-4 w-4 text-amber-400" />
                <span className="font-handwriting text-base font-bold text-amber-300">Health-Hack '26 Top 20</span>
              </div>

              {/* Handwriting Sticker 3: Academics */}
              <div className="absolute -top-3 -right-4 sm:-right-6 rotate-[8deg] rounded-lg bg-emerald-950/90 text-emerald-300 px-3 py-1.5 shadow-lg border border-emerald-500/30">
                <span className="font-handwriting text-base font-bold">9.15 CGPA 🎓</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
