import React from "react";
import { CEFRLevel } from "@/types";
import { cn } from "@/lib/utils";

const LEVEL_STYLES: Record<CEFRLevel | "C1" | "C2", string> = {
  A1: "bg-[#DCFCE7] text-emerald-800 border-emerald-200",
  A2: "bg-[#EFF6FF] text-[#172554] border-blue-200",
  B1: "bg-[#FEF3C7] text-amber-900 border-amber-200",
  B2: "bg-[#FEE2E2] text-[#DC3545] border-red-200",
  C1: "bg-slate-100 text-slate-600 border-slate-200",
  C2: "bg-slate-100 text-slate-600 border-slate-200",
};

export function LevelBadge({
  level,
  className,
}: {
  level: CEFRLevel | "C1" | "C2";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-bold tracking-wide",
        LEVEL_STYLES[level],
        className
      )}
    >
      {level}
    </span>
  );
}
