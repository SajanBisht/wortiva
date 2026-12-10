"use client";

import React, { useState } from "react";
import { Volume2 } from "lucide-react";
import { speakGerman } from "@/lib/speech";
import { cn } from "@/lib/utils";

export function SpeakButton({
  text,
  label,
  className,
}: {
  text: string;
  label?: string;
  className?: string;
}) {
  const [speaking, setSpeaking] = useState(false);

  const handleSpeak = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const ok = speakGerman(text);
    if (ok) {
      setSpeaking(true);
      setTimeout(() => setSpeaking(false), 1100);
    }
  };

  return (
    <button
      type="button"
      onClick={handleSpeak}
      aria-label={`Listen to German pronunciation: ${text}`}
      title="Listen (German)"
      className={cn(
        "inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#172554] transition-colors hover:bg-[#EFF6FF] hover:border-blue-200 cursor-pointer",
        speaking && "border-[#DC3545] bg-[#FEE2E2]/50 text-[#DC3545]",
        className
      )}
    >
      <Volume2 className="h-3.5 w-3.5" />
      {label && <span>{label}</span>}
    </button>
  );
}
