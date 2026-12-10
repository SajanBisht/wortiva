"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Clock,
  Eye,
  Lightbulb,
} from "lucide-react";
import { Lesson } from "@/types";
import { ALL_QUIZZES } from "@/data/quizzes";
import { useProgress } from "@/hooks/use-progress";
import { LevelBadge } from "@/components/shared/LevelBadge";
import { SpeakButton } from "@/components/shared/SpeakButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function LessonDetailClient({
  lesson,
  prevLessonId,
  nextLessonId,
}: {
  lesson: Lesson;
  prevLessonId?: string;
  nextLessonId?: string;
}) {
  const {
    progress,
    toggleLessonComplete,
    toggleLessonBookmark,
  } = useProgress();
  const [revealedExercises, setRevealedExercises] = useState<
    Record<number, boolean>
  >({});

  const isCompleted = progress.completedLessonIds.includes(lesson.id);
  const isBookmarked = progress.bookmarkedLessonIds.includes(lesson.id);

  const relatedQuizzes = ALL_QUIZZES.filter((q) =>
    lesson.relatedQuizIds.includes(q.id)
  );

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      {/* Top breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/learn"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#64748B] hover:text-[#172554]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to All Lessons
        </Link>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => toggleLessonBookmark(lesson.id)}
          >
            <Bookmark
              className={`h-4 w-4 ${
                isBookmarked ? "fill-[#DC3545] text-[#DC3545]" : ""
              }`}
            />
            {isBookmarked ? "Bookmarked" : "Bookmark"}
          </Button>
          <Button
            variant={isCompleted ? "success" : "navy"}
            size="sm"
            onClick={() => toggleLessonComplete(lesson.id, lesson.title)}
          >
            <CheckCircle2 className="h-4 w-4" />
            {isCompleted ? "Completed" : "Mark as Completed"}
          </Button>
        </div>
      </div>

      {/* Lesson Hero */}
      <Card className="border-t-4 border-t-[#172554]">
        <CardHeader className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <LevelBadge level={lesson.level} />
            <Badge variant="blue">Lesson {lesson.number}</Badge>
            <Badge variant="outline">{lesson.topic}</Badge>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#64748B]">
              <Clock className="h-3.5 w-3.5" />
              {lesson.estimatedMinutes} min read
            </span>
          </div>
          <h1 className="font-heading text-2xl font-extrabold text-[#172554] sm:text-3xl">
            {lesson.title}
          </h1>
          <p className="text-base leading-relaxed text-[#64748B]">
            {lesson.intro}
          </p>
        </CardHeader>
      </Card>

      {/* Core Explanation */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-[#DC3545]" />
            Explanation
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {lesson.explanation.map((paragraph, idx) => (
            <p key={idx} className="text-sm leading-7 text-[#172554]/90 sm:text-base">
              {paragraph}
            </p>
          ))}
        </CardContent>
      </Card>

      {/* German Examples */}
      <Card>
        <CardHeader>
          <CardTitle>German Examples</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {lesson.examples.map((ex, idx) => (
            <div
              key={idx}
              className="flex flex-col gap-2 rounded-2xl border border-slate-200/80 bg-[#FFFDF7] p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="space-y-1">
                <p className="text-base font-bold text-[#172554]">
                  {ex.german}
                </p>
                <p className="text-sm text-[#64748B]">{ex.english}</p>
                {ex.note && (
                  <p className="text-xs font-semibold text-[#DC3545]">
                    Note: {ex.note}
                  </p>
                )}
              </div>
              <SpeakButton text={ex.german} label="Listen" className="self-start sm:self-center" />
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Key Vocabulary */}
      <Card>
        <CardHeader>
          <CardTitle>Lesson Vocabulary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2">
            {lesson.vocabulary.map((v, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-white p-3.5"
              >
                <div>
                  <p className="text-sm font-bold text-[#172554]">
                    {v.article ? (
                      <span className="mr-1.5 text-xs font-semibold text-[#DC3545]">
                        {v.article}
                      </span>
                    ) : null}
                    {v.german}
                  </p>
                  <p className="text-xs text-[#64748B]">
                    {v.english}
                    {v.plural ? ` • pl. ${v.plural}` : ""}
                  </p>
                </div>
                <SpeakButton
                  text={v.article && !v.article.includes("pl.") ? `${v.article} ${v.german}` : v.german}
                />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Grammar Rules & Common Mistakes */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Lightbulb className="h-4 w-4 text-amber-500" />
              Important Grammar Rules
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {lesson.grammarRules.map((rule, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#172554]/90"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#172554]" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <AlertCircle className="h-4 w-4 text-[#DC3545]" />
              Common Mistakes to Avoid
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {lesson.commonMistakes.map((m, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 text-sm"
              >
                <p className="font-semibold text-red-600 line-through">
                  {m.wrong}
                </p>
                <p className="mt-0.5 font-bold text-emerald-700">{m.right}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                  {m.why}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Practice Exercises */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Practice Exercises</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {lesson.practiceExercises.map((ex, idx) => {
            const shown = Boolean(revealedExercises[idx]);
            return (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 bg-[#FFFDF7] p-4"
              >
                <p className="text-sm font-semibold text-[#172554]">
                  {idx + 1}. {ex.prompt}
                </p>
                <p className="mt-1 text-xs text-[#64748B]">Hint: {ex.hint}</p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      setRevealedExercises((prev) => ({
                        ...prev,
                        [idx]: !prev[idx],
                      }))
                    }
                  >
                    <Eye className="h-3.5 w-3.5" />
                    {shown ? "Hide Answer" : "Show Answer"}
                  </Button>
                  {shown && (
                    <span className="rounded-lg bg-[#DCFCE7] px-3 py-1 text-xs font-bold text-emerald-800">
                      {ex.answer}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* Related Quizzes */}
      {relatedQuizzes.length > 0 && (
        <Card className="border-[#DC3545]/30 bg-[#FFFDF7]">
          <CardHeader>
            <CardTitle>Test Yourself With Related Quizzes</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-2">
            {relatedQuizzes.map((quiz) => (
              <Link
                key={quiz.id}
                href={`/quizzes/${quiz.id}`}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-[#DC3545]"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <LevelBadge level={quiz.level} />
                    <span className="text-xs font-semibold text-[#64748B]">
                      Quiz {String(quiz.number).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-bold text-[#172554]">
                    {quiz.title}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 text-[#DC3545]" />
              </Link>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Bottom Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-6">
        {prevLessonId ? (
          <Button asChild variant="outline">
            <Link href={`/learn/${prevLessonId}`}>
              <ArrowLeft className="h-4 w-4" />
              Previous Lesson
            </Link>
          </Button>
        ) : (
          <div />
        )}

        <Button
          variant={isCompleted ? "outline" : "default"}
          onClick={() => toggleLessonComplete(lesson.id, lesson.title)}
        >
          <CheckCircle2 className="h-4 w-4" />
          {isCompleted ? "Completed ✓" : "Complete Lesson"}
        </Button>

        {nextLessonId ? (
          <Button asChild variant="navy">
            <Link href={`/learn/${nextLessonId}`}>
              Next Lesson
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        ) : (
          <Button asChild variant="navy">
            <Link href="/quizzes">
              Explore All Quizzes
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        )}
      </div>
    </div>
  );
}
