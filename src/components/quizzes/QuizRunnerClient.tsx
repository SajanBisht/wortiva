"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  HelpCircle,
  Lock,
  Play,
  SkipForward,
  Sparkles,
  X,
  XCircle,
} from "lucide-react";
import { QuestionEvaluation, Quiz, QuizAttempt } from "@/types";
import { useProgress } from "@/hooks/use-progress";
import {
  evaluateQuestion,
  getFormattingDiagnostic,
} from "@/lib/quiz-engine";
import {
  calculateQuizResult,
  getBestAttemptForQuiz,
  isQuizUnlocked,
} from "@/lib/scoring";
import { LevelBadge } from "@/components/shared/LevelBadge";
import { SpeakButton } from "@/components/shared/SpeakButton";
import { FillBlankInput } from "@/components/quizzes/FillBlankInput";
import { SentenceBuilder } from "@/components/quizzes/SentenceBuilder";
import { MatchingExercise } from "@/components/quizzes/MatchingExercise";
import { QuizResultsView } from "@/components/quizzes/QuizResultsView";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type Phase = "intro" | "active" | "results";

export function QuizRunnerClient({
  quiz,
  allQuizzes,
}: {
  quiz: Quiz;
  allQuizzes: Quiz[];
}) {
  const { progress, recordQuizAttempt, updateSettings } = useProgress();

  const [phase, setPhase] = useState<Phase>("intro");
  const [currentIdx, setCurrentIdx] = useState(0);
  const [startTimestamp, setStartTimestamp] = useState<number>(0);

  // Per-question interaction state
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [typedText, setTypedText] = useState("");
  const [sentenceIndices, setSentenceIndices] = useState<number[]>([]);
  const [matchingMap, setMatchingMap] = useState<Record<string, string>>({});
  const [currentEvaluation, setCurrentEvaluation] =
    useState<QuestionEvaluation | null>(null);

  const [evaluations, setEvaluations] = useState<QuestionEvaluation[]>([]);
  const [completedAttempt, setCompletedAttempt] = useState<QuizAttempt | null>(
    null
  );
  const [exitDialogOpen, setExitDialogOpen] = useState(false);

  const unlocked = isQuizUnlocked(
    quiz,
    allQuizzes,
    progress.attempts,
    progress.settings.unrestrictedMode
  );
  const bestAttempt = getBestAttemptForQuiz(progress.attempts, quiz.id);
  const nextQuiz = allQuizzes.find((q) => q.number === quiz.number + 1);

  const currentQuestion = quiz.questions[currentIdx];

  const resetQuestionInputs = () => {
    setSelectedOption(null);
    setTypedText("");
    setSentenceIndices([]);
    setMatchingMap({});
    setCurrentEvaluation(null);
  };

  const startQuiz = () => {
    setPhase("active");
    setCurrentIdx(0);
    setEvaluations([]);
    setCompletedAttempt(null);
    setStartTimestamp(Date.now());
    resetQuestionInputs();
  };

  const submitAnswer = (rawAnswer: string) => {
    if (currentEvaluation) return; // Prevent accidental double submissions
    const evaluation = evaluateQuestion(currentQuestion, rawAnswer);
    setCurrentEvaluation(evaluation);
    setEvaluations((prev) => [...prev, evaluation]);
  };

  const handleOptionSelect = (opt: string) => {
    if (currentEvaluation) return;
    setSelectedOption(opt);
    submitAnswer(opt);
  };

  const handleToggleSentenceWord = (idx: number) => {
    if (currentEvaluation) return;
    setSentenceIndices((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const handleNextQuestion = () => {
    if (currentIdx < quiz.questions.length - 1) {
      setCurrentIdx((i) => i + 1);
      resetQuestionInputs();
    } else {
      const durationSeconds = Math.max(
        1,
        Math.round((Date.now() - startTimestamp) / 1000)
      );
      const prevCount = progress.attempts.filter(
        (a) => a.quizId === quiz.id
      ).length;
      const attempt = calculateQuizResult(
        quiz,
        evaluations,
        durationSeconds,
        prevCount
      );
      recordQuizAttempt(attempt);
      setCompletedAttempt(attempt);
      setPhase("results");
    }
  };

  const runningScore = evaluations.filter((e) => e.isCorrect).length;
  const progressPercent = Math.round(
    ((currentIdx + (currentEvaluation ? 1 : 0)) / quiz.questions.length) * 100
  );

  const diagnosticHint = useMemo(() => {
    if (
      !currentEvaluation ||
      currentEvaluation.isCorrect ||
      currentEvaluation.isSkipped
    ) {
      return null;
    }
    if (currentQuestion.inputMode === "text") {
      return getFormattingDiagnostic(
        currentEvaluation.userAnswer,
        currentQuestion.correctAnswer
      );
    }
    return null;
  }, [currentEvaluation, currentQuestion]);

  // Locked Guard
  if (!unlocked && phase === "intro") {
    return (
      <div className="mx-auto max-w-2xl py-8">
        <Card className="border-t-4 border-t-amber-500 p-6 sm:p-8">
          <div className="space-y-4 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FEF3C7] text-amber-800">
              <Lock className="h-7 w-7" />
            </div>
            <div className="space-y-1">
              <Badge variant="yellow">Sequential Progression Locked</Badge>
              <h1 className="font-heading text-2xl font-extrabold text-[#172554]">
                Quiz {String(quiz.number).padStart(2, "0")} — {quiz.title}
              </h1>
              <p className="text-sm text-[#64748B]">
                Score at least 70% on Quiz{" "}
                {String(quiz.number - 1).padStart(2, "0")} to unlock this quiz,
                or switch on Unrestricted Practice Mode.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Button asChild variant="outline">
                <Link href="/quizzes">
                  <ArrowLeft className="h-4 w-4" />
                  Back to Quizzes
                </Link>
              </Button>
              {quiz.number > 1 && (
                <Button asChild variant="navy">
                  <Link
                    href={`/quizzes/quiz-${String(quiz.number - 1).padStart(2, "0")}`}
                  >
                    Go to Quiz {String(quiz.number - 1).padStart(2, "0")}
                  </Link>
                </Button>
              )}
              <Button
                type="button"
                onClick={() => updateSettings({ unrestrictedMode: true })}
              >
                <Sparkles className="h-4 w-4" />
                Enable Unrestricted Mode
              </Button>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  // Intro Screen
  if (phase === "intro") {
    return (
      <div className="mx-auto max-w-3xl space-y-6">
        <Link
          href="/quizzes"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#64748B] hover:text-[#172554]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to All Quizzes
        </Link>

        <Card className="border-t-4 border-t-[#DC3545]">
          <CardHeader className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline">
                Quiz {String(quiz.number).padStart(2, "0")}
              </Badge>
              <LevelBadge level={quiz.level} />
              <Badge variant="blue">{quiz.category}</Badge>
              <Badge variant="outline">{quiz.difficulty}</Badge>
            </div>
            <h1 className="font-heading text-2xl font-extrabold text-[#172554] sm:text-3xl">
              {quiz.title}
            </h1>
            <p className="text-base text-[#64748B]">{quiz.description}</p>
          </CardHeader>

          <CardContent className="space-y-6">
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-2xl border border-slate-200 bg-[#FFFDF7] p-4">
                <p className="text-xs font-semibold text-[#64748B]">Questions</p>
                <p className="mt-1 font-heading text-xl font-extrabold text-[#172554]">
                  {quiz.questions.length}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-[#FFFDF7] p-4">
                <p className="flex items-center gap-1 text-xs font-semibold text-[#64748B]">
                  <Clock className="h-3.5 w-3.5" />
                  Est. Time
                </p>
                <p className="mt-1 font-heading text-xl font-extrabold text-[#172554]">
                  {quiz.estimatedMinutes} min
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-[#FFFDF7] p-4">
                <p className="text-xs font-semibold text-[#64748B]">To Pass</p>
                <p className="mt-1 font-heading text-xl font-extrabold text-[#172554]">
                  {quiz.passingScore}%
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-blue-100 bg-[#EFF6FF]/60 p-4">
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#172554]">
                <HelpCircle className="h-4 w-4 text-[#DC3545]" />
                Quiz Instructions
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#172554]/90">
                {quiz.instructions}
              </p>
            </div>

            {bestAttempt && (
              <div className="flex items-center justify-between rounded-2xl border border-emerald-200 bg-[#DCFCE7]/40 px-4 py-3 text-sm">
                <span className="font-semibold text-emerald-900">
                  Your best previous score: {bestAttempt.score}/
                  {bestAttempt.totalQuestions} ({bestAttempt.accuracy}%)
                </span>
                <Badge variant={bestAttempt.passed ? "green" : "yellow"}>
                  {bestAttempt.passed ? "Passed" : "In Progress"}
                </Badge>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              {quiz.relatedLessonId ? (
                <Button asChild variant="outline">
                  <Link href={`/learn/${quiz.relatedLessonId}`}>
                    <BookOpen className="h-4 w-4" />
                    Review Related Lesson
                  </Link>
                </Button>
              ) : (
                <div />
              )}

              <Button type="button" size="lg" onClick={startQuiz}>
                <Play className="h-4 w-4" />
                Start Quiz
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Results Screen
  if (phase === "results" && completedAttempt) {
    const nextUnlocked = nextQuiz
      ? isQuizUnlocked(
          nextQuiz,
          allQuizzes,
          [...progress.attempts, completedAttempt],
          progress.settings.unrestrictedMode
        )
      : false;

    return (
      <QuizResultsView
        quiz={quiz}
        attempt={completedAttempt}
        nextQuiz={nextQuiz}
        nextQuizUnlocked={nextUnlocked}
        onRetry={startQuiz}
      />
    );
  }

  // Active Quiz Runner
  const isOptionType =
    currentQuestion.type !== "sentence-formation" &&
    currentQuestion.type !== "vocabulary-matching" &&
    currentQuestion.inputMode !== "text" &&
    Array.isArray(currentQuestion.options);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* Top Quiz Bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <LevelBadge level={quiz.level} />
            <h1 className="font-heading text-base font-extrabold text-[#172554] sm:text-lg">
              Quiz {String(quiz.number).padStart(2, "0")} — {quiz.title}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <Badge variant="blue" className="font-mono">
              Score: {runningScore}/{evaluations.length}
            </Badge>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setExitDialogOpen(true)}
            >
              <X className="h-4 w-4" />
              Exit
            </Button>
          </div>
        </div>

        <div className="mt-4 space-y-1.5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#64748B]">
            <span>
              Question {currentIdx + 1} of {quiz.questions.length}
            </span>
            <span>{progressPercent}%</span>
          </div>
          <Progress value={progressPercent} />
        </div>
      </div>

      {/* Main Question Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
        >
          <Card className="overflow-hidden">
            <CardHeader className="space-y-3 border-b border-slate-100 bg-[#FFFDF7]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="capitalize">
                    {currentQuestion.type.replace("-", " ")}
                  </Badge>
                  {currentQuestion.instruction && (
                    <span className="text-xs font-semibold text-[#DC3545]">
                      {currentQuestion.instruction}
                    </span>
                  )}
                </div>

                {currentQuestion.audioText && (
                  <SpeakButton
                    text={currentQuestion.audioText}
                    label="Listen"
                  />
                )}
              </div>

              {/* Reading Passage if present */}
              {currentQuestion.passageText && (
                <div className="rounded-2xl border border-blue-200/80 bg-[#EFF6FF]/60 p-4 sm:p-5">
                  {currentQuestion.passageTitle && (
                    <p className="mb-1.5 font-heading text-sm font-extrabold text-[#172554]">
                      {currentQuestion.passageTitle}
                    </p>
                  )}
                  <p className="text-sm leading-7 text-[#172554]">
                    {currentQuestion.passageText}
                  </p>
                </div>
              )}

              <CardTitle className="whitespace-pre-line text-lg leading-snug sm:text-xl">
                {currentQuestion.prompt}
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-5 pt-6">
              {/* 1. Option Cards */}
              {isOptionType && currentQuestion.options && (
                <div className="grid gap-3">
                  {currentQuestion.options.map((opt, oIdx) => {
                    const isPicked = selectedOption === opt;
                    const isCorrectOption = opt === currentQuestion.correctAnswer;

                    let cardClasses =
                      "border-slate-200 bg-white text-[#172554] hover:border-[#172554] hover:bg-[#EFF6FF]/40";

                    if (currentEvaluation) {
                      if (isCorrectOption) {
                        cardClasses =
                          "border-emerald-500 bg-[#DCFCE7] text-emerald-900 ring-1 ring-emerald-500";
                      } else if (isPicked && !currentEvaluation.isCorrect) {
                        cardClasses =
                          "border-[#DC3545] bg-[#FEE2E2] text-red-900 ring-1 ring-[#DC3545]";
                      } else {
                        cardClasses =
                          "border-slate-200 bg-slate-50/70 text-[#64748B] opacity-75";
                      }
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={Boolean(currentEvaluation)}
                        onClick={() => handleOptionSelect(opt)}
                        className={`flex w-full items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3.5 text-left text-sm font-semibold transition-all sm:text-base cursor-pointer disabled:cursor-default ${cardClasses}`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-current/20 bg-white/70 font-mono text-xs font-bold">
                            {String.fromCharCode(65 + oIdx)}
                          </span>
                          <span className="whitespace-pre-line">{opt}</span>
                        </div>

                        {currentEvaluation && isCorrectOption && (
                          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                        )}
                        {currentEvaluation &&
                          isPicked &&
                          !currentEvaluation.isCorrect && (
                            <XCircle className="h-5 w-5 shrink-0 text-[#DC3545]" />
                          )}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* 2. Text Input (Fill Blank / Translation) */}
              {currentQuestion.inputMode === "text" && (
                <FillBlankInput
                  value={typedText}
                  onChange={setTypedText}
                  onSubmit={() => submitAnswer(typedText)}
                  disabled={Boolean(currentEvaluation)}
                />
              )}

              {/* 3. Sentence Formation */}
              {currentQuestion.type === "sentence-formation" &&
                currentQuestion.words && (
                  <SentenceBuilder
                    words={currentQuestion.words}
                    selectedIndices={sentenceIndices}
                    onToggleIndex={handleToggleSentenceWord}
                    onReset={() => setSentenceIndices([])}
                    onSubmit={() =>
                      submitAnswer(
                        sentenceIndices
                          .map((i) => currentQuestion.words![i])
                          .join(" ")
                      )
                    }
                    disabled={Boolean(currentEvaluation)}
                  />
                )}

              {/* 4. Vocabulary Matching */}
              {currentQuestion.type === "vocabulary-matching" &&
                currentQuestion.matchingPairs && (
                  <MatchingExercise
                    pairs={currentQuestion.matchingPairs}
                    selectedMap={matchingMap}
                    onUpdateMap={setMatchingMap}
                    onSubmit={() => submitAnswer(JSON.stringify(matchingMap))}
                    disabled={Boolean(currentEvaluation)}
                  />
                )}

              {/* Skip Option (only before submission) */}
              {!currentEvaluation && (
                <div className="flex justify-end pt-1">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => submitAnswer("__SKIPPED__")}
                    className="text-[#64748B]"
                  >
                    <SkipForward className="h-3.5 w-3.5" />
                    Skip Question
                  </Button>
                </div>
              )}

              {/* Post-Submission Feedback */}
              {currentEvaluation && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`space-y-3 rounded-2xl border p-4 sm:p-5 ${
                    currentEvaluation.isCorrect
                      ? "border-emerald-300 bg-[#DCFCE7]/70"
                      : "border-red-300 bg-[#FEE2E2]/70"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {currentEvaluation.isCorrect ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                    ) : (
                      <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#DC3545]" />
                    )}
                    <div className="space-y-1.5 text-sm">
                      <p
                        className={`font-heading text-base font-extrabold ${
                          currentEvaluation.isCorrect
                            ? "text-emerald-900"
                            : "text-[#DC3545]"
                        }`}
                      >
                        {currentEvaluation.isCorrect
                          ? "Richtig! Correct answer."
                          : currentEvaluation.isSkipped
                          ? "Question skipped."
                          : "Nicht ganz! Incorrect answer."}
                      </p>

                      {!currentEvaluation.isCorrect && (
                        <p className="font-semibold text-[#172554]">
                          Correct answer:{" "}
                          <span className="rounded-md bg-white/80 px-2 py-0.5 font-bold text-emerald-800">
                            {currentEvaluation.correctAnswer}
                          </span>
                        </p>
                      )}

                      {diagnosticHint && (
                        <p className="text-xs font-semibold text-amber-900">
                          Tip: {diagnosticHint}
                        </p>
                      )}

                      <p className="leading-relaxed text-[#172554]/90">
                        {currentQuestion.explanation}
                      </p>

                      {progress.settings.showHints &&
                        currentQuestion.englishTranslation && (
                          <p className="text-xs font-medium text-[#64748B]">
                            Translation: &ldquo;
                            {currentQuestion.englishTranslation}&rdquo;
                          </p>
                        )}
                    </div>
                  </div>

                  <div className="flex justify-end pt-1">
                    <Button type="button" onClick={handleNextQuestion}>
                      {currentIdx < quiz.questions.length - 1
                        ? "Next Question"
                        : "View Quiz Results"}
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </motion.div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </AnimatePresence>

      {/* Exit Confirmation Dialog */}
      <Dialog open={exitDialogOpen} onOpenChange={setExitDialogOpen}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Leave current quiz?</DialogTitle>
            <DialogDescription>
              Your current attempt progress will not be saved until you finish
              all {quiz.questions.length} questions.
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4 flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setExitDialogOpen(false)}
            >
              Continue Quiz
            </Button>
            <Button asChild variant="default">
              <Link href="/quizzes">Exit Quiz</Link>
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
