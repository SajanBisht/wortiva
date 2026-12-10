"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  GraduationCap,
  Search,
  Table2,
} from "lucide-react";
import { ALL_GRAMMAR_TOPICS } from "@/data/grammar";
import { CEFRLevel } from "@/types";
import { useProgress } from "@/hooks/use-progress";
import { LevelBadge } from "@/components/shared/LevelBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const LEVELS: ("ALL" | CEFRLevel)[] = ["ALL", "A1", "A2", "B1", "B2"];

export default function GrammarPage() {
  const [selectedLevel, setSelectedLevel] = useState<"ALL" | CEFRLevel>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const { progress, toggleGrammarBookmark } = useProgress();

  const filtered = useMemo(() => {
    return ALL_GRAMMAR_TOPICS.filter((topic) => {
      if (selectedLevel !== "ALL" && topic.level !== selectedLevel) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          topic.title.toLowerCase().includes(q) ||
          topic.summary.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [selectedLevel, searchQuery]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div className="space-y-1.5">
          <Badge variant="green">Reference Tables & Rules</Badge>
          <h1 className="font-heading text-3xl font-extrabold text-[#172554]">
            German Grammar Guides
          </h1>
          <p className="max-w-2xl text-sm text-[#64748B]">
            Master German declensions, verb conjugations, cases, prepositions,
            and sentence syntax with side-by-side reference tables and instant
            mini-drills.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-[#FFFDF7] px-5 py-3.5 text-center">
          <p className="font-heading text-2xl font-extrabold text-[#172554]">
            {progress.completedGrammarIds.length}/{ALL_GRAMMAR_TOPICS.length}
          </p>
          <p className="text-xs font-semibold text-[#64748B]">
            Topics Mastered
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
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search grammar topics..."
            className="h-10 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 text-sm text-[#172554] placeholder:text-slate-400 focus:border-[#172554] focus:outline-none"
          />
        </div>
      </div>

      {/* Grammar Topics Grid */}
      <div className="grid gap-5 md:grid-cols-2">
        {filtered.map((topic) => {
          const isCompleted = progress.completedGrammarIds.includes(topic.id);
          const isBookmarked = progress.bookmarkedGrammarIds.includes(topic.id);

          return (
            <Card
              key={topic.id}
              className="flex flex-col justify-between transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <LevelBadge level={topic.level} />
                    <Badge variant="outline">{topic.difficulty}</Badge>
                    {topic.tables.length > 0 && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#64748B]">
                        <Table2 className="h-3.5 w-3.5" />
                        {topic.tables.length}{" "}
                        {topic.tables.length === 1 ? "table" : "tables"}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    {isCompleted && (
                      <Badge variant="green" className="gap-1">
                        <CheckCircle2 className="h-3 w-3" />
                        Mastered
                      </Badge>
                    )}
                    <button
                      type="button"
                      onClick={() => toggleGrammarBookmark(topic.id)}
                      aria-label="Bookmark grammar topic"
                      className="rounded-lg p-1.5 text-[#64748B] hover:bg-slate-100 cursor-pointer"
                    >
                      <Bookmark
                        className={`h-4 w-4 ${
                          isBookmarked ? "fill-[#DC3545] text-[#DC3545]" : ""
                        }`}
                      />
                    </button>
                  </div>
                </div>
                <CardTitle className="pt-2 flex items-start gap-2 text-lg">
                  <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-[#DC3545]" />
                  <span>{topic.title}</span>
                </CardTitle>
              </CardHeader>

              <CardContent className="flex flex-1 flex-col justify-between space-y-4">
                <p className="text-sm leading-relaxed text-[#64748B]">
                  {topic.summary}
                </p>
                <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                  <span className="text-xs font-medium text-[#64748B]">
                    {topic.practiceExercises.length} interactive mini-checks
                  </span>
                  <Button asChild size="sm" variant="navy">
                    <Link href={`/grammar/${topic.id}`}>
                      Open Guide
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
