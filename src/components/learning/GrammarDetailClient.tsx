"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { GrammarTopic } from "@/types";
import { ALL_QUIZZES } from "@/data/quizzes";
import { useProgress } from "@/hooks/use-progress";
import { LevelBadge } from "@/components/shared/LevelBadge";
import { SpeakButton } from "@/components/shared/SpeakButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function GrammarDetailClient({ topic }: { topic: GrammarTopic }) {
  const { progress, toggleGrammarComplete, toggleGrammarBookmark } =
    useProgress();
  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<number, string>
  >({});

  const isCompleted = progress.completedGrammarIds.includes(topic.id);
  const isBookmarked = progress.bookmarkedGrammarIds.includes(topic.id);
  const relatedQuizzes = ALL_QUIZZES.filter((q) =>
    topic.relatedQuizIds.includes(q.id)
  );

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/grammar"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#64748B] hover:text-[#172554]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Grammar Guides
        </Link>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => toggleGrammarBookmark(topic.id)}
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
            onClick={() => toggleGrammarComplete(topic.id, topic.title)}
          >
            <CheckCircle2 className="h-4 w-4" />
            {isCompleted ? "Mastered" : "Mark as Mastered"}
          </Button>
        </div>
      </div>

      <Card className="border-t-4 border-t-[#172554]">
        <CardHeader className="space-y-3">
          <div className="flex items-center gap-2">
            <LevelBadge level={topic.level} />
            <Badge variant="outline">{topic.difficulty}</Badge>
          </div>
          <h1 className="font-heading text-2xl font-extrabold text-[#172554] sm:text-3xl">
            {topic.title}
          </h1>
          <p className="text-base text-[#64748B]">{topic.summary}</p>
        </CardHeader>
      </Card>

      {/* Explanation */}
      <Card>
        <CardHeader>
          <CardTitle>How It Works</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {topic.explanation.map((p, idx) => (
            <p key={idx} className="text-sm leading-7 text-[#172554]/90 sm:text-base">
              {p}
            </p>
          ))}
        </CardContent>
      </Card>

      {/* Grammar Tables */}
      {topic.tables.map((table, tIdx) => (
        <Card key={tIdx}>
          <CardHeader>
            <CardTitle className="text-base">{table.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full min-w-[480px] border-collapse text-left text-sm">
                <thead className="bg-[#EFF6FF] text-xs font-bold uppercase tracking-wider text-[#172554]">
                  <tr>
                    {table.headers.map((h, hIdx) => (
                      <th key={hIdx} className="px-4 py-3">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {table.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-slate-50/70">
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-4 py-3 ${
                            cIdx === 0
                              ? "font-semibold text-[#172554]"
                              : "text-[#172554]/90"
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      ))}

      {/* Examples */}
      <Card>
        <CardHeader>
          <CardTitle>Examples in Context</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {topic.examples.map((ex, idx) => (
            <div
              key={idx}
              className="flex flex-col gap-2 rounded-2xl border border-slate-200/80 bg-[#FFFDF7] p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-bold text-[#172554]">{ex.german}</p>
                <p className="text-sm text-[#64748B]">{ex.english}</p>
                {ex.highlight && (
                  <p className="mt-1 text-xs font-semibold text-[#DC3545]">
                    Focus: {ex.highlight}
                  </p>
                )}
              </div>
              <SpeakButton text={ex.german} label="Listen" className="self-start sm:self-center" />
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Common Mistakes */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-[#DC3545]" />
            Common Mistakes
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {topic.commonMistakes.map((m, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-sm"
            >
              <p className="font-semibold text-red-600 line-through">
                {m.wrong}
              </p>
              <p className="mt-0.5 font-bold text-emerald-700">{m.right}</p>
              <p className="mt-1 text-xs text-[#64748B]">{m.explanation}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Interactive Practice Check */}
      <Card>
        <CardHeader>
          <CardTitle>Check Your Understanding</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          {topic.practiceExercises.map((ex, idx) => {
            const chosen = selectedAnswers[idx];
            const isCorrect = chosen === ex.answer;
            return (
              <div
                key={idx}
                className="space-y-3 rounded-2xl border border-slate-200 bg-[#FFFDF7] p-4"
              >
                <p className="text-sm font-bold text-[#172554]">
                  {idx + 1}. {ex.question}
                </p>
                <div className="flex flex-wrap gap-2">
                  {ex.options.map((opt) => {
                    const pickedThis = chosen === opt;
                    let cls =
                      "border-slate-200 bg-white text-[#172554] hover:bg-slate-50";
                    if (chosen) {
                      if (opt === ex.answer) {
                        cls =
                          "border-emerald-500 bg-[#DCFCE7] text-emerald-900";
                      } else if (pickedThis) {
                        cls = "border-red-400 bg-[#FEE2E2] text-red-900";
                      }
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          setSelectedAnswers((prev) => ({
                            ...prev,
                            [idx]: opt,
                          }))
                        }
                        className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {chosen && (
                  <div
                    className={`flex items-start gap-2 rounded-xl p-3 text-xs ${
                      isCorrect
                        ? "bg-[#DCFCE7] text-emerald-900"
                        : "bg-[#FEE2E2] text-red-900"
                    }`}
                  >
                    {isCorrect ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    ) : (
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    )}
                    <div>
                      <p className="font-bold">
                        {isCorrect
                          ? "Correct!"
                          : `Correct answer: ${ex.answer}`}
                      </p>
                      <p className="mt-0.5">{ex.explanation}</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* Related Quizzes */}
      {relatedQuizzes.length > 0 && (
        <Card className="border-[#DC3545]/30 bg-[#FFFDF7]">
          <CardHeader>
            <CardTitle>Related Quizzes</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-2">
            {relatedQuizzes.map((quiz) => (
              <Link
                key={quiz.id}
                href={`/quizzes/${quiz.id}`}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 hover:border-[#DC3545]"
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
    </div>
  );
}
