"use client";

import React, { useState } from "react";
import { Settings, RotateCcw, AlertTriangle, CheckCircle2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useProgress } from "@/hooks/use-progress";
import { CEFRLevel } from "@/types";

const LEVELS: CEFRLevel[] = ["A1", "A2", "B1", "B2"];

export function SettingsDialog({
  trigger,
}: {
  trigger?: React.ReactNode;
}) {
  const { progress, setCurrentLevel, updateSettings, resetAllProgress } =
    useProgress();
  const [confirmReset, setConfirmReset] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  const flashSaved = () => {
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 1800);
  };

  return (
    <Dialog
      onOpenChange={(open) => {
        if (!open) setConfirmReset(false);
      }}
    >
      <DialogTrigger asChild>
        {trigger ?? (
          <Button
            variant="outline"
            size="icon"
            aria-label="Open learning settings"
            className="h-9 w-9 rounded-xl border-slate-200"
          >
            <Settings className="h-4 w-4 text-[#172554]" />
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Learning Preferences</DialogTitle>
          <DialogDescription>
            Customize your Wortiva study experience. Changes save automatically in
            your browser.
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4 space-y-5">
          {/* Active CEFR Level */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-[#172554]">
              Current CEFR Focus Level
            </label>
            <div className="grid grid-cols-4 gap-2">
              {LEVELS.map((lvl) => {
                const active = progress.currentLevel === lvl;
                return (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => {
                      setCurrentLevel(lvl);
                      flashSaved();
                    }}
                    className={`rounded-xl border py-2 text-sm font-bold transition-all cursor-pointer ${
                      active
                        ? "border-[#DC3545] bg-[#FEE2E2]/60 text-[#DC3545]"
                        : "border-slate-200 bg-white text-[#172554] hover:bg-slate-50"
                    }`}
                  >
                    {lvl}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Unrestricted Practice Mode */}
          <div className="flex items-start justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
            <div className="space-y-0.5">
              <p className="text-sm font-semibold text-[#172554]">
                Unrestricted Practice Mode
              </p>
              <p className="text-xs text-[#64748B]">
                Unlock all 52 quizzes immediately without needing 70% on each
                preceding quiz.
              </p>
            </div>
            <Switch
              checked={progress.settings.unrestrictedMode}
              onCheckedChange={(checked) => {
                updateSettings({ unrestrictedMode: checked });
                flashSaved();
              }}
              aria-label="Toggle unrestricted practice mode"
            />
          </div>

          {/* Show Hints */}
          <div className="flex items-start justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
            <div className="space-y-0.5">
              <p className="text-sm font-semibold text-[#172554]">
                Show Study Hints
              </p>
              <p className="text-xs text-[#64748B]">
                Display helpful English translations and grammar hints during
                practice.
              </p>
            </div>
            <Switch
              checked={progress.settings.showHints}
              onCheckedChange={(checked) => {
                updateSettings({ showHints: checked });
                flashSaved();
              }}
              aria-label="Toggle study hints"
            />
          </div>

          {/* Background Theme */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-[#172554]">
              Canvas Theme
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  updateSettings({ theme: "cream" });
                  flashSaved();
                }}
                className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold cursor-pointer ${
                  progress.settings.theme === "cream"
                    ? "border-[#172554] bg-[#FFFDF7] text-[#172554] ring-1 ring-[#172554]"
                    : "border-slate-200 bg-white text-[#64748B]"
                }`}
              >
                <span className="h-4 w-4 rounded-full border border-slate-300 bg-[#FFFDF7]" />
                Warm Cream
              </button>
              <button
                type="button"
                onClick={() => {
                  updateSettings({ theme: "clean-white" });
                  flashSaved();
                }}
                className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold cursor-pointer ${
                  progress.settings.theme === "clean-white"
                    ? "border-[#172554] bg-[#F8FAFC] text-[#172554] ring-1 ring-[#172554]"
                    : "border-slate-200 bg-white text-[#64748B]"
                }`}
              >
                <span className="h-4 w-4 rounded-full border border-slate-300 bg-[#F8FAFC]" />
                Crisp Slate
              </button>
            </div>
          </div>

          {/* Reset Progress */}
          <div className="border-t border-slate-200 pt-4">
            {!confirmReset ? (
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-[#172554]">
                    Reset Local Progress
                  </p>
                  <p className="text-xs text-[#64748B]">
                    Clear saved quiz history, learned words, and streaks.
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setConfirmReset(true)}
                  className="text-red-600 hover:bg-red-50 hover:text-red-700"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset
                </Button>
              </div>
            ) : (
              <div className="rounded-xl border border-red-200 bg-[#FEE2E2]/60 p-3.5">
                <div className="flex items-start gap-2.5">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#DC3545]" />
                  <div className="space-y-2.5">
                    <p className="text-xs font-medium text-[#172554]">
                      Are you sure? This will permanently erase all quiz
                      attempts, completed lessons, and bookmarks on this device.
                    </p>
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        variant="default"
                        onClick={() => {
                          resetAllProgress();
                          setConfirmReset(false);
                          flashSaved();
                        }}
                      >
                        Yes, Reset Everything
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setConfirmReset(false)}
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {savedNotice && (
            <div className="flex items-center gap-2 rounded-lg bg-[#DCFCE7] px-3 py-2 text-xs font-semibold text-emerald-800">
              <CheckCircle2 className="h-4 w-4" />
              Preferences updated
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
