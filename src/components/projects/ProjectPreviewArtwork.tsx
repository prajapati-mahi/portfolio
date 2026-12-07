import React from "react";
import type { ProjectVisualMeta } from "@/types";

interface ProjectPreviewArtworkProps {
  title: string;
  visual: ProjectVisualMeta;
}

export function ProjectPreviewArtwork({
  title,
  visual,
}: ProjectPreviewArtworkProps) {
  const [primary, secondary, deep] = visual.palette;

  return (
    <div
      className="relative aspect-[16/10] w-full overflow-hidden rounded-[12px] border border-white/10"
      style={{
        background: `radial-gradient(circle at 75% 25%, ${primary}38, transparent 58%), linear-gradient(145deg, ${deep} 0%, #070709 100%)`,
      }}
    >
      {/* Abstract architectural geometry per project motif */}
      <svg
        viewBox="0 0 480 300"
        fill="none"
        aria-hidden="true"
        className="h-full w-full"
      >
        {visual.motif === "mesh" && (
          <g opacity="0.9">
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <ellipse
                key={i}
                cx="240"
                cy="150"
                rx={42 + i * 24}
                ry={26 + i * 14}
                transform={`rotate(${-14 + i * 4} 240 150)`}
                stroke={i % 2 === 0 ? primary : "#ffffff"}
                strokeOpacity={0.2 + i * 0.08}
                strokeWidth="1.2"
              />
            ))}
            <circle cx="240" cy="112" r="4" fill="#ffffff" />
            <circle cx="204" cy="148" r="3" fill={primary} />
            <circle cx="276" cy="148" r="3" fill={primary} />
            <circle cx="218" cy="196" r="3" fill="#ffffff" />
            <circle cx="262" cy="196" r="3" fill="#ffffff" />
            <path
              d="M240 112L204 148L218 196M240 112L276 148L262 196M204 148H276"
              stroke="rgba(255,255,255,0.45)"
              strokeWidth="1.1"
            />
          </g>
        )}

        {visual.motif === "pulse" && (
          <g>
            {[0, 1, 2, 3].map((row) => (
              <g key={row}>
                <rect
                  x="72"
                  y={64 + row * 46}
                  width="336"
                  height="28"
                  rx="8"
                  fill="rgba(255,255,255,0.03)"
                  stroke="rgba(255,255,255,0.12)"
                />
                <rect
                  x={96 + row * 42}
                  y={70 + row * 46}
                  width={118 - row * 12}
                  height="16"
                  rx="4"
                  fill={row === 1 ? primary : secondary}
                  fillOpacity={row === 1 ? 0.9 : 0.45}
                />
              </g>
            ))}
            <path
              d="M40 236H145L168 208L188 256L212 196L234 242L254 224H440"
              stroke={primary}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        )}

        {visual.motif === "bars" && (
          <g>
            <line
              x1="240"
              y1="44"
              x2="240"
              y2="254"
              stroke="rgba(255,255,255,0.22)"
              strokeDasharray="4 4"
            />
            {[
              { y: 66, w: 120, pos: true },
              { y: 102, w: 86, pos: true },
              { y: 138, w: 68, pos: false },
              { y: 174, w: 54, pos: true },
              { y: 210, w: 96, pos: false },
            ].map((bar, idx) => (
              <rect
                key={idx}
                x={bar.pos ? 240 : 240 - bar.w}
                y={bar.y}
                width={bar.w}
                height="20"
                rx="5"
                fill={bar.pos ? primary : "rgba(255,255,255,0.28)"}
                fillOpacity={0.85}
              />
            ))}
          </g>
        )}

        {visual.motif === "grid" && (
          <g transform="translate(150 60)">
            {[0, 1, 2, 3].map((r) =>
              [0, 1, 2, 3].map((c) => {
                const active = (r + c) % 3 === 0 || (r === 1 && c === 2);
                return (
                  <rect
                    key={`${r}-${c}`}
                    x={c * 45}
                    y={r * 45}
                    width="39"
                    height="39"
                    rx="7"
                    fill={active ? primary : "rgba(255,255,255,0.04)"}
                    fillOpacity={active ? 0.8 : 1}
                    stroke="rgba(255,255,255,0.16)"
                  />
                );
              })
            )}
          </g>
        )}

        {visual.motif === "scan" && (
          <g>
            {[0, 1, 2, 3, 4].map((i) => (
              <rect
                key={i}
                x="84"
                y={66 + i * 34}
                width={i === 2 ? 240 : i === 4 ? 190 : 312}
                height="12"
                rx="6"
                fill={i === 1 || i === 2 ? primary : "rgba(255,255,255,0.16)"}
                fillOpacity={i === 1 || i === 2 ? 0.78 : 1}
              />
            ))}
            <line
              x1="56"
              y1="142"
              x2="424"
              y2="142"
              stroke="#ffffff"
              strokeOpacity="0.65"
              strokeWidth="1.5"
            />
          </g>
        )}

        {visual.motif === "curve" && (
          <g>
            <path
              d="M46 232 C 118 228, 166 196, 224 148 C 282 100, 342 82, 434 74"
              stroke={primary}
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M46 244 C 132 238, 198 222, 266 194 C 330 168, 376 154, 434 150"
              stroke="rgba(255,255,255,0.35)"
              strokeWidth="1.5"
              strokeDasharray="5 5"
            />
            <circle cx="224" cy="148" r="5" fill="#ffffff" />
            <circle cx="342" cy="86" r="4" fill={primary} />
          </g>
        )}

        {visual.motif === "matrix" && (
          <g>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <path
                key={i}
                d={`M${54 + i * 68} 238 L${86 + i * 68} ${194 - i * 24}`}
                stroke={i > 3 ? "#ffffff" : primary}
                strokeOpacity={0.35 + i * 0.1}
                strokeWidth="16"
                strokeLinecap="round"
              />
            ))}
          </g>
        )}
      </svg>

      {/* Subtle Bottom Label Overlay */}
      <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
        <span className="rounded-full bg-black/55 backdrop-blur-md border border-white/15 px-3 py-1 font-mono-tech text-[11px] text-white/90 truncate">
          {title}
        </span>
        <span className="rounded-full bg-black/55 backdrop-blur-md border border-white/15 px-3 py-1 font-mono-tech text-[11px] text-white/80 shrink-0">
          {visual.metricCallout}
        </span>
      </div>
    </div>
  );
}
