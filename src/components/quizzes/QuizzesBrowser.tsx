"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Lock,
  Search,
  Sparkles,
  Unlock,
} from "lucide-react";
import { ALL_QUIZZES, QUIZ_CATEGORIES } from "@/data/quizzes";
import { CEFRLevel, QuizCategory } from "@/types";
import { useProgress } from "@/hooks/use-progress";
import {
  getBestAttemptForQuiz,
  isQuizPassed,
  isQuizUnlocked,
} from "@/lib/scoring";
import { LevelBadge } from "@/components/shared/LevelBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Progress } from "@/components/ui/progress";

const LEVELS: ("ALL" | CEFRLevel)[] = ["ALL", "A1", "A2", "B1", "B2"];

export function QuizzesBrowser() {
  const searchParams = useSearchParams();
  const levelParam = searchParams.get("level");
  const categoryParam = searchParams.get("category");

  const initialLevel: "ALL" | CEFRLevel =
    levelParam === "A1" ||
    levelParam === "A2" ||
    levelParam === "B1" ||
    levelParam === "B2"
      ? levelParam
      : "ALL";

  const initialCategory: "ALL" | QuizCategory = QUIZ_CATEGORIES.includes(
    categoryParam as QuizCategory
  )
    ? (categoryParam as QuizCategory)
    : "ALL";

  const [levelFilter, setLevelFilter] = useState<"ALL" | CEFRLevel>(initialLevel);
  const [categoryFilter, setCategoryFilter] = useState<"ALL" | QuizCategory>(
    initialCategory
  );
  const [statusFilter, setStatusFilter] = useState<
    "ALL" | "PASSED" | "AVAILABLE" | "LOCKED"
  >("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const { progress, updateSettings } = useProgress();

  const filteredQuizzes = useMemo(() => {
    return ALL_QUIZZES.filter((quiz) => {
      if (levelFilter !== "ALL" && quiz.level !== levelFilter) return false;
      if (categoryFilter !== "ALL" && quiz.category !== categoryFilter) {
        return false;
      }

      const passed = isQuizPassed(progress.attempts, quiz.id);
      const unlocked = isQuizUnlocked(
        quiz,
        ALL_QUIZZES,
        progress.attempts,
        progress.settings.unrestrictedMode
      );

      if (statusFilter === "PASSED" && !passed) return false;
      if (statusFilter === "AVAILABLE" && (!unlocked || passed)) return false;
      if (statusFilter === "LOCKED" && unlocked) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          quiz.title.toLowerCase().includes(q) ||
          quiz.description.toLowerCase().includes(q) ||
          quiz.category.toLowerCase().includes(q) ||
          String(quiz.number).includes(q)
        );
      }

      return true;
    });
  }, [
    levelFilter,
    categoryFilter,
    statusFilter,
    searchQuery,
    progress.attempts,
    progress.settings.unrestrictedMode,
  ]);

  const passedCount = ALL_QUIZZES.filter((q) =>
    isQuizPassed(progress.attempts, q.id)
  ).length;
  const passedPct = Math.round((passedCount / ALL_QUIZZES.length) * 100);

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="flex flex-col gap-5 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs lg:flex-row lg:items-center lg:justify-between sm:p-8">
        <div className="space-y-1.5">
          <Badge variant="red">
            Sequential Progression • {ALL_QUIZZES.length} Quizzes
          </Badge>
          <h1 className="font-heading text-3xl font-extrabold text-[#172554]">
            German Practice Quizzes
          </h1>
          <p className="max-w-2xl text-sm text-[#64748B]">
            Score at least 70% on each quiz to unlock the next challenge in the
            sequence — or enable Unrestricted Practice Mode to jump directly to
            any topic.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="min-w-[200px] rounded-2xl border border-slate-200 bg-[#FFFDF7] p-4">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-[#64748B]">Quizzes Passed</span>
              <span className="text-[#172554]">
                {passedCount}/{ALL_QUIZZES.length}
              </span>
            </div>
            <Progress value={passedPct} className="mt-2" />
          </div>

          <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-[#EFF6FF]/60 p-4">
            <div>
              <p className="text-xs font-bold text-[#172554]">
                Unrestricted Mode
              </p>
              <p className="text-[11px] text-[#64748B]">
                {progress.settings.unrestrictedMode
                  ? "All 52 unlocked"
                  : "Sequential (70%+)"}
              </p>
            </div>
            <Switch
              checked={progress.settings.unrestrictedMode}
              onCheckedChange={(checked) =>
                updateSettings({ unrestrictedMode: checked })
              }
              aria-label="Toggle unrestricted practice mode"
            />
          </div>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="space-y-4 pt-6">
          <div className="grid gap-3 md:grid-cols-4">
            <div className="relative md:col-span-2">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by quiz title, number, or topic..."
                className="h-10 w-full rounded-xl border border-slate-200 bg-[#FFFDF7] pl-9 pr-3 text-sm text-[#172554] placeholder:text-slate-400 focus:border-[#172554] focus:outline-none"
              />
            </div>

            <select
              aria-label="Filter quizzes by category"
              value={categoryFilter}
              onChange={(e) =>
                setCategoryFilter(e.target.value as "ALL" | QuizCategory)
              }
              className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-[#172554] focus:border-[#172554] focus:outline-none"
            >
              <option value="ALL">All Categories</option>
              {QUIZ_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter quizzes by status"
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(
                  e.target.value as "ALL" | "PASSED" | "AVAILABLE" | "LOCKED"
                )
              }
              className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-[#172554] focus:border-[#172554] focus:outline-none"
            >
              <option value="ALL">All Statuses</option>
              <option value="AVAILABLE">Available Next</option>
              <option value="PASSED">Passed</option>
              <option value="LOCKED">Locked</option>
            </select>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {LEVELS.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setLevelFilter(lvl)}
                  className={`rounded-xl border px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                    levelFilter === lvl
                      ? "border-[#DC3545] bg-[#DC3545] text-white"
                      : "border-slate-200 bg-white text-[#172554] hover:bg-slate-50"
                  }`}
                >
                  {lvl === "ALL" ? "All Levels" : lvl}
                </button>
              ))}
            </div>

            <span className="text-xs font-semibold text-[#64748B]">
              Showing {filteredQuizzes.length} of {ALL_QUIZZES.length} quizzes
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Quiz Cards */}
      {filteredQuizzes.length === 0 ? (
        <Card className="p-10 text-center">
          <p className="font-heading text-lg font-bold text-[#172554]">
            No quizzes match your current filters
          </p>
          <Button
            variant="outline"
            size="sm"
            className="mt-4"
            onClick={() => {
              setLevelFilter("ALL");
              setCategoryFilter("ALL");
              setStatusFilter("ALL");
              setSearchQuery("");
            }}
          >
            Reset Filters
          </Button>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredQuizzes.map((quiz) => {
            const unlocked = isQuizUnlocked(
              quiz,
              ALL_QUIZZES,
              progress.attempts,
              progress.settings.unrestrictedMode
            );
            const passed = isQuizPassed(progress.attempts, quiz.id);
            const bestAttempt = getBestAttemptForQuiz(progress.attempts, quiz.id);

            return (
              <Card
                key={quiz.id}
                className={`flex flex-col justify-between transition-all ${
                  !unlocked
                    ? "border-slate-200 bg-slate-50/70 opacity-85"
                    : passed
                    ? "border-emerald-200 bg-white hover:shadow-md"
                    : "hover:-translate-y-0.5 hover:shadow-md"
                }`}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-[#64748B]">
                        #{String(quiz.number).padStart(2, "0")}
                      </span>
                      <LevelBadge level={quiz.level} />
                      <Badge variant="outline">{quiz.category}</Badge>
                    </div>

                    {passed ? (
                      <Badge variant="green" className="gap-1">
                        <CheckCircle2 className="h-3 w-3" />
                        Passed
                      </Badge>
                    ) : !unlocked ? (
                      <Badge variant="outline" className="gap-1 text-slate-500">
                        <Lock className="h-3 w-3" />
                        Locked
                      </Badge>
                    ) : (
                      <Badge variant="yellow" className="gap-1">
                        <Unlock className="h-3 w-3" />
                        Ready
                      </Badge>
                    )}
                  </div>

                  <CardTitle className="pt-2 text-lg">{quiz.title}</CardTitle>
                </CardHeader>

                <CardContent className="flex flex-1 flex-col justify-between space-y-4">
                  <p className="text-sm leading-relaxed text-[#64748B]">
                    {quiz.description}
                  </p>

                  <div className="space-y-3 border-t border-slate-100 pt-3">
                    <div className="flex items-center justify-between text-xs font-medium text-[#64748B]">
                      <span>
                        {quiz.questions.length} Qs • {quiz.difficulty}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        ~{quiz.estimatedMinutes} min
                      </span>
                    </div>

                    {bestAttempt && (
                      <div className="flex items-center justify-between rounded-xl bg-[#FFFDF7] px-3 py-1.5 text-xs font-semibold text-[#172554]">
                        <span>Best Score</span>
                        <span>
                          {bestAttempt.score}/{bestAttempt.totalQuestions} (
                          {bestAttempt.accuracy}%)
                        </span>
                      </div>
                    )}

                    {unlocked ? (
                      <Button
                        asChild
                        size="sm"
                        variant={passed ? "outline" : "default"}
                        className="w-full"
                      >
                        <Link href={`/quizzes/${quiz.id}`}>
                          {passed ? "Practice Again" : "Start Quiz"}
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </Button>
                    ) : (
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-medium text-[#64748B]">
                          Pass Quiz {String(quiz.number - 1).padStart(2, "0")}{" "}
                          (70%+) to unlock
                        </span>
                        <Button
                          type="button"
                          size="sm"
                          variant="ghost"
                          onClick={() =>
                            updateSettings({ unrestrictedMode: true })
                          }
                          className="shrink-0 text-xs text-[#DC3545]"
                        >
                          <Sparkles className="h-3 w-3" />
                          Unlock All
                        </Button>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
