import React from "react";
import { achievements } from "@/data/certifications";
import { Trophy, Medal, Users, ArrowUpRight, Flame } from "lucide-react";

export function BeyondCode() {
  const iconMap: Record<string, React.ReactNode> = {
    Hackathon: <Trophy className="h-5 w-5 text-indigo-400" />,
    Sports: <Medal className="h-5 w-5 text-amber-400" />
  };

  return (
    <section id="achievements" className="py-20 border-t border-white/[0.06] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Flame className="h-4 w-4 text-amber-400" />
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-amber-400">
              Teamwork, Leadership & Competitions
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Beyond Code
          </h2>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl">
            Engineering isn't just about syntax — it's about collaborative problem solving, resilience under pressure, and competitive drive.
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {achievements.map((ach, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-white/[0.08] bg-[#0c0e18]/80 backdrop-blur-md p-6 flex flex-col justify-between hover:border-white/20 transition-all"
            >
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                    {iconMap[ach.category]}
                  </div>
                  <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-xs font-mono font-bold text-amber-300">
                    {ach.highlight}
                  </span>
                </div>

                <div className="mt-4">
                  <div className="text-xs font-mono text-indigo-400 font-semibold">{ach.year} • {ach.organization}</div>
                  <h3 className="text-lg font-bold text-white mt-1">{ach.title}</h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {ach.detail}
                  </p>
                </div>
              </div>

              {ach.metrics && (
                <div className="mt-5 pt-3 border-t border-white/5">
                  <div className="text-[10px] uppercase font-mono tracking-wider text-slate-400">Verified Impact</div>
                  <div className="text-xs font-bold font-mono text-white mt-0.5">{ach.metrics}</div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
