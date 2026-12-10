"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Flame,
  Languages,
  LineChart,
  Target,
  TrendingUp,
  Trophy,
} from "lucide-react";
import { useProgress } from "@/hooks/use-progress";
import { ALL_QUIZZES, QUIZ_CATEGORIES } from "@/data/quizzes";
import { ALL_LESSONS } from "@/data/lessons";
import { ALL_VOCABULARY } from "@/data/vocabulary";
import { ALL_GRAMMAR_TOPICS } from "@/data/grammar";
import {
  computeAchievements,
  getLevelBreakdown,
  isQuizPassed,
  isQuizUnlocked,
} from "@/lib/scoring";
import { CEFRLevel } from "@/types";
import { LevelBadge } from "@/components/shared/LevelBadge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function ProgressPage() {
  const { progress } = useProgress();

  const totalAttempts = progress.attempts.length;
  const passedQuizzes = ALL_QUIZZES.filter((q) =>
    isQuizPassed(progress.attempts, q.id)
  ).length;
  const averageScore =
    totalAttempts > 0
      ? Math.round(
          progress.attempts.reduce((s, a) => s + a.accuracy, 0) / totalAttempts
        )
      : 0;
  const highestScore =
    totalAttempts > 0
      ? Math.max(...progress.attempts.map((a) => a.accuracy))
      : 0;

  const totalCurriculumItems =
    ALL_QUIZZES.length + ALL_LESSONS.length + ALL_GRAMMAR_TOPICS.length;
  const completedCurriculumItems =
    passedQuizzes +
    progress.completedLessonIds.length +
    progress.completedGrammarIds.length;
  const overallCompletion =
    totalCurriculumItems > 0
      ? Math.round((completedCurriculumItems / totalCurriculumItems) * 100)
      : 0;

  const levelBreakdown = getLevelBreakdown(ALL_QUIZZES, progress.attempts);
  const achievements = computeAchievements(progress, ALL_QUIZZES.length);

  // Category performance
  const categoryStats = QUIZ_CATEGORIES.map((category) => {
    const catAttempts = progress.attempts.filter(
      (a) => a.category === category
    );
    const avg =
      catAttempts.length > 0
        ? Math.round(
            catAttempts.reduce((sum, a) => sum + a.accuracy, 0) /
              catAttempts.length
          )
        : null;
    const totalInCat = ALL_QUIZZES.filter((q) => q.category === category).length;
    const passedInCat = ALL_QUIZZES.filter(
      (q) => q.category === category && isQuizPassed(progress.attempts, q.id)
    ).length;

    return {
      category,
      attemptsCount: catAttempts.length,
      averageAccuracy: avg,
      totalInCat,
      passedInCat,
    };
  });

  // Identify weakest attempted category (below 80% or lowest average)
  const weakestCategory = [...categoryStats]
    .filter((c) => c.averageAccuracy !== null)
    .sort((a, b) => (a.averageAccuracy ?? 100) - (b.averageAccuracy ?? 100))[0];

  const recommendedQuiz =
    (weakestCategory &&
      ALL_QUIZZES.find(
        (q) =>
          q.category === weakestCategory.category &&
          !isQuizPassed(progress.attempts, q.id) &&
          isQuizUnlocked(
            q,
            ALL_QUIZZES,
            progress.attempts,
            progress.settings.unrestrictedMode
          )
      )) ||
    ALL_QUIZZES.find(
      (q) =>
        !isQuizPassed(progress.attempts, q.id) &&
        isQuizUnlocked(
          q,
          ALL_QUIZZES,
          progress.attempts,
          progress.settings.unrestrictedMode
        )
    ) ||
    ALL_QUIZZES[0];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div className="space-y-1.5">
          <Badge variant="blue">Personal Analytics • Saved Locally</Badge>
          <h1 className="font-heading text-3xl font-extrabold text-[#172554]">
            Your Learning Progress
          </h1>
          <p className="max-w-2xl text-sm text-[#64748B]">
            Track quiz accuracy across CEFR levels, inspect weakest categories,
            unlock achievement badges, and review past attempts.
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-[#FFFDF7] px-5 py-4">
          <LevelBadge level={progress.currentLevel} className="text-sm px-3 py-1" />
          <div>
            <p className="text-xs font-semibold text-[#64748B]">
              Overall Completion
            </p>
            <p className="font-heading text-2xl font-extrabold text-[#172554]">
              {overallCompletion}%
            </p>
          </div>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between text-xs font-semibold text-[#64748B]">
              <span>Quizzes Completed</span>
              <Trophy className="h-4 w-4 text-[#DC3545]" />
            </div>
            <p className="mt-2 font-heading text-3xl font-extrabold text-[#172554]">
              {passedQuizzes}
              <span className="text-base font-semibold text-[#64748B]">
                /{ALL_QUIZZES.length}
              </span>
            </p>
            <p className="mt-1 text-xs text-[#64748B]">
              {totalAttempts} total quiz{" "}
              {totalAttempts === 1 ? "attempt" : "attempts"}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between text-xs font-semibold text-[#64748B]">
              <span>Average / Highest Score</span>
              <TrendingUp className="h-4 w-4 text-emerald-600" />
            </div>
            <p className="mt-2 font-heading text-3xl font-extrabold text-[#172554]">
              {averageScore}%
              <span className="ml-2 text-sm font-semibold text-[#64748B]">
                (Best: {highestScore}%)
              </span>
            </p>
            <p className="mt-1 text-xs text-[#64748B]">
              70% required to pass & unlock next
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between text-xs font-semibold text-[#64748B]">
              <span>Lessons & Grammar</span>
              <BookOpen className="h-4 w-4 text-[#172554]" />
            </div>
            <p className="mt-2 font-heading text-3xl font-extrabold text-[#172554]">
              {progress.completedLessonIds.length}
              <span className="text-base font-semibold text-[#64748B]">
                /{ALL_LESSONS.length}
              </span>
            </p>
            <p className="mt-1 text-xs text-[#64748B]">
              {progress.completedGrammarIds.length}/{ALL_GRAMMAR_TOPICS.length}{" "}
              grammar guides mastered
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between text-xs font-semibold text-[#64748B]">
              <span>Streak & Vocabulary</span>
              <Flame className="h-4 w-4 text-amber-500" />
            </div>
            <p className="mt-2 font-heading text-3xl font-extrabold text-[#172554]">
              {progress.streakDays}{" "}
              <span className="text-base font-semibold text-[#64748B]">
                {progress.streakDays === 1 ? "day" : "days"}
              </span>
            </p>
            <p className="mt-1 flex items-center gap-1 text-xs text-[#64748B]">
              <Languages className="h-3.5 w-3.5" />
              {progress.learnedVocabIds.length}/{ALL_VOCABULARY.length} words
              learned
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts: Performance by CEFR Level + Performance by Category */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <LineChart className="h-5 w-5 text-[#DC3545]" />
              Performance by CEFR Level
            </CardTitle>
            <CardDescription>
              Passed quizzes and average accuracy per proficiency band.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {(["A1", "A2", "B1", "B2"] as CEFRLevel[]).map((lvl) => {
              const s = levelBreakdown[lvl];
              const pct =
                s.total > 0 ? Math.round((s.passed / s.total) * 100) : 0;
              return (
                <div key={lvl} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <div className="flex items-center gap-2">
                      <LevelBadge level={lvl} />
                      <span className="text-[#172554]">
                        {s.passed}/{s.total} passed
                      </span>
                    </div>
                    <span className="text-[#64748B]">
                      {s.attempted > 0
                        ? `Avg ${s.averageAccuracy}%`
                        : "Not attempted"}
                    </span>
                  </div>
                  <Progress value={pct} />
                </div>
              );
            })}
          </CardContent>
        </Card>

        <Card className="lg:col-span-7">
          <CardHeader>
            <CardTitle className="text-lg">Performance by Category</CardTitle>
            <CardDescription>
              Accuracy and completion across exercise categories.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {categoryStats.map((stat) => (
              <div key={stat.category} className="space-y-1">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-[#172554]">{stat.category}</span>
                  <span className="text-[#64748B]">
                    {stat.passedInCat}/{stat.totalInCat} passed
                    {stat.averageAccuracy !== null
                      ? ` • Avg ${stat.averageAccuracy}%`
                      : " • No attempts yet"}
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      (stat.averageAccuracy ?? 0) >= 70
                        ? "bg-emerald-600"
                        : stat.averageAccuracy !== null
                        ? "bg-[#DC3545]"
                        : "bg-slate-200"
                    }`}
                    style={{
                      width: `${
                        stat.averageAccuracy !== null
                          ? Math.max(6, stat.averageAccuracy)
                          : 0
                      }%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Weakest Area & Recommended Practice */}
      <Card className="border-l-4 border-l-[#DC3545] bg-white">
        <CardContent className="flex flex-col gap-4 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4 text-[#DC3545]" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#DC3545]">
                Recommended Next Practice
              </span>
            </div>
            <h3 className="font-heading text-lg font-bold text-[#172554]">
              {weakestCategory && (weakestCategory.averageAccuracy ?? 100) < 85
                ? `Focus on ${weakestCategory.category} (Avg ${weakestCategory.averageAccuracy}%)`
                : `Next Up: Quiz ${String(recommendedQuiz.number).padStart(2, "0")} — ${recommendedQuiz.title}`}
            </h3>
            <p className="text-sm text-[#64748B]">
              {recommendedQuiz.description}
            </p>
          </div>
          <Button asChild className="shrink-0">
            <Link href={`/quizzes/${recommendedQuiz.id}`}>
              Practice Now
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </CardContent>
      </Card>

      {/* Achievement Badges */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="h-5 w-5 text-amber-500" />
            Achievement Badges
          </CardTitle>
          <CardDescription>
            Earn milestones as you pass quizzes, learn vocabulary, and complete
            lessons.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {achievements.map((badge) => (
              <div
                key={badge.id}
                className={`flex items-start gap-3 rounded-2xl border p-4 ${
                  badge.unlocked
                    ? "border-emerald-200 bg-[#DCFCE7]/40"
                    : "border-slate-200 bg-slate-50/70 opacity-75"
                }`}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    badge.unlocked
                      ? "bg-emerald-600 text-white"
                      : "bg-slate-200 text-slate-500"
                  }`}
                >
                  {badge.unlocked ? (
                    <CheckCircle2 className="h-5 w-5" />
                  ) : (
                    <Award className="h-5 w-5" />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="font-heading text-sm font-bold text-[#172554]">
                    {badge.title}
                  </p>
                  <p className="text-xs text-[#64748B]">{badge.description}</p>
                  <p className="mt-1 text-[11px] font-semibold text-[#172554]">
                    {badge.progressLabel}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Quiz History */}
      <Card>
        <CardHeader>
          <CardTitle>Quiz History</CardTitle>
          <CardDescription>
            Every completed quiz attempt saved in your browser.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {progress.attempts.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-[#FFFDF7] p-8 text-center">
              <p className="font-heading text-base font-bold text-[#172554]">
                No quiz attempts yet
              </p>
              <p className="mt-1 text-sm text-[#64748B]">
                Start with Quiz 01 (German Greetings) to see your scores and
                history here.
              </p>
              <Button asChild size="sm" className="mt-4">
                <Link href="/quizzes/quiz-01">Start Quiz 01</Link>
              </Button>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead className="bg-[#EFF6FF] text-xs font-bold uppercase tracking-wider text-[#172554]">
                  <tr>
                    <th className="px-4 py-3">Quiz</th>
                    <th className="px-4 py-3">Level</th>
                    <th className="px-4 py-3">Score</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Date</th>
                    <th className="px-4 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {progress.attempts.slice(0, 20).map((att) => (
                    <tr key={att.id} className="hover:bg-slate-50/70">
                      <td className="px-4 py-3 font-semibold text-[#172554]">
                        {att.quizTitle}
                        <span className="ml-2 text-xs font-normal text-[#64748B]">
                          #{att.attemptNumber}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <LevelBadge level={att.level} />
                      </td>
                      <td className="px-4 py-3 font-semibold text-[#172554]">
                        {att.score}/{att.totalQuestions} ({att.accuracy}%)
                      </td>
                      <td className="px-4 py-3">
                        <Badge variant={att.passed ? "green" : "red"}>
                          {att.passed ? "Passed" : "Needs 70%"}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 text-xs text-[#64748B]">
                        {new Date(att.completedAt).toLocaleString()}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <Button asChild variant="outline" size="sm">
                          <Link href={`/quizzes/${att.quizId}`}>Retry</Link>
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
