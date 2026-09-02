"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Sparkles, Terminal, Code2, Database, Brain, Layers } from "lucide-react";

export function HeroPortrait() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width - 0.5) * 16;
    const y = ((e.clientY - top) / height - 0.5) * 16;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  return (
    <div
      className="relative flex items-center justify-center p-4 sm:p-8"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Background Ambient Glows */}
      <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-indigo-600/30 via-purple-600/20 to-sky-500/30 blur-3xl opacity-60 -z-10" />

      {/* Main Framed Developer Portrait Card */}
      <div
        className="relative w-full max-w-[380px] sm:max-w-[420px] rounded-3xl border border-white/15 bg-gradient-to-b from-white/[0.08] to-transparent p-3 sm:p-4 backdrop-blur-xl shadow-2xl shadow-indigo-950/40 transition-transform duration-200 ease-out"
        style={{
          transform: `perspective(1000px) rotateY(${mousePos.x}deg) rotateX(${-mousePos.y}deg)`
        }}
      >
        {/* Technical Top Header in Frame */}
        <div className="flex items-center justify-between px-3 py-2 border-b border-white/10 text-[10px] font-mono text-slate-400">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-emerald-300 font-semibold uppercase">ACTIVE DEV</span>
          </div>
          <span className="text-slate-400">ID: MAHI_PRAJAPATI</span>
        </div>

        {/* Portrait Image Container */}
        <div className="relative mt-2 overflow-hidden rounded-2xl bg-gradient-to-b from-[#0e1322] via-[#090b14] to-[#06070a] border border-white/10 aspect-[3/4] flex items-end justify-center">
          {/* Subtle grid in photo background */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293d25_1px,transparent_1px),linear-gradient(to_bottom,#1f293d25_1px,transparent_1px)] bg-[size:16px_16px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] pointer-events-none" />

          {/* Actual User Photo */}
          <div className="relative w-full h-full flex items-end justify-center">
            <Image
              src="/images/portrait.jpg"
              alt="Mahi Prajapati — Full-Stack Developer & AI Enthusiast"
              fill
              priority
              className="object-cover object-top scale-105 transition-transform duration-500 hover:scale-110"
              sizes="(max-width: 768px) 100vw, 420px"
            />
          </div>

          {/* Bottom Gradient Overlay for seamless integration */}
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#06070a] via-[#06070a]/60 to-transparent pointer-events-none" />

          {/* Technical Metadata Bar at base of image */}
          <div className="absolute bottom-3 inset-x-3 rounded-xl border border-white/15 bg-black/75 backdrop-blur-md p-2.5 flex items-center justify-between text-white text-xs">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-indigo-400 animate-ping" />
              <div className="flex flex-col">
                <span className="font-bold text-[11px] text-white">VIT Bhopal University</span>
                <span className="text-[10px] font-mono text-indigo-300">CGPA: 9.15 / 10.0</span>
              </div>
            </div>
            <div className="text-right font-mono text-[10px] text-slate-400">
              <span>B.Tech CSE</span>
            </div>
          </div>
        </div>

        {/* Floating Engineering Badges */}
        <div className="absolute -left-4 top-16 hidden sm:flex items-center gap-1.5 rounded-xl border border-indigo-500/40 bg-[#0d0f1a]/95 px-3 py-1.5 text-xs font-mono font-semibold text-indigo-300 shadow-xl backdrop-blur-md animate-bounce duration-1000">
          <Brain className="h-3.5 w-3.5 text-indigo-400" />
          <span>AI / ML</span>
        </div>

        <div className="absolute -right-4 top-32 hidden sm:flex items-center gap-1.5 rounded-xl border border-sky-500/40 bg-[#0d0f1a]/95 px-3 py-1.5 text-xs font-mono font-semibold text-sky-300 shadow-xl backdrop-blur-md">
          <Layers className="h-3.5 w-3.5 text-sky-400" />
          <span>FULL-STACK</span>
        </div>

        <div className="absolute -left-3 bottom-24 hidden sm:flex items-center gap-1.5 rounded-xl border border-purple-500/40 bg-[#0d0f1a]/95 px-3 py-1.5 text-xs font-mono font-semibold text-purple-300 shadow-xl backdrop-blur-md">
          <Database className="h-3.5 w-3.5 text-purple-400" />
          <span>BACKEND</span>
        </div>

        <div className="absolute -right-3 bottom-12 hidden sm:flex items-center gap-1.5 rounded-xl border border-emerald-500/40 bg-[#0d0f1a]/95 px-3 py-1.5 text-xs font-mono font-semibold text-emerald-300 shadow-xl backdrop-blur-md">
          <Code2 className="h-3.5 w-3.5 text-emerald-400" />
          <span>PROBLEM SOLVER</span>
        </div>
      </div>
    </div>
  );
}
