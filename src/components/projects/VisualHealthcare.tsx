"use client";

import React, { useState } from "react";
import { ShieldCheck, Lock, Clock, CheckCircle, RefreshCw, Bot, Bell } from "lucide-react";

export default function VisualHealthcare() {
  const [slotStatus, setSlotStatus] = useState<"available" | "held" | "booked">("available");
  const [timer, setTimer] = useState<number>(300); // 5 min
  const [attemptDoubleBooking, setAttemptDoubleBooking] = useState<boolean>(false);

  const handleHoldSlot = () => {
    setSlotStatus("held");
    setTimer(300);
    setAttemptDoubleBooking(false);
  };

  const handleBookSlot = () => {
    setSlotStatus("booked");
    setAttemptDoubleBooking(false);
  };

  const handleReset = () => {
    setSlotStatus("available");
    setAttemptDoubleBooking(false);
  };

  const triggerConflictTest = () => {
    setAttemptDoubleBooking(true);
  };

  return (
    <div className="rounded-xl border border-sky-500/20 bg-[#0d0f1a]/90 p-5 backdrop-blur-md">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex h-2 w-2 rounded-full bg-sky-400 animate-pulse" />
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-sky-400">
              Concurrency & Background Queue Visualizer
            </span>
          </div>
          <h4 className="text-base font-semibold text-white">PostgreSQL Partial Index & 5-Min Atomic SlotHold</h4>
        </div>
        <div className="flex items-center gap-1.5 rounded-lg border border-sky-500/30 bg-sky-950/40 px-3 py-1 text-xs text-sky-300 font-mono">
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>ACID Transaction Isolation</span>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Slot State Simulation */}
        <div className="rounded-lg border border-white/10 bg-black/40 p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-200">Doctor Schedule Slot</span>
            <span className="font-mono text-xs text-sky-400">Dr. Sarah Jenkins — 10:00 AM</span>
          </div>

          <div
            className={`rounded-lg border p-4 transition-all flex items-center justify-between ${
              slotStatus === "available"
                ? "border-emerald-500/30 bg-emerald-950/20 text-emerald-300"
                : slotStatus === "held"
                ? "border-amber-500/30 bg-amber-950/20 text-amber-300"
                : "border-sky-500/30 bg-sky-950/20 text-sky-300"
            }`}
          >
            <div>
              <div className="font-mono text-sm font-bold flex items-center gap-2">
                {slotStatus === "available" && <CheckCircle className="h-4 w-4 text-emerald-400" />}
                {slotStatus === "held" && <Lock className="h-4 w-4 text-amber-400" />}
                {slotStatus === "booked" && <ShieldCheck className="h-4 w-4 text-sky-400" />}
                Status: {slotStatus.toUpperCase()}
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">
                {slotStatus === "available" && "Ready for booking. No locks active."}
                {slotStatus === "held" && "Held for 5 min via SlotHold table (BullMQ auto-release active)."}
                {slotStatus === "booked" && "PostgreSQL Partial Unique constraint permanently committed."}
              </div>
            </div>

            {slotStatus === "held" && (
              <div className="flex items-center gap-1 font-mono text-xs text-amber-400">
                <Clock className="h-3.5 w-3.5 animate-spin" />
                <span>04:59</span>
              </div>
            )}
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap gap-2 pt-1">
            {slotStatus === "available" && (
              <button
                onClick={handleHoldSlot}
                className="rounded-lg border border-amber-500/40 bg-amber-500/20 px-3 py-1.5 text-xs font-medium text-amber-300 hover:bg-amber-500/30 transition-all"
              >
                Simulate 5-Min Hold
              </button>
            )}
            {slotStatus === "held" && (
              <button
                onClick={handleBookSlot}
                className="rounded-lg border border-sky-500/40 bg-sky-500/20 px-3 py-1.5 text-xs font-medium text-sky-300 hover:bg-sky-500/30 transition-all"
              >
                Confirm Booking (ACID Write)
              </button>
            )}
            <button
              onClick={triggerConflictTest}
              className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-xs font-medium text-rose-300 hover:bg-rose-500/20 transition-all"
            >
              Simulate Simultaneous Race Condition
            </button>
            <button
              onClick={handleReset}
              className="rounded-lg border border-white/10 bg-white/5 p-1.5 text-slate-400 hover:text-white"
            >
              <RefreshCw className="h-3.5 w-3.5" />
            </button>
          </div>

          {attemptDoubleBooking && (
            <div className="rounded-lg border border-rose-500/40 bg-rose-950/40 p-3 text-xs text-rose-200">
              <span className="font-bold font-mono">⚡ Race Condition Blocked:</span> PostgreSQL partial unique constraint
              violation caught (`unique_active_appointment`). Returned HTTP 409 Conflict without corrupting schedule state.
            </div>
          )}
        </div>

        {/* BullMQ Worker & LLM Triage Flow */}
        <div className="rounded-lg border border-white/10 bg-black/40 p-4 space-y-3">
          <div className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
            <Bot className="h-4 w-4 text-sky-400" />
            <span>Dual-Stage Clinical LLM + BullMQ Workers</span>
          </div>

          <div className="space-y-2 text-xs">
            <div className="rounded border border-white/5 bg-slate-900/60 p-2.5">
              <div className="flex items-center justify-between text-slate-300">
                <span className="font-medium text-sky-300">1. Pre-Visit Triage LLM</span>
                <span className="font-mono text-[10px] text-emerald-400">Urgency: HIGH</span>
              </div>
              <p className="text-[11px] text-slate-400 mt-1">
                Analyzed: "Acute chest pain with radiating left arm tightness." Generates physician prep questions.
              </p>
            </div>

            <div className="rounded border border-white/5 bg-slate-900/60 p-2.5">
              <div className="flex items-center justify-between text-slate-300">
                <span className="font-medium text-indigo-300">2. Doctor Approval Gate</span>
                <span className="font-mono text-[10px] text-amber-400">Status: Signed Off</span>
              </div>
              <p className="text-[11px] text-slate-400 mt-1">
                Post-visit summary requires physician approval (`summaryApprovedByDoctor=true`) before patient dispatch.
              </p>
            </div>

            <div className="rounded border border-white/5 bg-slate-900/60 p-2.5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bell className="h-3.5 w-3.5 text-sky-400" />
                <span className="text-slate-300">BullMQ Redis Queue:</span>
              </div>
              <span className="font-mono text-[11px] text-emerald-400">Google Calendar OAuth & Emails Dispatched</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
