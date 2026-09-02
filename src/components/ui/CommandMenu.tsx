"use client";

import React, { useState, useEffect } from "react";
import { Search, FolderGit2, FileText, Mail, Terminal, ExternalLink, Code2, Sparkles, X, ArrowRight } from "lucide-react";
import { GitHubIcon, LinkedInIcon, LeetCodeIcon } from "./Icons";
import { projects } from "@/data/projects";

interface CommandMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenResume: () => void;
}

export function CommandMenu({ isOpen, onClose, onOpenResume }: CommandMenuProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Open
          const event = new CustomEvent("toggle-command-menu");
          window.dispatchEvent(event);
        }
      }
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const quickActions = [
    {
      title: "View & Download Resume",
      category: "Documents",
      icon: <FileText className="h-4 w-4 text-cyan-400" />,
      action: () => {
        onClose();
        onOpenResume();
      }
    },
    {
      title: "Jump to Selected Work",
      category: "Navigation",
      icon: <FolderGit2 className="h-4 w-4 text-teal-400" />,
      action: () => {
        onClose();
        document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
      }
    },
    {
      title: "Open Interactive Terminal",
      category: "Tools",
      icon: <Terminal className="h-4 w-4 text-emerald-400" />,
      action: () => {
        onClose();
        document.getElementById("terminal")?.scrollIntoView({ behavior: "smooth" });
      }
    },
    {
      title: "Send Direct Email",
      category: "Contact",
      icon: <Mail className="h-4 w-4 text-sky-400" />,
      action: () => {
        onClose();
        window.location.href = "mailto:mahi.prajapati021005@gmail.com";
      }
    },
    {
      title: "GitHub Profile",
      category: "External",
      icon: <GitHubIcon className="h-4 w-4 text-white" />,
      action: () => {
        window.open("https://github.com/prajapati-mahi", "_blank");
      }
    },
    {
      title: "LinkedIn Profile",
      category: "External",
      icon: <LinkedInIcon className="h-4 w-4 text-cyan-400" />,
      action: () => {
        window.open("https://linkedin.com/in/mahi-Prajapati-35b05132b/", "_blank");
      }
    },
    {
      title: "LeetCode Profile",
      category: "External",
      icon: <LeetCodeIcon className="h-4 w-4 text-amber-400" />,
      action: () => {
        window.open("https://leetcode.com/u/mahi_prajapati02/", "_blank");
      }
    }
  ];

  const filteredProjects = projects.filter(
    (p) =>
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.technologies.some((t) => t.toLowerCase().includes(query.toLowerCase())) ||
      p.category.toLowerCase().includes(query.toLowerCase())
  );

  const filteredActions = quickActions.filter((a) =>
    a.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:p-6 pt-16 sm:pt-24">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity animate-in fade-in duration-150"
        onClick={onClose}
      />

      {/* Palette Box */}
      <div className="relative w-full max-w-xl rounded-2xl border border-cyan-500/30 bg-[#070b12] p-0 shadow-2xl shadow-cyan-950/50 z-10 overflow-hidden font-sans animate-in zoom-in-95 duration-150">
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10 bg-[#0a0f18]">
          <Search className="h-4 w-4 text-cyan-400 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search projects (e.g. CreditIQ, PostgreSQL, Resume)..."
            className="flex-1 bg-transparent text-sm text-white focus:outline-none placeholder-slate-500 font-sans"
            autoFocus
          />
          <kbd className="hidden sm:inline-block text-[10px] font-mono bg-white/5 border border-white/10 px-1.5 py-0.5 rounded text-slate-400">
            ESC
          </kbd>
          <button onClick={onClose} className="text-slate-400 hover:text-white sm:hidden">
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Results Body */}
        <div className="max-h-[380px] overflow-y-auto p-2 space-y-4 text-xs">
          {/* Quick Actions */}
          {filteredActions.length > 0 && (
            <div>
              <div className="px-3 py-1 text-[10px] font-mono uppercase tracking-wider text-slate-500">
                Quick Actions
              </div>
              <div className="mt-1 space-y-0.5">
                {filteredActions.map((act, idx) => (
                  <button
                    key={idx}
                    onClick={act.action}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-left text-slate-200 hover:bg-cyan-600/15 hover:text-cyan-200 transition-colors group cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5">
                      {act.icon}
                      <span className="font-medium text-xs">{act.title}</span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-500 group-hover:text-cyan-400">
                      {act.category}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Project Direct Access */}
          {filteredProjects.length > 0 && (
            <div>
              <div className="px-3 py-1 text-[10px] font-mono uppercase tracking-wider text-slate-500">
                Featured Systems & Projects
              </div>
              <div className="mt-1 space-y-0.5">
                {filteredProjects.map((p) => (
                  <a
                    key={p.id}
                    href={p.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={onClose}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-left text-slate-200 hover:bg-cyan-600/15 hover:text-cyan-200 transition-colors group cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5">
                      <Code2 className="h-4 w-4 text-cyan-400" />
                      <div>
                        <div className="font-medium text-xs text-white group-hover:text-cyan-300">
                          {p.title}
                        </div>
                        <div className="text-[10px] text-slate-400 truncate max-w-sm">
                          {p.technologies.slice(0, 4).join(" • ")}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 text-slate-500 group-hover:text-cyan-400 transition-transform group-hover:translate-x-0.5" />
                  </a>
                ))}
              </div>
            </div>
          )}

          {filteredActions.length === 0 && filteredProjects.length === 0 && (
            <div className="py-8 text-center text-slate-400 text-xs">
              No matching commands found for "{query}".
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="px-4 py-2 bg-[#05080e] border-t border-white/5 flex items-center justify-between text-[11px] text-slate-500 font-mono">
          <span>Navigate with mouse or keyboard</span>
          <span>Mahi Prajapati • Portfolio CLI</span>
        </div>
      </div>
    </div>
  );
}
