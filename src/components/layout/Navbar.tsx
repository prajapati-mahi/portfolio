"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { siteConfig } from "@/data/site";
import { MonogramMark } from "@/components/ui/Icons";

type ThemeMode = "dark" | "light";

function subscribeTheme(callback: () => void) {
  const mql = window.matchMedia("(prefers-color-scheme: light)");
  window.addEventListener("mahi-theme-change", callback);
  mql.addEventListener("change", callback);
  return () => {
    window.removeEventListener("mahi-theme-change", callback);
    mql.removeEventListener("change", callback);
  };
}

function getThemeSnapshot(): ThemeMode {
  const attr = document.documentElement.getAttribute("data-theme");
  if (attr === "light" || attr === "dark") return attr;
  const saved = window.localStorage.getItem("mahi-theme");
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

function getServerThemeSnapshot(): ThemeMode {
  return "dark";
}

export function Navbar() {
  const [timeStr, setTimeStr] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );

  useEffect(() => {
    const saved = window.localStorage.getItem("mahi-theme");
    if (saved === "light" || saved === "dark") {
      document.documentElement.setAttribute("data-theme", saved);
    }
  }, []);

  useEffect(() => {
    const updateClock = () => {
      const formatted = new Intl.DateTimeFormat("en-GB", {
        timeZone: siteConfig.basedIn.timeZone,
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());
      setTimeStr(formatted);
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  const toggleTheme = () => {
    const next: ThemeMode = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    window.localStorage.setItem("mahi-theme", next);
    window.dispatchEvent(new Event("mahi-theme-change"));
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/80 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-4">
        {/* 4-Column Vadim-inspired Persistent HUD */}
        <div className="grid grid-cols-2 md:grid-cols-12 items-center gap-4">
          {/* Column 1: Monogram */}
          <div className="md:col-span-2 flex items-center gap-3">
            <a
              href="#top"
              aria-label={`${siteConfig.name} home`}
              className="inline-flex items-center gap-2.5 text-[var(--text-primary)] hover:opacity-80 transition-opacity"
            >
              <MonogramMark className="h-7 w-7" />
              <span className="text-xs font-medium tracking-wide uppercase font-mono-tech hidden sm:inline">
                {siteConfig.name}
              </span>
            </a>
          </div>

          {/* Column 2: Currently */}
          <div className="hidden lg:block md:col-span-3">
            <div className="text-[11px] font-medium text-[var(--text-muted)]">
              {siteConfig.currently.label}
            </div>
            <div className="text-xs font-medium text-[var(--text-primary)] truncate">
              {siteConfig.currently.value}
            </div>
          </div>

          {/* Column 3: Based in + Live Local Clock */}
          <div className="hidden md:block md:col-span-3 lg:col-span-3">
            <div className="text-[11px] font-medium text-[var(--text-muted)]">
              {siteConfig.basedIn.label}
            </div>
            <div className="text-xs font-medium text-[var(--text-primary)] flex items-center gap-1.5">
              <span>{siteConfig.basedIn.city}</span>
              {timeStr && (
                <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                  ({timeStr} IST)
                </span>
              )}
            </div>
          </div>

          {/* Column 4: Navigation + Theme Toggle */}
          <div className="md:col-span-7 lg:col-span-4 flex items-center justify-end gap-4">
            <nav aria-label="Primary" className="hidden md:flex flex-col items-end">
              <span className="text-[11px] font-medium text-[var(--text-muted)]">
                Navigation
              </span>
              <div className="flex items-center gap-3.5 text-xs font-medium text-[var(--text-primary)]">
                {siteConfig.nav.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="hover:text-[var(--text-muted)] transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </nav>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--cta-ghost-bg)] text-[var(--text-primary)] hover:bg-[var(--cta-ghost-hover)] transition-colors cursor-pointer"
            >
              {theme === "dark" ? (
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
              className="md:hidden inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--cta-ghost-bg)] text-[var(--text-primary)] cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden mt-4 pt-4 border-t border-[var(--border-hairline)] flex flex-col gap-3"
          >
            <div className="text-xs text-[var(--text-muted)]">
              {siteConfig.currently.value} · {siteConfig.basedIn.city}
              {timeStr ? ` (${timeStr} IST)` : ""}
            </div>
            <div className="flex flex-wrap gap-2">
              {siteConfig.nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)]"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
