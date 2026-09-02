"use client";

import React, { useState, useRef, useEffect } from "react";
import { terminalCommands } from "@/data/terminalCommands";
import { Terminal as TerminalIcon, Sparkles, CornerDownLeft, RotateCcw } from "lucide-react";

interface HistoryEntry {
  command: string;
  output: string[];
}

export function InteractiveTerminal() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<HistoryEntry[]>([
    {
      command: "whoami",
      output: Array.isArray(terminalCommands["whoami"]) ? terminalCommands["whoami"] : [terminalCommands["whoami"]]
    },
    {
      command: "focus",
      output: Array.isArray(terminalCommands["focus"]) ? terminalCommands["focus"] : [terminalCommands["focus"]]
    }
  ]);

  const terminalEndRef = useRef<HTMLDivElement>(null);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim().toLowerCase();
    if (!trimmed) return;

    if (trimmed === "clear") {
      setHistory([]);
      setInput("");
      return;
    }

    const outputData = terminalCommands[trimmed];
    let resultOutput: string[];

    if (outputData) {
      resultOutput = Array.isArray(outputData) ? outputData : [outputData];
    } else {
      resultOutput = [
        `zsh: command not found: ${trimmed}`,
        "Type 'help' to see available commands (whoami, focus, projects, skills, metrics, education, contact, currently)."
      ];
    }

    setHistory((prev) => [...prev, { command: trimmed, output: resultOutput }]);
    setInput("");
  };

  const quickCommands = ["help", "whoami", "focus", "projects", "skills", "metrics", "education", "contact", "currently", "clear"];

  return (
    <section id="terminal" className="py-20 border-t border-white/[0.06] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <TerminalIcon className="h-4 w-4 text-indigo-400" />
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-indigo-400">
              Interactive Micro-CLI
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Developer Terminal
          </h2>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl">
            Query my background, systems, skills, and metrics straight from an interactive shell session.
          </p>
        </div>

        {/* Terminal Container */}
        <div className="mt-8 rounded-2xl border border-white/[0.12] bg-[#07090f] shadow-2xl overflow-hidden font-mono">
          {/* Terminal Window Chrome */}
          <div className="flex items-center justify-between px-4 py-3 bg-[#0d101a] border-b border-white/[0.08]">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-rose-500/80" />
              <div className="h-3 w-3 rounded-full bg-amber-500/80" />
              <div className="h-3 w-3 rounded-full bg-emerald-500/80" />
              <span className="ml-2 text-xs text-slate-400">mahi@portfolio:~</span>
            </div>
            <div className="text-[11px] text-slate-400 flex items-center gap-2">
              <span>zsh / v24.16.0</span>
            </div>
          </div>

          {/* Terminal Body */}
          <div className="p-4 sm:p-6 text-xs sm:text-sm text-slate-200 max-h-[380px] overflow-y-auto space-y-4">
            <div className="text-slate-400 text-xs">
              Welcome to Mahi's interactive developer terminal. Type <span className="text-indigo-400 font-bold">help</span> to list commands or click quick-run shortcuts below.
            </div>

            {history.map((h, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex items-center gap-2 text-indigo-400 font-bold">
                  <span>➜</span>
                  <span className="text-emerald-400">~/showcase</span>
                  <span className="text-white">$ {h.command}</span>
                </div>
                <div className="pl-4 space-y-0.5 text-slate-300">
                  {h.output.map((line, lIdx) => (
                    <div key={lIdx} className="leading-relaxed font-mono text-xs sm:text-sm">
                      {line}
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Live Input Form */}
            <form onSubmit={handleCommand} className="flex items-center gap-2 pt-1">
              <span className="text-indigo-400 font-bold">➜</span>
              <span className="text-emerald-400">~/showcase</span>
              <span className="text-white">$</span>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="type a command (e.g. projects, whoami, focus)..."
                className="flex-1 bg-transparent text-white font-mono text-xs sm:text-sm focus:outline-none placeholder-slate-600"
                autoComplete="off"
                spellCheck="false"
              />
              <button type="submit" className="text-slate-400 hover:text-white" aria-label="Run command">
                <CornerDownLeft className="h-4 w-4" />
              </button>
            </form>

            <div ref={terminalEndRef} />
          </div>

          {/* Quick Command Chips */}
          <div className="px-4 py-3 bg-[#0d101a] border-t border-white/[0.08] flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] text-slate-400 mr-2">Quick queries:</span>
            {quickCommands.map((cmd) => (
              <button
                key={cmd}
                onClick={() => {
                  if (cmd === "clear") {
                    setHistory([]);
                  } else {
                    const outputData = terminalCommands[cmd];
                    const out = Array.isArray(outputData) ? outputData : [outputData || ""];
                    setHistory((prev) => [...prev, { command: cmd, output: out }]);
                  }
                }}
                className="rounded border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] font-mono text-indigo-300 hover:bg-indigo-600/20 hover:border-indigo-500/40 transition-colors"
              >
                ${cmd}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
