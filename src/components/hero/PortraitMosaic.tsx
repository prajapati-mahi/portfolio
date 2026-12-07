"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { siteConfig } from "@/data/site";
import { MonogramMark } from "@/components/ui/Icons";

/**
 * Hero portrait frame referencing Vadim Carazan's monochrome mosaic treatment
 * and animated liquid-ink handwritten signature, with graceful placeholder if /mahi.jpg is missing.
 */
export function PortraitMosaic() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="relative mx-auto w-full max-w-[360px] sm:max-w-[400px]">
      {/* Subtle mosaic pixel-tile matrix halo behind portrait */}
      <div
        aria-hidden="true"
        className="absolute -inset-4 rounded-[28px] opacity-55"
        style={{
          backgroundImage:
            "radial-gradient(var(--grid-dot) 1.25px, transparent 1.25px)",
          backgroundSize: "14px 14px",
          maskImage:
            "radial-gradient(circle at center, #000 48%, transparent 82%)",
          WebkitMaskImage:
            "radial-gradient(circle at center, #000 48%, transparent 82%)",
        }}
      />

      {/* Frosted Architectural Frame */}
      <div className="relative rounded-[22px] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-3 backdrop-blur-xl shadow-2xl">
        <div className="relative aspect-[5/6] w-full overflow-hidden rounded-[14px] bg-[var(--bg-subtle)]">
          {!imgFailed ? (
            <Image
              src={siteConfig.photo.src}
              alt={siteConfig.photo.alt}
              fill
              priority
              sizes="(max-width: 768px) 90vw, 400px"
              onError={() => setImgFailed(true)}
              className="object-cover object-top grayscale-[18%] contrast-[1.04] transition-transform duration-700 hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
              <MonogramMark className="h-14 w-14 text-[var(--text-primary)] opacity-80" />
              <p className="font-mono-tech text-xs text-[var(--text-muted)]">
                Add photo at /public/mahi.jpg
              </p>
            </div>
          )}

          {/* Subtle gradient vignette at base for signature legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/30 to-transparent"
          />

          {/* Animated Liquid-Ink Signature Overlay */}
          <svg
            viewBox="0 0 260 72"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 left-3 right-3 h-14 w-[calc(100%-1.5rem)]"
          >
            <motion.path
              d="M14 54 C 18 22, 22 14, 27 46 C 31 24, 38 14, 44 48 C 49 34, 58 28, 66 44 C 74 52, 82 32, 88 38 C 92 43, 86 50, 96 47 C 106 43, 114 14, 116 14 C 117 14, 113 46, 119 48 C 125 50, 132 32, 138 38 C 142 42, 142 49, 150 47 C 157 45, 162 34, 165 36 C 167 38, 166 48, 174 46 C 186 43, 218 39, 246 36"
              stroke="rgba(255,255,255,0.88)"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>
        </div>

        {/* Bottom HUD Metadata Strip inside Frame */}
        <div className="mt-3 flex items-center justify-between px-1.5 pb-0.5 text-[11px]">
          <span className="inline-flex items-center gap-2 font-medium text-[var(--text-primary)]">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[var(--accent-emerald)]"
              aria-hidden="true"
            />
            {siteConfig.educationLine}
          </span>
        </div>
      </div>
    </div>
  );
}
