"use client";

import React from "react";

/**
 * Subtle spatial tile & starfield backdrop inspired by Vadim Carazan's 3D space.
 * Pure CSS + static layered geometry so rendering stays lightweight and accessible.
 */
export function AmbientField() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Micro-dot spatial grid */}
      <div
        className="absolute inset-0 opacity-45"
        style={{
          backgroundImage: "radial-gradient(var(--grid-dot) 1px, transparent 1px)",
          backgroundSize: "34px 34px",
          maskImage:
            "radial-gradient(ellipse 85% 75% at 50% 25%, #000 45%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 75% at 50% 25%, #000 45%, transparent 100%)",
        }}
      />

      {/* Recessed spatial depth planes echoing floating project tiles */}
      <div className="hidden md:block">
        <div className="absolute top-[14%] left-[6%] h-14 w-20 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] opacity-35 blur-[0.5px]" />
        <div className="absolute top-[22%] right-[8%] h-16 w-24 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] opacity-30" />
        <div className="absolute top-[52%] left-[3%] h-12 w-16 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] opacity-25" />
        <div className="absolute top-[64%] right-[5%] h-20 w-28 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] opacity-25" />
        <div className="absolute bottom-[12%] left-[12%] h-10 w-14 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] opacity-20" />
      </div>
    </div>
  );
}
