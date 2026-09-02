"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Sparkles, Terminal, Code2, Database, Brain, Layers, ShieldCheck } from "lucide-react";

export function HeroPortrait() {
  return (
    <div className="relative flex items-center justify-center p-2 sm:p-6 w-full">
      {/* Background Ambient Glows */}
      <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-cyan-500/25 via-teal-500/20 to-sky-500/25 blur-3xl opacity-70 -z-10" />

      {/* Main Framed Developer Portrait Card */}
      <div className="relative w-full max-w-[360px] sm:max-w-[400px] rounded-3xl border border-cyan-500/25 bg-gradient-to-b from-white/[0.08] via-[#0c1017]/90 to-[#07090e]/95 p-3 sm:p-4 backdrop-blur-2xl shadow-2xl shadow-cyan-950/40 transition-all duration-300 hover:border-cyan-500/45">
        {/* Technical Top Header in Frame */}
        <div className="flex items-center justify-between px-3 py-2 border-b border-white/10 text-[11px] font-mono text-slate-400">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-emerald-300 font-semibold uppercase tracking-wider">ACTIVE DEV</span>
          </div>
          <span className="text-cyan-300/80 font-mono">MAHI PRAJAPATI</span>
        </div>

        {/* Portrait Image Container */}
        <div className="relative mt-2.5 overflow-hidden rounded-2xl bg-gradient-to-b from-[#0e1626] via-[#0a0e1a] to-[#060810] border border-white/10 aspect-[3/4] flex items-end justify-center">
          {/* Subtle grid backdrop */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#0ea5e915_1px,transparent_1px),linear-gradient(to_bottom,#0ea5e915_1px,transparent_1px)] bg-[size:20px_20px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,#000_70%,transparent_100%)] pointer-events-none" />

          {/* Radial Spotlight behind head */}
          <div className="absolute top-12 left-1/2 -translate-x-1/2 w-48 h-48 bg-gradient-to-tr from-cyan-500/30 to-teal-400/20 blur-2xl rounded-full pointer-events-none" />

          {/* Clean Upright Background-Removed Portrait Image */}
          <div className="relative w-full h-full flex items-end justify-center">
            <Image
              src="/images/portrait-cutout.png"
              alt="Mahi Prajapati — Full-Stack Developer & AI Enthusiast"
              fill
              priority
              className="object-contain object-bottom scale-100 transition-transform duration-500 hover:scale-105"
              sizes="(max-width: 768px) 100vw, 400px"
            />
          </div>

          {/* Bottom Shadow Gradient for seamless grounding */}
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#060810] via-[#060810]/70 to-transparent pointer-events-none" />

          {/* Technical Metadata Bar at base of image */}
          <div className="absolute bottom-3 inset-x-3 rounded-xl border border-white/15 bg-[#080c14]/85 backdrop-blur-md p-2.5 flex items-center justify-between text-white text-xs z-10 shadow-lg">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-cyan-400 animate-ping" />
              <div className="flex flex-col">
                <span className="font-bold text-[11px] text-white">VIT Bhopal University</span>
                <span className="text-[10px] font-mono text-cyan-300">CGPA: 9.15 / 10.0</span>
              </div>
            </div>
            <div className="text-right font-mono text-[10px] text-slate-300">
              <span className="rounded bg-cyan-950/60 px-2 py-0.5 border border-cyan-500/30 text-cyan-300">
                B.Tech CSE
              </span>
            </div>
          </div>
        </div>

        {/* Floating Engineering Badges */}
        <div className="absolute -left-3 top-14 hidden sm:flex items-center gap-1.5 rounded-xl border border-cyan-500/40 bg-[#080d16]/95 px-3 py-1.5 text-xs font-mono font-semibold text-cyan-300 shadow-xl backdrop-blur-md">
          <Brain className="h-3.5 w-3.5 text-cyan-400" />
          <span>AI / ML</span>
        </div>

        <div className="absolute -right-3 top-28 hidden sm:flex items-center gap-1.5 rounded-xl border border-teal-500/40 bg-[#080d16]/95 px-3 py-1.5 text-xs font-mono font-semibold text-teal-300 shadow-xl backdrop-blur-md">
          <Layers className="h-3.5 w-3.5 text-teal-400" />
          <span>FULL-STACK</span>
        </div>

        <div className="absolute -left-3 bottom-24 hidden sm:flex items-center gap-1.5 rounded-xl border border-sky-500/40 bg-[#080d16]/95 px-3 py-1.5 text-xs font-mono font-semibold text-sky-300 shadow-xl backdrop-blur-md">
          <Database className="h-3.5 w-3.5 text-sky-400" />
          <span>BACKEND</span>
        </div>

        <div className="absolute -right-3 bottom-14 hidden sm:flex items-center gap-1.5 rounded-xl border border-emerald-500/40 bg-[#080d16]/95 px-3 py-1.5 text-xs font-mono font-semibold text-emerald-300 shadow-xl backdrop-blur-md">
          <Code2 className="h-3.5 w-3.5 text-emerald-400" />
          <span>PROBLEM SOLVER</span>
        </div>
      </div>
    </div>
  );
}
