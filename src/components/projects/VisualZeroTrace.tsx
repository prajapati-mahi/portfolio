"use client";

import React, { useState } from "react";
import { FileText, Cpu, Search, CheckCheck, Sparkles, Layers, ShieldAlert, ArrowRight } from "lucide-react";

interface TestSample {
  label: string;
  type: string;
  excerpt: string;
  signals: {
    exactNfc: number;
    tokenLcs: number;
    winnowing: number;
    tfidf: number;
    semanticEmbed: number;
    codeAst?: number;
  };
  overallPlagiarism: number;
  aiProb: number;
  matchedSource: string;
}

const samples: TestSample[] = [
  {
    label: "Paraphrased Academic Text",
    type: "NLP Paraphrasing",
    excerpt: "Transformers leverage self-attention mechanisms to dynamically capture long-range contextual tokens without sequential recurrent bottlenecks.",
    signals: {
      exactNfc: 14,
      tokenLcs: 68,
      winnowing: 72,
      tfidf: 84,
      semanticEmbed: 92
    },
    overallPlagiarism: 82,
    aiProb: 24,
    matchedSource: "Vaswani et al., Attention Is All You Need (2017)"
  },
  {
    label: "Structural Code Plagiarism (C++)",
    type: "Code AST Renaming",
    excerpt: "void quickSort(vector<int>& arr, int low, int high) { int pivot = arr[high]; int i = (low - 1); ... }",
    signals: {
      exactNfc: 35,
      tokenLcs: 88,
      winnowing: 90,
      tfidf: 76,
      semanticEmbed: 64,
      codeAst: 96
    },
    overallPlagiarism: 91,
    aiProb: 12,
    matchedSource: "Common Algorithm Repository / LeetCode"
  },
  {
    label: "Original Creative Analysis",
    type: "Original Writing",
    excerpt: "In our empirical benchmarking of distributed message brokers, Redis Pub/Sub demonstrated lowest initial p99 latency during bursting loads.",
    signals: {
      exactNfc: 2,
      tokenLcs: 8,
      winnowing: 5,
      tfidf: 18,
      semanticEmbed: 22
    },
    overallPlagiarism: 9,
    aiProb: 8,
    matchedSource: "None detected (Original content)"
  }
];

export default function VisualZeroTrace() {
  const [activeSample, setActiveSample] = useState<TestSample>(samples[0]);
  const [activeStep, setActiveStep] = useState<number>(2);

  const steps = [
    { title: "1. Document Extraction", desc: "PDF / DOCX UTF-8 sanitization", icon: FileText },
    { title: "2. NFC Normalizer", desc: "Tokenization & N-gram Shingling", icon: Layers },
    { title: "3. 6-Signal Multi-Pass", desc: "Winnowing, TF-IDF & Vectors", icon: Cpu },
    { title: "4. Web & Corpus Retrieval", desc: "Serper API & Passage Alignment", icon: Search },
    { title: "5. Report Generation", desc: "Granular Source Attribution", icon: CheckCheck }
  ];

  return (
    <div className="rounded-xl border border-indigo-500/20 bg-[#0d0f1a]/90 p-5 backdrop-blur-md">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex h-2 w-2 rounded-full bg-indigo-400 animate-pulse" />
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-indigo-400">
              ZeroTrace Multi-Signal Pipeline
            </span>
          </div>
          <h4 className="text-base font-semibold text-white">Document Analysis & NLP Signal Pipeline</h4>
        </div>
        <div className="flex items-center gap-1.5 rounded-lg border border-indigo-500/30 bg-indigo-950/40 px-3 py-1 text-xs text-indigo-300 font-mono">
          <Sparkles className="h-3.5 w-3.5" />
          <span>6 Detection Signals | 70 Test Suite Cases</span>
        </div>
      </div>

      {/* Pipeline Steps Flow */}
      <div className="mt-4 grid grid-cols-2 md:grid-cols-5 gap-2">
        {steps.map((s, idx) => {
          const Icon = s.icon;
          const isSelected = activeStep === idx;
          return (
            <button
              key={s.title}
              onClick={() => setActiveStep(idx)}
              className={`rounded-lg border p-2.5 text-left transition-all relative ${
                isSelected
                  ? "border-indigo-500 bg-indigo-600/20 text-white shadow-sm"
                  : "border-white/5 bg-white/[0.02] text-slate-400 hover:border-white/20"
              }`}
            >
              <div className="flex items-center gap-1.5">
                <Icon className={`h-3.5 w-3.5 ${isSelected ? "text-indigo-400" : "text-slate-400"}`} />
                <span className="text-[11px] font-semibold">{s.title}</span>
              </div>
              <p className="mt-1 text-[10px] text-slate-400 line-clamp-1">{s.desc}</p>
            </button>
          );
        })}
      </div>

      {/* Interactive Sample Selector */}
      <div className="mt-5">
        <label className="text-xs font-medium text-slate-400">Test with Sample Input:</label>
        <div className="mt-2 grid grid-cols-1 sm:grid-cols-3 gap-2">
          {samples.map((s) => (
            <button
              key={s.label}
              onClick={() => setActiveSample(s)}
              className={`rounded-lg border px-3 py-2 text-left text-xs transition-all ${
                activeSample.label === s.label
                  ? "border-indigo-500 bg-indigo-950/40 text-white"
                  : "border-white/5 bg-white/[0.02] text-slate-400 hover:border-white/20"
              }`}
            >
              <div className="font-semibold">{s.label}</div>
              <div className="text-[10px] text-indigo-400">{s.type}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Live Sample Excerpt */}
      <div className="mt-3 rounded-lg border border-white/5 bg-black/40 p-3 font-mono text-xs text-slate-300">
        <span className="text-indigo-400 font-bold">$ text_sample: </span>
        <span>"{activeSample.excerpt}"</span>
      </div>

      {/* Multi-Signal Breakdown Cards */}
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Signal Bars */}
        <div className="rounded-lg border border-white/10 bg-black/30 p-4 space-y-2.5">
          <div className="text-xs font-semibold text-white flex items-center justify-between pb-1 border-b border-white/5">
            <span>Signal Decomposition</span>
            <span className="text-[10px] text-slate-400 font-mono">Parallel Engine Output</span>
          </div>

          <div className="space-y-2">
            <div>
              <div className="flex justify-between text-[11px] text-slate-300">
                <span>Exact Normalized (Unicode NFC)</span>
                <span className="font-mono text-indigo-300">{activeSample.signals.exactNfc}%</span>
              </div>
              <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden mt-1">
                <div className="h-full bg-indigo-500 rounded-full transition-all duration-300" style={{ width: `${activeSample.signals.exactNfc}%` }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[11px] text-slate-300">
                <span>Token LCS & Jaccard Similarity</span>
                <span className="font-mono text-indigo-300">{activeSample.signals.tokenLcs}%</span>
              </div>
              <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden mt-1">
                <div className="h-full bg-indigo-500 rounded-full transition-all duration-300" style={{ width: `${activeSample.signals.tokenLcs}%` }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[11px] text-slate-300">
                <span>N-gram Winnowing Fingerprinting</span>
                <span className="font-mono text-indigo-300">{activeSample.signals.winnowing}%</span>
              </div>
              <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden mt-1">
                <div className="h-full bg-indigo-500 rounded-full transition-all duration-300" style={{ width: `${activeSample.signals.winnowing}%` }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[11px] text-slate-300">
                <span>TF-IDF Vector Cosine Distance</span>
                <span className="font-mono text-indigo-300">{activeSample.signals.tfidf}%</span>
              </div>
              <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden mt-1">
                <div className="h-full bg-indigo-500 rounded-full transition-all duration-300" style={{ width: `${activeSample.signals.tfidf}%` }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[11px] text-slate-300">
                <span>Dense Semantic Vector Embeddings</span>
                <span className="font-mono text-indigo-300">{activeSample.signals.semanticEmbed}%</span>
              </div>
              <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden mt-1">
                <div className="h-full bg-indigo-400 rounded-full transition-all duration-300" style={{ width: `${activeSample.signals.semanticEmbed}%` }} />
              </div>
            </div>
          </div>
        </div>

        {/* Aggregate Detection Verdict */}
        <div className="rounded-lg border border-white/10 bg-black/30 p-4 flex flex-col justify-between">
          <div>
            <div className="text-xs text-slate-400">Aggregated Plagiarism Score</div>
            <div className="mt-1 flex items-baseline gap-2">
              <span className={`text-3xl font-bold font-mono ${activeSample.overallPlagiarism > 50 ? "text-rose-400" : "text-emerald-400"}`}>
                {activeSample.overallPlagiarism}%
              </span>
              <span className="text-xs text-slate-400">
                {activeSample.overallPlagiarism > 50 ? "Significant Similarity Detected" : "Clear / Original"}
              </span>
            </div>
          </div>

          <div className="mt-3 rounded border border-white/10 bg-black/40 p-2.5">
            <div className="text-[10px] uppercase font-mono tracking-wider text-slate-400">Matched Source Attribution</div>
            <div className="text-xs font-medium text-indigo-300 mt-0.5 truncate">{activeSample.matchedSource}</div>
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-white/5 pt-2 text-[11px] text-slate-400">
            <span>Independent AI Content Score:</span>
            <span className="font-mono font-semibold text-slate-200">{activeSample.aiProb}% AI Likelihood</span>
          </div>
        </div>
      </div>
    </div>
  );
}
