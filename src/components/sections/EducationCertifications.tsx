import React from "react";
import { certifications, education } from "@/data/certifications";
import { GraduationCap, Award, BookOpen, CheckCircle2 } from "lucide-react";

export function EducationCertifications() {
  return (
    <section className="py-20 border-t border-white/[0.06] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Education (Compact & Crisp) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-indigo-400" />
              <span className="text-xs font-mono font-semibold uppercase tracking-widest text-indigo-400">
                Academic Background
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Education
            </h2>

            <div className="rounded-2xl border border-white/[0.08] bg-[#0c0e18]/80 backdrop-blur-md p-6 space-y-4">
              <div>
                <span className="rounded-md border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 text-xs font-mono font-bold text-indigo-300">
                  {education.duration}
                </span>
                <h3 className="text-xl font-bold text-white mt-2">{education.institution}</h3>
                <p className="text-sm font-medium text-slate-300 mt-0.5">
                  {education.degree} in {education.major}
                </p>
              </div>

              <div className="p-3 rounded-xl border border-emerald-500/30 bg-emerald-950/20 flex items-center justify-between">
                <span className="text-xs text-slate-300 font-medium">Cumulative Grade Point Average</span>
                <span className="text-base font-bold font-mono text-emerald-400">{education.cgpa}</span>
              </div>

              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                  Key Core Coursework:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {education.coursework.map((course) => (
                    <span
                      key={course}
                      className="rounded-md border border-white/5 bg-white/[0.03] px-2 py-1 text-[11px] font-mono text-slate-300"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Certifications */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4 text-purple-400" />
              <span className="text-xs font-mono font-semibold uppercase tracking-widest text-purple-400">
                Industry Programs & Certifications
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Certifications
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {certifications.map((cert, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-white/[0.08] bg-[#0c0e18]/80 backdrop-blur-md p-5 flex flex-col justify-between hover:border-white/20 transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-purple-400 font-semibold">{cert.issuer}</span>
                      <span className="text-slate-400">{cert.year}</span>
                    </div>
                    <h3 className="text-base font-bold text-white mt-1.5">{cert.title}</h3>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/5">
                    <div className="text-[10px] uppercase font-mono tracking-wider text-slate-400 mb-1.5">
                      Competencies Covered:
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {cert.skillsCovered.map((s) => (
                        <span key={s} className="rounded bg-white/5 px-1.5 py-0.5 text-[10px] font-mono text-slate-300">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
