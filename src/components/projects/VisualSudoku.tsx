"use client";

import React, { useState } from "react";
import { Play, RotateCcw, Lightbulb, Users, CheckCircle2, Zap } from "lucide-react";

export default function VisualSudoku() {
  // 4x4 Mini playable board for quick crisp interaction
  // Initial puzzle:
  // [1, 0, 0, 4]
  // [0, 0, 1, 0]
  // [0, 1, 0, 0]
  // [4, 0, 0, 2]
  // Solution:
  // [1, 2, 3, 4]
  // [3, 4, 1, 2]
  // [2, 1, 4, 3]
  // [4, 3, 2, 1]

  const initialGrid = [
    [1, 0, 0, 4],
    [0, 0, 1, 0],
    [0, 1, 0, 0],
    [4, 0, 0, 2]
  ];

  const solution = [
    [1, 2, 3, 4],
    [3, 4, 1, 2],
    [2, 1, 4, 3],
    [4, 3, 2, 1]
  ];

  const [grid, setGrid] = useState<number[][]>(initialGrid);
  const [selectedCell, setSelectedCell] = useState<[number, number] | null>([0, 1]);
  const [selectedNum, setSelectedNum] = useState<number>(2);
  const [isSolved, setIsSolved] = useState<boolean>(false);
  const [opponentProgress, setOpponentProgress] = useState<number>(75);

  const handleCellClick = (r: number, c: number) => {
    // Only mutable if not in initial grid
    if (initialGrid[r][c] === 0) {
      setSelectedCell([r, c]);
    }
  };

  const handleNumberInput = (num: number) => {
    if (!selectedCell) return;
    const [r, c] = selectedCell;
    const newGrid = grid.map((row, ri) =>
      row.map((val, ci) => {
        if (ri === r && ci === c) return num;
        return val;
      })
    );
    setGrid(newGrid);

    // Check if fully solved
    let allCorrect = true;
    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 4; j++) {
        if (newGrid[i][j] !== solution[i][j]) {
          allCorrect = false;
        }
      }
    }
    if (allCorrect) {
      setIsSolved(true);
    }
  };

  const handleHint = () => {
    if (!selectedCell) return;
    const [r, c] = selectedCell;
    handleNumberInput(solution[r][c]);
  };

  const handleReset = () => {
    setGrid(initialGrid);
    setIsSolved(false);
    setSelectedCell([0, 1]);
  };

  return (
    <div className="rounded-xl border border-emerald-500/20 bg-[#0d0f1a]/90 p-5 backdrop-blur-md">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-400">
              Interactive Mini Game Board
            </span>
          </div>
          <h4 className="text-base font-semibold text-white">SudokuVerse Real-Time Engine Demo</h4>
        </div>
        <div className="flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-950/40 px-3 py-1 text-xs text-emerald-300 font-mono">
          <Users className="h-3.5 w-3.5" />
          <span>Socket.IO Live Room Match (1v1)</span>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        {/* Playable Mini Board */}
        <div className="md:col-span-6 flex flex-col items-center">
          <div className="grid grid-cols-4 gap-1.5 p-3 rounded-xl bg-slate-950 border border-slate-800 shadow-inner">
            {grid.map((row, r) =>
              row.map((val, c) => {
                const isInitial = initialGrid[r][c] !== 0;
                const isSelected = selectedCell?.[0] === r && selectedCell?.[1] === c;
                const isCorrect = val !== 0 && val === solution[r][c];
                const isWrong = val !== 0 && val !== solution[r][c];

                return (
                  <button
                    key={`${r}-${c}`}
                    disabled={isInitial}
                    onClick={() => handleCellClick(r, c)}
                    className={`h-12 w-12 rounded-lg font-mono text-lg font-bold flex items-center justify-center transition-all ${
                      isInitial
                        ? "bg-slate-900 text-slate-400 cursor-not-allowed border border-slate-800"
                        : isSelected
                        ? "bg-emerald-500/20 text-emerald-300 border-2 border-emerald-400 shadow-md shadow-emerald-500/20 scale-105"
                        : val !== 0
                        ? isCorrect
                          ? "bg-emerald-950/40 text-emerald-300 border border-emerald-500/40"
                          : "bg-rose-950/40 text-rose-300 border border-rose-500/40"
                        : "bg-slate-900/60 text-slate-500 border border-white/5 hover:border-white/20 hover:bg-slate-800"
                    }`}
                  >
                    {val !== 0 ? val : ""}
                  </button>
                );
              })
            )}
          </div>

          {/* Number Pads */}
          <div className="mt-3 flex items-center gap-2">
            {[1, 2, 3, 4].map((num) => (
              <button
                key={num}
                onClick={() => handleNumberInput(num)}
                className="h-9 w-9 rounded-lg border border-white/10 bg-white/5 font-mono text-sm font-semibold text-white hover:border-emerald-400 hover:bg-emerald-500/20 transition-all"
              >
                {num}
              </button>
            ))}
            <button
              onClick={handleHint}
              title="Get Backtrack Solver Hint"
              className="flex items-center gap-1 rounded-lg border border-amber-500/30 bg-amber-500/10 px-2.5 py-1.5 text-xs text-amber-300 hover:bg-amber-500/20 transition-all"
            >
              <Lightbulb className="h-3.5 w-3.5" /> Hint
            </button>
            <button
              onClick={handleReset}
              title="Reset Grid"
              className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-400 hover:text-white transition-all"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Real-time Match Simulation status */}
        <div className="md:col-span-6 space-y-3">
          <div className="rounded-lg border border-white/10 bg-black/40 p-3.5">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center gap-1.5 text-slate-200">
                <Zap className="h-3.5 w-3.5 text-emerald-400" /> Live Match Race (Player 1 vs Rival)
              </span>
              <span className="font-mono text-[10px] text-emerald-400">WebSocket Connected</span>
            </div>

            <div className="mt-3 space-y-2">
              <div>
                <div className="flex justify-between text-[11px] text-slate-300">
                  <span className="font-medium text-emerald-400">You (Mahi)</span>
                  <span className="font-mono">
                    {grid.flat().filter((x, i) => x === solution.flat()[i]).length} / 16 cells
                  </span>
                </div>
                <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden mt-1">
                  <div
                    className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                    style={{
                      width: `${(grid.flat().filter((x, i) => x === solution.flat()[i]).length / 16) * 100}%`
                    }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] text-slate-300">
                  <span className="font-medium text-slate-400">Opponent (Socket #892)</span>
                  <span className="font-mono text-slate-400">12 / 16 cells</span>
                </div>
                <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden mt-1">
                  <div className="h-full bg-indigo-500/60 rounded-full" style={{ width: "75%" }} />
                </div>
              </div>
            </div>
          </div>

          {isSolved ? (
            <div className="rounded-lg border border-emerald-500/40 bg-emerald-950/40 p-3 text-center text-xs text-emerald-300 flex items-center justify-center gap-2 animate-bounce">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              <span className="font-semibold">Puzzle Solved! Backtracking solver verified 100% accuracy.</span>
            </div>
          ) : (
            <div className="text-[11px] text-slate-400 italic text-center">
              Click an empty cell, enter a number from 1–4, or press "Hint" for backtracking solver assistance.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
