"use client";

import React, { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import { MatchingPair } from "@/types";
import { Button } from "@/components/ui/button";

export function MatchingExercise({
  pairs,
  selectedMap,
  onUpdateMap,
  onSubmit,
  disabled,
}: {
  pairs: MatchingPair[];
  selectedMap: Record<string, string>;
  onUpdateMap: (next: Record<string, string>) => void;
  onSubmit: () => void;
  disabled: boolean;
}) {
  const [activeGermanId, setActiveGermanId] = useState<string | null>(null);

  // Deterministic permutation of English choices based on pair IDs so SSR/client match cleanly
  const shuffledEnglish = useMemo(() => {
    const list = pairs.map((p) => p.english);
    // Rotate/interleave deterministically so right side never trivially aligns 1-to-1
    if (list.length === 4) {
      return [list[2], list[0], list[3], list[1]];
    }
    return [...list].reverse();
  }, [pairs]);

  const handleSelectEnglish = (english: string) => {
    if (disabled) return;
    if (!activeGermanId) return;

    const next = { ...selectedMap };
    // Remove previous German item linked to this English meaning so pairings remain 1-to-1
    for (const [k, v] of Object.entries(next)) {
      if (v === english) {
        delete next[k];
      }
    }
    next[activeGermanId] = english;
    onUpdateMap(next);
    setActiveGermanId(null);
  };

  const getPairBadgeIndex = (germanId: string) => {
    const keys = Object.keys(selectedMap);
    const idx = keys.indexOf(germanId);
    return idx >= 0 ? idx + 1 : null;
  };

  const getEnglishBadgeIndex = (english: string) => {
    const entries = Object.entries(selectedMap);
    const foundIdx = entries.findIndex(([, val]) => val === english);
    return foundIdx >= 0 ? foundIdx + 1 : null;
  };

  const allPaired = Object.keys(selectedMap).length === pairs.length;

  return (
    <div className="space-y-4">
      <p className="text-xs font-semibold text-[#64748B]">
        {disabled
          ? "Review your matched pairs below."
          : activeGermanId
          ? "Now click the matching English meaning on the right."
          : "Click a German item on the left, then click its English match on the right."}
      </p>

      <div className="grid gap-3 sm:grid-cols-2">
        {/* Left: German */}
        <div className="space-y-2">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
            German
          </p>
          {pairs.map((pair) => {
            const isActive = activeGermanId === pair.id;
            const pairedVal = selectedMap[pair.id];
            const badgeNum = getPairBadgeIndex(pair.id);

            let cardStyle =
              "border-slate-200 bg-white text-[#172554] hover:border-[#172554]";
            if (disabled) {
              const correct = pairedVal === pair.english;
              cardStyle = correct
                ? "border-emerald-500 bg-[#DCFCE7] text-emerald-900"
                : "border-red-400 bg-[#FEE2E2] text-red-900";
            } else if (isActive) {
              cardStyle =
                "border-[#DC3545] bg-[#FEE2E2]/40 text-[#DC3545] ring-2 ring-[#DC3545]/25";
            } else if (pairedVal) {
              cardStyle =
                "border-[#172554] bg-[#EFF6FF] text-[#172554]";
            }

            return (
              <button
                key={pair.id}
                type="button"
                disabled={disabled}
                onClick={() => setActiveGermanId(isActive ? null : pair.id)}
                className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-3 text-left text-sm font-bold transition-all cursor-pointer disabled:cursor-default ${cardStyle}`}
              >
                <span>{pair.german}</span>
                {badgeNum !== null && (
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#172554] text-xs font-bold text-white">
                    {badgeNum}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Right: English */}
        <div className="space-y-2">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
            English
          </p>
          {shuffledEnglish.map((eng) => {
            const badgeNum = getEnglishBadgeIndex(eng);
            return (
              <button
                key={eng}
                type="button"
                disabled={disabled || !activeGermanId}
                onClick={() => handleSelectEnglish(eng)}
                className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-3 text-left text-sm font-semibold transition-all ${
                  badgeNum !== null
                    ? "border-[#172554] bg-[#EFF6FF] text-[#172554]"
                    : activeGermanId
                    ? "border-slate-300 bg-white text-[#172554] hover:border-[#DC3545] hover:bg-[#FEE2E2]/20 cursor-pointer"
                    : "border-slate-200 bg-slate-50 text-[#64748B]"
                }`}
              >
                <span>{eng}</span>
                {badgeNum !== null && (
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#172554] text-xs font-bold text-white">
                    {badgeNum}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {!disabled && (
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Button type="button" disabled={!allPaired} onClick={onSubmit}>
            Submit Matches
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={Object.keys(selectedMap).length === 0}
            onClick={() => {
              onUpdateMap({});
              setActiveGermanId(null);
            }}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Clear Pairs
          </Button>
        </div>
      )}
    </div>
  );
}
