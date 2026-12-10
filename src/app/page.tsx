"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Flame,
  GraduationCap,
  Headphones,
  Languages,
  Layers,
  Lock,
  Puzzle,
  Sparkles,
  Target,
  Trophy,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { LevelBadge } from "@/components/shared/LevelBadge";
import { useProgress } from "@/hooks/use-progress";
import { ALL_QUIZZES, QUIZ_CATEGORIES } from "@/data/quizzes";
import { ALL_LESSONS } from "@/data/lessons";
import { ALL_VOCABULARY } from "@/data/vocabulary";
import { getLevelBreakdown, isQuizPassed, isQuizUnlocked } from "@/lib/scoring";
import { CEFRLevel } from "@/types";

const SKILL_CARDS = [
  {
    title: "Vocabulary",
    description: "180+ words across 15 everyday topics with flashcards and audio.",
    href: "/vocabulary",
    icon: Languages,
    accent: "bg-[#EFF6FF] text-[#172554]",
  },
  {
    title: "Grammar",
    description: "Clear declension tables, conjugation charts, and common mistakes.",
    href: "/grammar",
    icon: GraduationCap,
    accent: "bg-[#DCFCE7] text-emerald-800",
  },
  {
    title: "Reading",
    description: "CEFR-graded German passages with comprehension questions.",
    href: "/quizzes?category=Reading",
    icon: BookOpen,
    accent: "bg-[#FEF3C7] text-amber-900",
  },
  {
    title: "Sentence Formation",
    description: "Interactive word-order builder for V2, inversion, and clauses.",
    href: "/quizzes?category=Sentence%20Formation",
    icon: Puzzle,
    accent: "bg-[#FEE2E2] text-[#DC3545]",
  },
  {
    title: "Listening",
    description: "Spoken German dialogue practice with instant audio playback.",
    href: "/quizzes/quiz-52",
    icon: Headphones,
    accent: "bg-[#EFF6FF] text-[#172554]",
  },
  {
    title: "Mixed Practice",
    description: "Combine vocabulary, cases, verbs, and translation in one quiz.",
    href: "/quizzes?category=Mixed%20Practice",
    icon: Layers,
    accent: "bg-slate-100 text-[#172554]",
  },
];

const LEVEL_INFO: {
  level: CEFRLevel;
  name: string;
  subtitle: string;
  topics: string;
}[] = [
  {
    level: "A1",
    name: "Beginner",
    subtitle: "Foundations & Everyday Basics",
    topics: "Alphabet, greetings, numbers, der/die/das, sein & haben, Nominative & Accusative.",
  },
  {
    level: "A2",
    name: "Elementary",
    subtitle: "Daily Routines & Past Tense",
    topics: "Dative case, modal & separable verbs, Perfekt, two-way prepositions, weil/dass/wenn.",
  },
  {
    level: "B1",
    name: "Intermediate",
    subtitle: "Independent Communication",
    topics: "Relative clauses, passive voice, Konjunktiv II, Genitive, connectors & formal emails.",
  },
  {
    level: "B2",
    name: "Upper Intermediate",
    subtitle: "Fluent & Nuanced German",
    topics: "Nominalization, participle attributes, idioms, advanced passive & complex reading.",
  },
];

export default function HomePage() {
  const { progress, setCurrentLevel } = useProgress();

  const passedQuizIds = new Set(
    progress.attempts.filter((a) => a.passed).map((a) => a.quizId)
  );
  const completedQuizzesCount = passedQuizIds.size;
  const totalCorrectAnswers = progress.attempts.reduce(
    (sum, a) => sum + a.correctAnswers,
    0
  );
  const totalSteps = ALL_QUIZZES.length + ALL_LESSONS.length;
  const completedSteps =
    completedQuizzesCount + progress.completedLessonIds.length;
  const overallProgress =
    totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0;

  // Recommended next lesson (prefer current level, fallback to first incomplete)
  const nextLesson =
    ALL_LESSONS.find(
      (l) =>
        l.level === progress.currentLevel &&
        !progress.completedLessonIds.includes(l.id)
    ) ??
    ALL_LESSONS.find((l) => !progress.completedLessonIds.includes(l.id)) ??
    ALL_LESSONS[0];

  // Recommended next unlocked & unpassed quiz
  const nextQuiz =
    ALL_QUIZZES.find(
      (q) =>
        !isQuizPassed(progress.attempts, q.id) &&
        isQuizUnlocked(
          q,
          ALL_QUIZZES,
          progress.attempts,
          progress.settings.unrestrictedMode
        )
    ) ?? ALL_QUIZZES[0];

  const levelBreakdown = getLevelBreakdown(ALL_QUIZZES, progress.attempts);

  return (
    <div className="space-y-10">
      {/* Hero + Welcome Banner */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-10"
      >
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-5 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-[#EFF6FF] px-3.5 py-1 text-xs font-semibold text-[#172554]">
              <Sparkles className="h-3.5 w-3.5 text-[#DC3545]" />
              CEFR A1–B2 • {ALL_LESSONS.length} Lessons • {ALL_QUIZZES.length}{" "}
              Quizzes • {ALL_VOCABULARY.length} Words
            </div>

            <h1 className="font-heading text-3xl font-extrabold tracking-tight text-[#172554] sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
              Your journey to German starts here.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#64748B] sm:text-lg">
              Learn German through structured lessons, interactive exercises and
              engaging quizzes.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button asChild size="lg">
                <Link href={`/learn/${nextLesson.id}`}>
                  Start Learning
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/quizzes">Explore Quizzes</Link>
              </Button>
            </div>
          </div>

          {/* Live Learner Snapshot */}
          <div className="rounded-2xl border border-slate-200/80 bg-[#FFFDF7] p-5 lg:col-span-5">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                  Welcome back to Wortiva
                </p>
                <p className="font-heading text-lg font-bold text-[#172554]">
                  Your Learning Snapshot
                </p>
              </div>
              <LevelBadge level={progress.currentLevel} />
            </div>

            <div className="space-y-3">
              <div>
                <div className="mb-1.5 flex items-center justify-between text-xs font-semibold">
                  <span className="text-[#64748B]">Overall Curriculum Progress</span>
                  <span className="text-[#172554]">{overallProgress}%</span>
                </div>
                <Progress value={overallProgress} />
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-2">
                <div className="rounded-xl border border-slate-200/80 bg-white p-3">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-[#64748B]">
                    <Flame className="h-3.5 w-3.5 text-amber-500" />
                    Daily Streak
                  </div>
                  <p className="mt-1 font-heading text-xl font-extrabold text-[#172554]">
                    {progress.streakDays}{" "}
                    <span className="text-xs font-semibold text-[#64748B]">
                      {progress.streakDays === 1 ? "day" : "days"}
                    </span>
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200/80 bg-white p-3">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-[#64748B]">
                    <Trophy className="h-3.5 w-3.5 text-[#DC3545]" />
                    Passed Quizzes
                  </div>
                  <p className="mt-1 font-heading text-xl font-extrabold text-[#172554]">
                    {completedQuizzesCount}
                    <span className="text-xs font-semibold text-[#64748B]">
                      /{ALL_QUIZZES.length}
                    </span>
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200/80 bg-white p-3">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-[#64748B]">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                    Correct Answers
                  </div>
                  <p className="mt-1 font-heading text-xl font-extrabold text-[#172554]">
                    {totalCorrectAnswers}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200/80 bg-white p-3">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-[#64748B]">
                    <Target className="h-3.5 w-3.5 text-[#172554]" />
                    Words Learned
                  </div>
                  <p className="mt-1 font-heading text-xl font-extrabold text-[#172554]">
                    {progress.learnedVocabIds.length}
                    <span className="text-xs font-semibold text-[#64748B]">
                      /{ALL_VOCABULARY.length}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Continue Your German Journey */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="font-heading text-2xl font-extrabold text-[#172554]">
              Continue Your German Journey
            </h2>
            <p className="text-sm text-[#64748B]">
              Pick up right where you left off with your next recommended lesson
              and quiz.
            </p>
          </div>
          <Link
            href="/progress"
            className="text-sm font-semibold text-[#DC3545] hover:underline"
          >
            View full progress →
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {/* Recommended Next Lesson */}
          <Card className="flex flex-col justify-between border-l-4 border-l-[#172554] transition-shadow hover:shadow-md">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <Badge variant="blue">Recommended Next Lesson</Badge>
                <LevelBadge level={nextLesson.level} />
              </div>
              <CardTitle className="pt-2 text-xl">
                Lesson {nextLesson.number}: {nextLesson.title}
              </CardTitle>
              <CardDescription>{nextLesson.intro}</CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-between border-t border-slate-100 pt-4">
              <span className="text-xs font-semibold text-[#64748B]">
                {nextLesson.topic} • ~{nextLesson.estimatedMinutes} min
              </span>
              <Button asChild variant="navy" size="sm">
                <Link href={`/learn/${nextLesson.id}`}>
                  Open Lesson
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          {/* Continue Learning / Next Quiz Card */}
          <Card className="flex flex-col justify-between border-l-4 border-l-[#DC3545] transition-shadow hover:shadow-md">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <Badge variant="red">Continue Learning Quiz</Badge>
                <div className="flex items-center gap-1.5">
                  <LevelBadge level={nextQuiz.level} />
                  <Badge variant="outline">{nextQuiz.category}</Badge>
                </div>
              </div>
              <CardTitle className="pt-2 text-xl">
                Quiz {String(nextQuiz.number).padStart(2, "0")} — {nextQuiz.title}
              </CardTitle>
              <CardDescription>{nextQuiz.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-between border-t border-slate-100 pt-4">
              <span className="text-xs font-semibold text-[#64748B]">
                {nextQuiz.questions.length} questions • Pass {nextQuiz.passingScore}%
              </span>
              <Button asChild size="sm">
                <Link href={`/quizzes/${nextQuiz.id}`}>
                  Start Quiz
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Practice Your Skills */}
      <section className="space-y-4">
        <div>
          <h2 className="font-heading text-2xl font-extrabold text-[#172554]">
            Practice Your Skills
          </h2>
          <p className="text-sm text-[#64748B]">
            Target a specific German skill area or jump straight into mixed
            assessments.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CARDS.map((skill) => {
            const Icon = skill.icon;
            return (
              <Link key={skill.title} href={skill.href} className="group">
                <Card className="h-full transition-all duration-150 group-hover:-translate-y-0.5 group-hover:border-slate-300 group-hover:shadow-md">
                  <CardHeader className="pb-3">
                    <div
                      className={`mb-2 inline-flex h-10 w-10 items-center justify-center rounded-xl ${skill.accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <CardTitle className="flex items-center justify-between text-base">
                      {skill.title}
                      <ArrowRight className="h-4 w-4 text-[#64748B] transition-transform group-hover:translate-x-0.5 group-hover:text-[#DC3545]" />
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-relaxed text-[#64748B]">
                      {skill.description}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Explore German Levels */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="font-heading text-2xl font-extrabold text-[#172554]">
              Explore German Levels
            </h2>
            <p className="text-sm text-[#64748B]">
              Follow the CEFR progression from A1 Beginner to B2 Upper
              Intermediate.
            </p>
          </div>
          <Link
            href="/learn"
            className="text-sm font-semibold text-[#DC3545] hover:underline"
          >
            Browse all {ALL_LESSONS.length} lessons →
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {LEVEL_INFO.map((item) => {
            const stats = levelBreakdown[item.level];
            const pct =
              stats.total > 0
                ? Math.round((stats.passed / stats.total) * 100)
                : 0;
            const isSelected = progress.currentLevel === item.level;

            return (
              <Card
                key={item.level}
                className={`flex flex-col justify-between transition-all ${
                  isSelected
                    ? "border-[#172554] ring-1 ring-[#172554]/15"
                    : ""
                }`}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <LevelBadge level={item.level} />
                    {isSelected ? (
                      <Badge variant="red">Active Focus</Badge>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setCurrentLevel(item.level)}
                        className="text-xs font-semibold text-[#64748B] hover:text-[#172554] cursor-pointer"
                      >
                        Set focus
                      </button>
                    )}
                  </div>
                  <CardTitle className="pt-2 text-lg">
                    {item.level} {item.name}
                  </CardTitle>
                  <CardDescription className="font-medium text-[#172554]/80">
                    {item.subtitle}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-xs leading-relaxed text-[#64748B]">
                    {item.topics}
                  </p>
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-[#64748B]">Quizzes Passed</span>
                      <span className="text-[#172554]">
                        {stats.passed}/{stats.total}
                      </span>
                    </div>
                    <Progress value={pct} />
                  </div>
                  <div className="flex gap-2 pt-1">
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="flex-1"
                    >
                      <Link href={`/learn?level=${item.level}`}>Lessons</Link>
                    </Button>
                    <Button asChild size="sm" className="flex-1">
                      <Link href={`/quizzes?level=${item.level}`}>Quizzes</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Future C1 & C2 levels */}
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            {
              level: "C1" as const,
              name: "Advanced",
              desc: "Academic discourse, nuanced argumentation & idiomatic fluency — Future Curriculum",
            },
            {
              level: "C2" as const,
              name: "Mastery",
              desc: "Near-native literary, legal & specialized German precision — Future Curriculum",
            },
          ].map((future) => (
            <div
              key={future.level}
              className="flex items-center justify-between gap-4 rounded-2xl border border-dashed border-slate-300 bg-white/70 px-5 py-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <LevelBadge level={future.level} />
                  <span className="font-heading text-sm font-bold text-[#172554]">
                    {future.level} {future.name}
                  </span>
                  <Badge variant="outline">Coming Future Level</Badge>
                </div>
                <p className="text-xs text-[#64748B]">{future.desc}</p>
              </div>
              <Lock className="h-4 w-4 shrink-0 text-slate-400" />
            </div>
          ))}
        </div>
      </section>

      {/* Quiz Categories & Recent Activity */}
      <section className="grid gap-6 lg:grid-cols-12">
        {/* Quiz Categories */}
        <Card className="lg:col-span-7">
          <CardHeader>
            <CardTitle>Quiz Categories</CardTitle>
            <CardDescription>
              Jump directly into any category across our {ALL_QUIZZES.length}{" "}
              structured quizzes.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {QUIZ_CATEGORIES.map((category) => {
                const count = ALL_QUIZZES.filter(
                  (q) => q.category === category
                ).length;
                return (
                  <Link
                    key={category}
                    href={`/quizzes?category=${encodeURIComponent(category)}`}
                    className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-[#FFFDF7] p-3.5 transition-colors hover:border-[#DC3545]/50 hover:bg-[#FEE2E2]/20"
                  >
                    <span className="text-sm font-bold text-[#172554]">
                      {category}
                    </span>
                    <span className="mt-1 text-xs font-medium text-[#64748B]">
                      {count} {count === 1 ? "quiz" : "quizzes"}
                    </span>
                  </Link>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="lg:col-span-5">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>
              Your latest completed quizzes, lessons, and learned words.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {progress.recentActivity.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-200 bg-[#FFFDF7] p-6 text-center">
                <p className="text-sm font-semibold text-[#172554]">
                  No activity recorded yet
                </p>
                <p className="mt-1 text-xs text-[#64748B]">
                  Complete Lesson 1 or Quiz 01 to start tracking your German
                  learning history.
                </p>
                <Button asChild size="sm" className="mt-4">
                  <Link href="/quizzes/quiz-01">Try Quiz 01</Link>
                </Button>
              </div>
            ) : (
              <ul className="space-y-2.5">
                {progress.recentActivity.slice(0, 5).map((item) => (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      className="flex items-start justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/60 px-3.5 py-2.5 transition-colors hover:bg-[#EFF6FF]/60"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[#172554]">
                          {item.title}
                        </p>
                        <p className="text-xs text-[#64748B]">{item.subtitle}</p>
                      </div>
                      <span className="shrink-0 text-[11px] font-medium text-[#64748B]">
                        {new Date(item.timestamp).toLocaleDateString()}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
