"use client";

import React from "react";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";

interface ToastProps {
  message: string;
  type?: "success" | "error" | "info";
  onClose: () => void;
}

export function Toast({ message, type = "success", onClose }: ToastProps) {
  const icons = {
    success: <CheckCircle2 className="h-4 w-4 text-emerald-400" />,
    error: <AlertCircle className="h-4 w-4 text-rose-400" />,
    info: <Info className="h-4 w-4 text-indigo-400" />
  };

  const borders = {
    success: "border-emerald-500/30 bg-emerald-950/80 text-emerald-200",
    error: "border-rose-500/30 bg-rose-950/80 text-rose-200",
    info: "border-indigo-500/30 bg-indigo-950/80 text-indigo-200"
  };

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-xl border px-4 py-3 shadow-xl backdrop-blur-md animate-in slide-in-from-bottom-5 duration-200 ${borders[type]}`}
    >
      {icons[type]}
      <span className="text-sm font-medium">{message}</span>
      <button
        onClick={onClose}
        className="ml-2 text-slate-400 hover:text-white transition-colors"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
