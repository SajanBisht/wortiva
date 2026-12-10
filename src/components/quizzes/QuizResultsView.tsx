"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Filter,
  RotateCcw,
  Trophy,
  XCircle,
} from "lucide-react";
import { Quiz, QuizAttempt } from "@/types";
import { getPerformanceMessage } from "@/lib/scoring";
import { LevelBadge } from "@/components/shared/LevelBadge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}m ${String(s).padStart(2, "0")}s`;
}

export function QuizResultsView({
  quiz,
  attempt,
  nextQuiz,
  nextQuizUnlocked,
  onRetry,
}: {
  quiz: Quiz;
  attempt: QuizAttempt;
  nextQuiz?: Quiz;
  nextQuizUnlocked: boolean;
  onRetry: () => void;
}) {
  const [onlyMistakes, setOnlyMistakes] = useState(false);
  const reviewRef = useRef<HTMLDivElement>(null);

  const performanceMessage = getPerformanceMessage(
    attempt.accuracy,
    attempt.passed
  );

  const itemsToReview = quiz.questions
    .map((q, index) => ({
      question: q,
      index,
      evaluation: attempt.evaluations.find((e) => e.questionId === q.id),
    }))
    .filter((item) =>
      onlyMistakes ? !(item.evaluation?.isCorrect ?? false) : true
    );

  const handleReviewMistakesClick = () => {
    setOnlyMistakes(true);
    reviewRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="mx-auto max-w-4xl space-y-8"
    >
      {/* Result Hero Card */}
      <Card
        className={`border-t-4 ${
          attempt.passed ? "border-t-emerald-600" : "border-t-[#DC3545]"
        }`}
      >
        <CardContent className="space-y-6 pt-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <LevelBadge level={quiz.level} />
                <Badge variant="outline">
                  Quiz {String(quiz.number).padStart(2, "0")}
                </Badge>
                <Badge variant={attempt.passed ? "green" : "red"}>
                  {attempt.passed ? "Result: Passed" : "Result: Needs 70%"}
                </Badge>
              </div>
              <h1 className="font-heading text-2xl font-extrabold text-[#172554] sm:text-3xl">
                {attempt.passed ? "Congratulations!" : "Keep Practicing!"}
              </h1>
              <p className="text-sm font-medium text-[#64748B]">
                {performanceMessage}
              </p>
            </div>

            <div
              className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl ${
                attempt.passed
                  ? "bg-[#DCFCE7] text-emerald-700"
                  : "bg-[#FEE2E2] text-[#DC3545]"
              }`}
            >
              <Trophy className="h-10 w-10" />
            </div>
          </div>

          {/* Score Breakdown Grid */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            <div className="rounded-2xl border border-slate-200 bg-[#FFFDF7] p-4">
              <p className="text-xs font-semibold text-[#64748B]">Final Score</p>
              <p className="mt-1 font-heading text-2xl font-extrabold text-[#172554]">
                {attempt.score}/{attempt.totalQuestions}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#FFFDF7] p-4">
              <p className="text-xs font-semibold text-[#64748B]">Accuracy</p>
              <p className="mt-1 font-heading text-2xl font-extrabold text-[#172554]">
                {attempt.accuracy}%
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-200 bg-[#DCFCE7]/50 p-4">
              <p className="text-xs font-semibold text-emerald-800">Correct</p>
              <p className="mt-1 font-heading text-2xl font-extrabold text-emerald-800">
                {attempt.correctAnswers}
              </p>
            </div>

            <div className="rounded-2xl border border-red-200 bg-[#FEE2E2]/50 p-4">
              <p className="text-xs font-semibold text-[#DC3545]">Incorrect</p>
              <p className="mt-1 font-heading text-2xl font-extrabold text-[#DC3545]">
                {attempt.incorrectAnswers}
              </p>
            </div>

            <div className="col-span-2 rounded-2xl border border-slate-200 bg-[#FFFDF7] p-4 sm:col-span-1">
              <p className="flex items-center gap-1 text-xs font-semibold text-[#64748B]">
                <Clock className="h-3.5 w-3.5" />
                Time Taken
              </p>
              <p className="mt-1 font-heading text-xl font-extrabold text-[#172554]">
                {formatDuration(attempt.durationSeconds)}
              </p>
            </div>
          </div>

          {/* Top Action Bar */}
          <div className="flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
            <Button type="button" variant="outline" onClick={onRetry}>
              <RotateCcw className="h-4 w-4" />
              Retry Quiz
            </Button>

            {attempt.incorrectAnswers > 0 && (
              <Button
                type="button"
                variant="secondary"
                onClick={handleReviewMistakesClick}
              >
                <Filter className="h-4 w-4" />
                Review Mistakes ({attempt.incorrectAnswers})
              </Button>
            )}

            {nextQuiz && nextQuizUnlocked && (
              <Button asChild>
                <Link href={`/quizzes/${nextQuiz.id}`}>
                  Next Quiz: #{String(nextQuiz.number).padStart(2, "0")}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            )}

            <Button asChild variant="ghost">
              <Link href="/quizzes">
                <ArrowLeft className="h-4 w-4" />
                Back to Quizzes
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Detailed Question-by-Question Review */}
      <div ref={reviewRef} className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-heading text-xl font-extrabold text-[#172554]">
            Answer Review
          </h2>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setOnlyMistakes(false)}
              className={`rounded-xl border px-3.5 py-1.5 text-xs font-bold cursor-pointer ${
                !onlyMistakes
                  ? "border-[#172554] bg-[#172554] text-white"
                  : "border-slate-200 bg-white text-[#64748B]"
              }`}
            >
              All Questions ({quiz.questions.length})
            </button>
            <button
              type="button"
              onClick={() => setOnlyMistakes(true)}
              className={`rounded-xl border px-3.5 py-1.5 text-xs font-bold cursor-pointer ${
                onlyMistakes
                  ? "border-[#DC3545] bg-[#DC3545] text-white"
                  : "border-slate-200 bg-white text-[#64748B]"
              }`}
            >
              Mistakes Only ({attempt.incorrectAnswers})
            </button>
          </div>
        </div>

        {itemsToReview.length === 0 ? (
          <Card className="p-8 text-center">
            <p className="font-heading text-base font-bold text-emerald-700">
              No mistakes to review — perfect score!
            </p>
          </Card>
        ) : (
          <div className="space-y-3">
            {itemsToReview.map(({ question, index, evaluation }) => {
              const isCorrect = evaluation?.isCorrect ?? false;
              return (
                <Card
                  key={question.id}
                  className={`border-l-4 ${
                    isCorrect ? "border-l-emerald-500" : "border-l-[#DC3545]"
                  }`}
                >
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                        Question {index + 1} • {question.type.replace("-", " ")}
                      </span>
                      <Badge variant={isCorrect ? "green" : "red"} className="gap-1">
                        {isCorrect ? (
                          <CheckCircle2 className="h-3 w-3" />
                        ) : (
                          <XCircle className="h-3 w-3" />
                        )}
                        {isCorrect
                          ? "Correct"
                          : evaluation?.isSkipped
                          ? "Skipped"
                          : "Incorrect"}
                      </Badge>
                    </div>
                    <CardTitle className="pt-1 text-base">
                      {question.prompt}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <div className="grid gap-2 sm:grid-cols-2">
                      <div className="rounded-xl bg-slate-50 px-3.5 py-2.5">
                        <span className="text-xs font-semibold text-[#64748B]">
                          Your answer:
                        </span>
                        <p
                          className={`font-bold ${
                            isCorrect ? "text-emerald-700" : "text-[#DC3545]"
                          }`}
                        >
                          {evaluation?.userAnswer || "—"}
                        </p>
                      </div>
                      <div className="rounded-xl bg-[#DCFCE7]/50 px-3.5 py-2.5">
                        <span className="text-xs font-semibold text-emerald-800">
                          Correct answer:
                        </span>
                        <p className="font-bold text-emerald-900">
                          {evaluation?.correctAnswer ?? question.correctAnswer}
                        </p>
                      </div>
                    </div>

                    <div className="rounded-xl border border-slate-100 bg-[#FFFDF7] px-3.5 py-2.5 text-xs leading-relaxed text-[#172554]/90">
                      <span className="font-bold">Explanation: </span>
                      {question.explanation}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>

      {/* Bottom Repeat Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-6">
        <Button asChild variant="outline">
          <Link href="/quizzes">
            <ArrowLeft className="h-4 w-4" />
            Back to Quizzes
          </Link>
        </Button>

        <div className="flex flex-wrap items-center gap-2">
          <Button type="button" variant="outline" onClick={onRetry}>
            <RotateCcw className="h-4 w-4" />
            Retry Quiz
          </Button>
          {nextQuiz && nextQuizUnlocked && (
            <Button asChild>
              <Link href={`/quizzes/${nextQuiz.id}`}>
                Next Quiz
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
