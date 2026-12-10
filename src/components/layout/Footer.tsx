import React from "react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200/80 bg-white pb-20 lg:pb-8">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="font-heading text-base font-extrabold text-[#172554]">
                Wortiva
              </span>
              <span className="inline-flex h-2 w-4 overflow-hidden rounded-xs border border-slate-200">
                <span className="h-full w-1/3 bg-slate-900" />
                <span className="h-full w-1/3 bg-[#DC3545]" />
                <span className="h-full w-1/3 bg-amber-400" />
              </span>
            </div>
            <p className="text-xs text-[#64748B]">
              Learn German, one word at a time. Structured CEFR A1–B2 lessons,
              grammar tables, vocabulary & interactive quizzes.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-[#64748B]">
            <Link href="/learn" className="hover:text-[#172554]">
              Lessons
            </Link>
            <Link href="/quizzes" className="hover:text-[#172554]">
              52 Quizzes
            </Link>
            <Link href="/vocabulary" className="hover:text-[#172554]">
              Vocabulary
            </Link>
            <Link href="/grammar" className="hover:text-[#172554]">
              Grammar
            </Link>
            <Link href="/progress" className="hover:text-[#172554]">
              Progress
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
