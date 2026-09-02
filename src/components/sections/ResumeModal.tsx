"use client";

import React from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Download, GraduationCap, Award, Briefcase } from "lucide-react";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="2xl" title="Mahi Prajapati — Engineering Resume">
      <div className="space-y-6">
        {/* Top Summary Banner */}
        <div className="rounded-xl border border-indigo-500/30 bg-indigo-950/30 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="text-base font-bold text-white">Full-Stack Developer | AI & NLP Enthusiast</div>
            <div className="text-xs font-mono text-indigo-300 mt-0.5">B.Tech CSE @ VIT Bhopal University (CGPA: 9.15/10)</div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="/resume.pdf"
              download="Mahi_Prajapati_Resume.pdf"
              className="rounded-lg border border-indigo-500/40 bg-indigo-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-indigo-500 transition-all flex items-center gap-1.5 shadow-md shadow-indigo-600/30"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>

        {/* Quick Resume Snapshot Cards */}
        <div className="space-y-4 text-xs sm:text-sm">
          {/* Education */}
          <div className="rounded-xl border border-white/10 bg-black/40 p-4">
            <div className="flex items-center gap-2 text-indigo-400 font-bold mb-2">
              <GraduationCap className="h-4 w-4" />
              <span className="font-mono uppercase tracking-wider text-xs">Education</span>
            </div>
            <div className="flex justify-between font-semibold text-white">
              <span>VIT Bhopal University</span>
              <span className="font-mono text-indigo-300">2023 – Present</span>
            </div>
            <div className="text-slate-300 mt-0.5">Bachelor of Technology in Computer Science & Engineering (Core)</div>
            <div className="mt-1 font-mono text-xs text-emerald-400 font-bold">CGPA: 9.15 / 10.0</div>
          </div>

          {/* Core Projects Overview */}
          <div className="rounded-xl border border-white/10 bg-black/40 p-4 space-y-2">
            <div className="flex items-center gap-2 text-purple-400 font-bold mb-2">
              <Briefcase className="h-4 w-4" />
              <span className="font-mono uppercase tracking-wider text-xs">Highlighted Technical Projects</span>
            </div>
            <div>
              <div className="font-bold text-white">1. Healthcare Appointment & Follow-up Manager</div>
              <div className="text-slate-300 text-xs mt-0.5">PostgreSQL Partial Unique Constraints, 5-min atomic slot holds, Dual-Stage LLM Triage, BullMQ asynchronous Redis workers.</div>
            </div>
            <div className="pt-1">
              <div className="font-bold text-white">2. CreditIQ — Explainable AI for Credit Risk & Underwriting</div>
              <div className="text-slate-300 text-xs mt-0.5">Tuned XGBoost (86.1% ROC-AUC, 84.1% Recall at 0.40 threshold), TreeSHAP local force attributions, 88.2% Disparate Impact fairness audit.</div>
            </div>
            <div className="pt-1">
              <div className="font-bold text-white">3. ZeroTrace — AI-Powered Plagiarism Detection Platform</div>
              <div className="text-slate-300 text-xs mt-0.5">6-Signal detection pipeline (Winnowing, TF-IDF, Vector Embeddings, AST Code analysis in Python/JS/C++/Java), PDF/DOCX parsing.</div>
            </div>
          </div>

          {/* Certifications & Achievements */}
          <div className="rounded-xl border border-white/10 bg-black/40 p-4">
            <div className="flex items-center gap-2 text-amber-400 font-bold mb-2">
              <Award className="h-4 w-4" />
              <span className="font-mono uppercase tracking-wider text-xs">Credentials & Achievements</span>
            </div>
            <ul className="space-y-1 text-xs text-slate-300">
              <li>• <span className="font-semibold text-white">Health-Hack 2026:</span> Top 20 Finalist among ~600 teams / 2,500+ participants</li>
              <li>• <span className="font-semibold text-white">Deloitte Hacksplosion:</span> GenW.AI Architect (Level 2) & GenW.AI Explorer (Level 1)</li>
              <li>• <span className="font-semibold text-white">ServiceNow University:</span> Virtual Internship Program</li>
              <li>• <span className="font-semibold text-white">ADVITYA '25 Cricket:</span> Winning Champions (1st Place)</li>
            </ul>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-4 border-t border-white/10 flex items-center justify-between">
          <span className="text-xs text-slate-400">PDF located at: /public/resume.pdf</span>
          <Button variant="secondary" size="sm" onClick={onClose}>
            Close Preview
          </Button>
        </div>
      </div>
    </Modal>
  );
}
