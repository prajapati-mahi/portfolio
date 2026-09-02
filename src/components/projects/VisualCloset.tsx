"use client";

import React, { useState } from "react";
import { Sparkles, Eye, Shirt, Tag, Check, RefreshCw } from "lucide-react";

interface ClothingItem {
  id: string;
  name: string;
  category: string;
  color: string;
  season: string;
  pairingScore: number;
}

const wardrobeItems: ClothingItem[] = [
  { id: "1", name: "Oversized Charcoal Blazer", category: "Outerwear", color: "#27272a", season: "Fall/Winter", pairingScore: 94 },
  { id: "2", name: "Tailored Crisp White Tee", category: "Tops", color: "#f8fafc", season: "All-Season", pairingScore: 96 },
  { id: "3", name: "High-Rise Indigo Denim", category: "Bottoms", color: "#1e3a8a", season: "All-Season", pairingScore: 91 },
  { id: "4", name: "Classic Minimalist Trench", category: "Outerwear", color: "#d97706", season: "Spring", pairingScore: 88 }
];

export default function VisualCloset() {
  const [activeItems, setActiveItems] = useState<string[]>(["1", "2", "3"]);
  const [landmarkTracking, setLandmarkTracking] = useState<boolean>(true);

  const toggleItem = (id: string) => {
    if (activeItems.includes(id)) {
      setActiveItems(activeItems.filter((i) => i !== id));
    } else {
      setActiveItems([...activeItems, id]);
    }
  };

  return (
    <div className="rounded-xl border border-pink-500/20 bg-[#0d0f1a]/90 p-5 backdrop-blur-md">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex h-2 w-2 rounded-full bg-pink-400 animate-pulse" />
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-pink-400">
              MediaPipe Vision & Wardrobe Staging
            </span>
          </div>
          <h4 className="text-base font-semibold text-white">Pose Landmark Estimation & Layer Staging</h4>
        </div>
        <div className="flex items-center gap-1.5 rounded-lg border border-pink-500/30 bg-pink-950/40 px-3 py-1 text-xs text-pink-300 font-mono">
          <Sparkles className="h-3.5 w-3.5" />
          <span>33 Body Keypoints Tracking</span>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-12 gap-4">
        {/* Interactive Staging Canvas Simulation */}
        <div className="md:col-span-6 rounded-lg border border-white/10 bg-black/40 p-4 flex flex-col items-center justify-center relative min-h-[220px]">
          {/* Wireframe Pose Landmarks Simulation */}
          <div className="relative w-44 h-52 border border-dashed border-pink-500/30 rounded-xl flex items-center justify-center bg-slate-950/60 overflow-hidden">
            {/* Ambient Body Shape */}
            <div className="w-16 h-16 rounded-full border border-pink-400/40 absolute top-4 bg-pink-500/10 flex items-center justify-center">
              <span className="text-[10px] text-pink-300 font-mono">Head</span>
            </div>

            {/* Torso */}
            <div className="w-24 h-20 rounded-md border border-pink-400/40 absolute top-18 bg-pink-500/10 flex flex-col items-center justify-center">
              <span className="text-[10px] text-pink-300 font-mono">Torso Box</span>
              <span className="text-[9px] text-slate-400">{activeItems.length} Layers Staged</span>
            </div>

            {/* 33 Landmarks Dots */}
            {landmarkTracking && (
              <>
                <div className="absolute top-12 left-10 h-1.5 w-1.5 rounded-full bg-pink-400 animate-ping" />
                <div className="absolute top-12 right-10 h-1.5 w-1.5 rounded-full bg-pink-400 animate-ping" />
                <div className="absolute top-22 left-8 h-1.5 w-1.5 rounded-full bg-cyan-400" />
                <div className="absolute top-22 right-8 h-1.5 w-1.5 rounded-full bg-cyan-400" />
                <div className="absolute bottom-6 left-12 h-1.5 w-1.5 rounded-full bg-pink-400" />
                <div className="absolute bottom-6 right-12 h-1.5 w-1.5 rounded-full bg-pink-400" />
              </>
            )}
          </div>

          <div className="mt-3 flex items-center gap-2">
            <button
              onClick={() => setLandmarkTracking(!landmarkTracking)}
              className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300 hover:text-white flex items-center gap-1"
            >
              <Eye className="h-3 w-3 text-pink-400" />
              <span>{landmarkTracking ? "Hide Landmarks" : "Show Landmarks"}</span>
            </button>
          </div>
        </div>

        {/* Wardrobe Items Selector */}
        <div className="md:col-span-6 space-y-2">
          <div className="text-xs font-semibold text-slate-300 flex items-center justify-between pb-1 border-b border-white/5">
            <span>Digitized Closet Items</span>
            <span className="text-[10px] text-slate-400">Click to stage layer</span>
          </div>

          <div className="space-y-1.5">
            {wardrobeItems.map((item) => {
              const isStaged = activeItems.includes(item.id);
              return (
                <button
                  key={item.id}
                  onClick={() => toggleItem(item.id)}
                  className={`w-full rounded-lg border p-2 text-left flex items-center justify-between transition-all ${
                    isStaged
                      ? "border-pink-500/40 bg-pink-950/30 text-white"
                      : "border-white/5 bg-white/[0.02] text-slate-400 hover:border-white/20"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div
                      className="h-4 w-4 rounded-full border border-white/20"
                      style={{ backgroundColor: item.color }}
                    />
                    <div>
                      <div className="text-xs font-medium">{item.name}</div>
                      <div className="text-[10px] text-slate-400 flex items-center gap-2">
                        <span>{item.category}</span>
                        <span>•</span>
                        <span>{item.season}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] text-pink-300 font-semibold">
                      {item.pairingScore}% Fit
                    </span>
                    <div
                      className={`h-4 w-4 rounded flex items-center justify-center border ${
                        isStaged ? "border-pink-400 bg-pink-500/20 text-pink-300" : "border-white/10"
                      }`}
                    >
                      {isStaged && <Check className="h-3 w-3" />}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
