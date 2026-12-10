"use client";

import React, { useRef } from "react";
import { Button } from "@/components/ui/button";

const GERMAN_CHARS = ["ä", "ö", "ü", "ß", "Ä", "Ö", "Ü"];

export function FillBlankInput({
  value,
  onChange,
  onSubmit,
  disabled,
  placeholder = "Type your German answer here...",
}: {
  value: string;
  onChange: (val: string) => void;
  onSubmit: () => void;
  disabled: boolean;
  placeholder?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  const insertChar = (ch: string) => {
    if (disabled) return;
    const el = inputRef.current;
    if (!el) {
      onChange(value + ch);
      return;
    }
    const start = el.selectionStart ?? value.length;
    const end = el.selectionEnd ?? value.length;
    const next = value.slice(0, start) + ch + value.slice(end);
    onChange(next);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + ch.length, start + ch.length);
    });
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-2.5 sm:flex-row">
        <input
          ref={inputRef}
          type="text"
          value={value}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !disabled && value.trim()) {
              e.preventDefault();
              onSubmit();
            }
          }}
          placeholder={placeholder}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          className="h-12 flex-1 rounded-xl border-2 border-slate-200 bg-white px-4 text-base font-semibold text-[#172554] placeholder:font-normal placeholder:text-slate-400 focus:border-[#172554] focus:outline-none disabled:bg-slate-50"
        />
        {!disabled && (
          <Button
            type="button"
            size="lg"
            disabled={!value.trim()}
            onClick={onSubmit}
          >
            Check Answer
          </Button>
        )}
      </div>

      {!disabled && (
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-xs font-semibold text-[#64748B]">
            German characters:
          </span>
          {GERMAN_CHARS.map((ch) => (
            <button
              key={ch}
              type="button"
              onClick={() => insertChar(ch)}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-[#FFFDF7] text-sm font-bold text-[#172554] hover:border-[#172554] hover:bg-[#EFF6FF] cursor-pointer"
            >
              {ch}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
