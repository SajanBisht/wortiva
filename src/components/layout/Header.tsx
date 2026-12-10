"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  CheckSquare,
  GraduationCap,
  Home,
  Languages,
  LineChart,
  Menu,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useProgress } from "@/hooks/use-progress";
import { SettingsDialog } from "@/components/layout/SettingsDialog";
import { ALL_QUIZZES } from "@/data/quizzes";

const NAV_ITEMS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/learn", label: "Learn", icon: BookOpen },
  { href: "/quizzes", label: "Quizzes", icon: CheckSquare },
  { href: "/vocabulary", label: "Vocabulary", icon: Languages },
  { href: "/grammar", label: "Grammar", icon: GraduationCap },
  { href: "/progress", label: "Progress", icon: LineChart },
];

export function Header() {
  const pathname = usePathname();
  const { progress } = useProgress();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const passedCount = new Set(
    progress.attempts.filter((a) => a.passed).map((a) => a.quizId)
  ).size;
  const totalQuizzes = ALL_QUIZZES.length;
  const overallPercent =
    totalQuizzes > 0 ? Math.round((passedCount / totalQuizzes) * 100) : 0;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Brand Logo + German Flag Accent */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group focus:outline-none"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#172554] text-white shadow-xs transition-transform group-hover:scale-105">
            <span className="font-heading text-lg font-extrabold tracking-tight">
              W
            </span>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-heading text-lg font-extrabold tracking-tight text-[#172554]">
                Wortiva
              </span>
              {/* Subtle German flag accent */}
              <span
                className="inline-flex h-2.5 w-5 overflow-hidden rounded-xs border border-slate-200"
                aria-hidden="true"
                title="German Learning Platform"
              >
                <span className="h-full w-1/3 bg-slate-900" />
                <span className="h-full w-1/3 bg-[#DC3545]" />
                <span className="h-full w-1/3 bg-amber-400" />
              </span>
            </div>
            <span className="hidden text-[11px] font-medium text-[#64748B] sm:block">
              Learn German, one word at a time.
            </span>
          </div>
        </Link>

        {/* Center: Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-semibold transition-colors",
                  isActive
                    ? "bg-[#EFF6FF] text-[#DC3545]"
                    : "text-[#64748B] hover:bg-slate-100/80 hover:text-[#172554]"
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Level Pill, Progress, Settings, Mobile Drawer Toggle */}
        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/progress"
            className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-[#FFFDF7] px-3 py-1.5 text-xs font-semibold text-[#172554] hover:border-slate-300 sm:flex"
            title="Overall quiz progress"
          >
            <span className="inline-flex h-5 items-center rounded-md bg-[#172554] px-1.5 text-[11px] font-bold text-white">
              {progress.currentLevel}
            </span>
            <span className="text-[#64748B]">
              {passedCount}/{totalQuizzes} Quizzes ({overallPercent}%)
            </span>
          </Link>

          <SettingsDialog />

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#172554] hover:bg-slate-50 lg:hidden cursor-pointer"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Collapsible Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden">
          <div className="mb-3 flex items-center justify-between rounded-xl bg-[#EFF6FF] px-3.5 py-2 text-xs font-semibold text-[#172554]">
            <span>Active Level: {progress.currentLevel}</span>
            <span>
              {passedCount}/{totalQuizzes} Passed ({overallPercent}%)
            </span>
          </div>
          <nav className="grid grid-cols-2 gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors",
                    isActive
                      ? "bg-[#FEE2E2]/60 text-[#DC3545]"
                      : "text-[#172554] hover:bg-slate-100"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
