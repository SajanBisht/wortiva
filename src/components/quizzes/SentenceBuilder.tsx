"use client";

import React from "react";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SentenceBuilder({
  words,
  selectedIndices,
  onToggleIndex,
  onReset,
  onSubmit,
  disabled,
}: {
  words: string[];
  selectedIndices: number[];
  onToggleIndex: (idx: number) => void;
  onReset: () => void;
  onSubmit: () => void;
  disabled: boolean;
}) {
  const builtSentence = selectedIndices.map((i) => words[i]).join(" ");

  return (
    <div className="space-y-4">
      {/* Answer Construction Tray */}
      <div className="min-h-[76px] rounded-2xl border-2 border-dashed border-slate-300 bg-[#FFFDF7] p-4">
        {selectedIndices.length === 0 ? (
          <p className="text-sm text-[#64748B]">
            Tap the German words below in order to construct the sentence...
          </p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {selectedIndices.map((wordIdx, orderPos) => (
              <button
                key={`${wordIdx}-${orderPos}`}
                type="button"
                disabled={disabled}
                onClick={() => onToggleIndex(wordIdx)}
                className="rounded-xl border border-[#172554] bg-[#172554] px-3.5 py-2 text-sm font-semibold text-white shadow-xs transition-transform hover:scale-[0.98] disabled:cursor-default cursor-pointer"
              >
                {words[wordIdx]}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Preview line */}
      {selectedIndices.length > 0 && (
        <p className="text-xs font-medium text-[#64748B]">
          Sentence preview:{" "}
          <span className="font-bold text-[#172554]">{builtSentence}</span>
        </p>
      )}

      {/* Available Word Bank */}
      <div className="flex flex-wrap gap-2">
        {words.map((word, idx) => {
          const isUsed = selectedIndices.includes(idx);
          return (
            <button
              key={`${word}-${idx}`}
              type="button"
              disabled={disabled || isUsed}
              onClick={() => onToggleIndex(idx)}
              className={`rounded-xl border px-3.5 py-2 text-sm font-semibold transition-all ${
                isUsed
                  ? "border-slate-200 bg-slate-100 text-slate-300 cursor-default"
                  : "border-slate-200 bg-white text-[#172554] shadow-xs hover:border-[#DC3545] hover:bg-[#FEE2E2]/25 cursor-pointer"
              }`}
            >
              {word}
            </button>
          );
        })}
      </div>

      {!disabled && (
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Button
            type="button"
            disabled={selectedIndices.length !== words.length}
            onClick={onSubmit}
          >
            Check Sentence
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={selectedIndices.length === 0}
            onClick={onReset}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Words
          </Button>
        </div>
      )}
    </div>
  );
}
