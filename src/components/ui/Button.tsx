import React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "gradient";
  size?: "sm" | "md" | "lg";
}

export function Button({
  className,
  variant = "primary",
  size = "md",
  children,
  ...props
}: ButtonProps) {
  const sizeStyles = {
    sm: "px-3 py-1.5 text-xs font-medium rounded-lg gap-1.5",
    md: "px-4 py-2 text-sm font-semibold rounded-lg gap-2",
    lg: "px-6 py-3 text-base font-semibold rounded-xl gap-2.5"
  };

  const variantStyles = {
    primary:
      "bg-cyan-600 text-white hover:bg-cyan-500 shadow-md shadow-cyan-600/25 border border-cyan-400/30 active:scale-[0.98]",
    secondary:
      "bg-white/10 text-white hover:bg-white/15 border border-white/15 active:scale-[0.98] backdrop-blur-md",
    outline:
      "border border-slate-700/80 text-slate-200 hover:border-cyan-500/50 hover:bg-cyan-500/[0.05] active:scale-[0.98]",
    ghost: "text-slate-300 hover:text-white hover:bg-white/5",
    gradient:
      "bg-gradient-to-r from-cyan-500 via-teal-500 to-sky-600 text-white font-bold hover:opacity-95 shadow-lg shadow-cyan-500/25 border border-white/20 active:scale-[0.98]"
  };

  return (
    <button
      className={cn(
        "inline-flex items-center justify-center transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500",
        sizeStyles[size],
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
