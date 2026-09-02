import React from "react";
import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  gradientBorder?: boolean;
  hoverEffect?: boolean;
}

export function Card({
  className,
  gradientBorder = false,
  hoverEffect = true,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-white/[0.08] bg-[#0d0f18]/80 backdrop-blur-md p-6 transition-all duration-300 relative overflow-hidden",
        hoverEffect && "hover:border-white/[0.18] hover:shadow-xl hover:shadow-indigo-500/[0.03] hover:-translate-y-0.5",
        gradientBorder && "before:absolute before:inset-0 before:p-[1px] before:rounded-2xl before:bg-gradient-to-b before:from-indigo-500/20 before:to-transparent before:-z-10",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
