"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, FileText, Code2, Sparkles } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/Icons";
import { Button } from "@/components/ui/Button";

interface NavbarProps {
  onOpenResume: () => void;
}

export function Navbar({ onOpenResume }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ["about", "what-i-build", "projects", "skills", "timeline", "terminal", "achievements", "contact"];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "About", href: "#about", id: "about" },
    { label: "What I Build", href: "#what-i-build", id: "what-i-build" },
    { label: "Selected Work", href: "#projects", id: "projects" },
    { label: "Skills", href: "#skills", id: "skills" },
    { label: "Timeline", href: "#timeline", id: "timeline" },
    { label: "Terminal", href: "#terminal", id: "terminal" },
    { label: "Beyond Code", href: "#achievements", id: "achievements" },
    { label: "Contact", href: "#contact", id: "contact" }
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-[#090b12]/80 backdrop-blur-md border-b border-white/[0.08] shadow-lg shadow-black/20 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#"
          className="flex items-center gap-2.5 group cursor-pointer"
        >
          <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center text-white font-bold font-mono text-base border border-indigo-400/40 shadow-sm shadow-indigo-500/30 group-hover:scale-105 transition-transform">
            MP
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold text-white tracking-tight group-hover:text-indigo-300 transition-colors">
              MAHI PRAJAPATI
            </span>
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">
              Full-Stack & AI
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-1.5 backdrop-blur-md shadow-inner">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-all ${
                  isActive
                    ? "bg-indigo-600/30 text-indigo-300 font-semibold border border-indigo-500/40"
                    : "text-slate-300 hover:text-white hover:bg-white/5"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right CTA */}
        <div className="hidden sm:flex items-center gap-3">
          <Button
            onClick={onOpenResume}
            variant="secondary"
            size="sm"
            className="border-indigo-500/30 hover:border-indigo-500/50 hover:bg-indigo-600/10 text-indigo-200"
          >
            <FileText className="h-3.5 w-3.5 text-indigo-400" />
            <span>Resume</span>
          </Button>

          <a
            href="https://github.com/prajapati-mahi"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg border border-white/10 bg-white/5 text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="GitHub Profile"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="lg:hidden flex items-center gap-2">
          <Button
            onClick={onOpenResume}
            variant="secondary"
            size="sm"
            className="text-xs px-2.5 py-1"
          >
            <FileText className="h-3 w-3 text-indigo-400" />
            <span>Resume</span>
          </Button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-300 hover:text-white transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-white/10 bg-[#0c0e18]/95 backdrop-blur-xl px-4 py-6 shadow-2xl animate-in slide-in-from-top duration-200">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 hover:bg-indigo-600/20 hover:text-indigo-300 transition-colors"
              >
                {link.label}
              </a>
            ))}

            <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
              <a
                href="https://github.com/prajapati-mahi"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 rounded-lg border border-white/10 bg-white/5 p-2 text-center text-xs font-semibold text-slate-200 flex items-center justify-center gap-1.5"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href="https://linkedin.com/in/mahi-Prajapati-35b05132b/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 rounded-lg border border-white/10 bg-white/5 p-2 text-center text-xs font-semibold text-slate-200 flex items-center justify-center gap-1.5"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
