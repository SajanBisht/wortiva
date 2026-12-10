"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock,
  Search,
} from "lucide-react";
import { ALL_LESSONS } from "@/data/lessons";
import { CEFRLevel } from "@/types";
import { useProgress } from "@/hooks/use-progress";
import { LevelBadge } from "@/components/shared/LevelBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

const LEVELS: ("ALL" | CEFRLevel)[] = ["ALL", "A1", "A2", "B1", "B2"];

export function LessonsBrowser() {
  const searchParams = useSearchParams();
  const initialLevelParam = searchParams.get("level");
  const initialLevel: "ALL" | CEFRLevel =
    initialLevelParam === "A1" ||
    initialLevelParam === "A2" ||
    initialLevelParam === "B1" ||
    initialLevelParam === "B2"
      ? initialLevelParam
      : "ALL";

  const [selectedLevel, setSelectedLevel] = useState<"ALL" | CEFRLevel>(initialLevel);
  const [searchQuery, setSearchQuery] = useState("");
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);

  const { progress, toggleLessonBookmark } = useProgress();

  const filteredLessons = useMemo(() => {
    return ALL_LESSONS.filter((lesson) => {
      if (selectedLevel !== "ALL" && lesson.level !== selectedLevel) {
        return false;
      }
      if (
        onlyBookmarked &&
        !progress.bookmarkedLessonIds.includes(lesson.id)
      ) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          lesson.title.toLowerCase().includes(q) ||
          lesson.topic.toLowerCase().includes(q) ||
          lesson.intro.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [
    selectedLevel,
    searchQuery,
    onlyBookmarked,
    progress.bookmarkedLessonIds,
  ]);

  const completedCount = progress.completedLessonIds.length;
  const pct = Math.round((completedCount / ALL_LESSONS.length) * 100);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div className="space-y-1.5">
          <Badge variant="blue">Structured Curriculum • CEFR A1–B2</Badge>
          <h1 className="font-heading text-3xl font-extrabold text-[#172554]">
            German Lessons
          </h1>
          <p className="max-w-2xl text-sm text-[#64748B]">
            Every lesson is unlocked and free to study at your own pace — with
            clear explanations, real German examples, common mistakes, and
            practice drills.
          </p>
        </div>

        <div className="min-w-[210px] rounded-2xl border border-slate-200 bg-[#FFFDF7] p-4">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-[#64748B]">Lessons Completed</span>
            <span className="text-[#172554]">
              {completedCount}/{ALL_LESSONS.length}
            </span>
          </div>
          <Progress value={pct} className="mt-2" indicatorClassName="bg-emerald-600" />
          <p className="mt-1.5 text-[11px] font-medium text-[#64748B]">
            {pct}% of curriculum completed
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-1.5">
          {LEVELS.map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setSelectedLevel(lvl)}
              className={`rounded-xl border px-3.5 py-2 text-xs font-bold transition-all cursor-pointer ${
                selectedLevel === lvl
                  ? "border-[#DC3545] bg-[#DC3545] text-white"
                  : "border-slate-200 bg-white text-[#172554] hover:bg-slate-50"
              }`}
            >
              {lvl === "ALL" ? "All Levels" : lvl}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setOnlyBookmarked((b) => !b)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition-all cursor-pointer ${
              onlyBookmarked
                ? "border-[#172554] bg-[#172554] text-white"
                : "border-slate-200 bg-white text-[#172554] hover:bg-slate-50"
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" />
            Bookmarked ({progress.bookmarkedLessonIds.length})
          </button>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search lessons or topics..."
            className="h-10 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 text-sm text-[#172554] placeholder:text-slate-400 focus:border-[#172554] focus:outline-none"
          />
        </div>
      </div>

      {/* Lesson Grid */}
      {filteredLessons.length === 0 ? (
        <Card className="p-10 text-center">
          <p className="font-heading text-lg font-bold text-[#172554]">
            No lessons match your filter
          </p>
          <p className="mt-1 text-sm text-[#64748B]">
            Try clearing your search query or switching back to All Levels.
          </p>
          <Button
            variant="outline"
            size="sm"
            className="mt-4"
            onClick={() => {
              setSelectedLevel("ALL");
              setSearchQuery("");
              setOnlyBookmarked(false);
            }}
          >
            Reset Filters
          </Button>
        </Card>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredLessons.map((lesson) => {
            const isCompleted = progress.completedLessonIds.includes(lesson.id);
            const isBookmarked = progress.bookmarkedLessonIds.includes(lesson.id);

            return (
              <Card
                key={lesson.id}
                className="flex flex-col justify-between transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <LevelBadge level={lesson.level} />
                      <span className="font-mono text-xs font-semibold text-[#64748B]">
                        Lesson {String(lesson.number).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {isCompleted && (
                        <Badge variant="green" className="gap-1">
                          <CheckCircle2 className="h-3 w-3" />
                          Done
                        </Badge>
                      )}
                      <button
                        type="button"
                        onClick={() => toggleLessonBookmark(lesson.id)}
                        aria-label={
                          isBookmarked ? "Remove bookmark" : "Bookmark lesson"
                        }
                        className="rounded-lg p-1.5 text-[#64748B] hover:bg-slate-100 hover:text-[#172554] cursor-pointer"
                      >
                        <Bookmark
                          className={`h-4 w-4 ${
                            isBookmarked
                              ? "fill-[#DC3545] text-[#DC3545]"
                              : ""
                          }`}
                        />
                      </button>
                    </div>
                  </div>
                  <p className="pt-2 text-xs font-semibold uppercase tracking-wider text-[#DC3545]">
                    {lesson.topic}
                  </p>
                  <CardTitle className="text-lg leading-snug">
                    {lesson.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="flex flex-1 flex-col justify-between space-y-4">
                  <p className="text-sm leading-relaxed text-[#64748B]">
                    {lesson.intro}
                  </p>

                  <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#64748B]">
                      <Clock className="h-3.5 w-3.5" />
                      {lesson.estimatedMinutes} min
                    </span>
                    <Button asChild size="sm" variant={isCompleted ? "outline" : "default"}>
                      <Link href={`/learn/${lesson.id}`}>
                        {isCompleted ? "Review Lesson" : "Start Lesson"}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </Button>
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
