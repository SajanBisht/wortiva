import {
  AchievementBadge,
  CEFRLevel,
  QuestionEvaluation,
  Quiz,
  QuizAttempt,
  UserProgress,
} from "@/types";

export function calculateQuizResult(
  quiz: Quiz,
  evaluations: QuestionEvaluation[],
  durationSeconds: number,
  previousAttemptsCount: number
): QuizAttempt {
  const totalQuestions = quiz.questions.length;
  const correctAnswers = evaluations.filter((e) => e.isCorrect).length;
  const incorrectAnswers = totalQuestions - correctAnswers;
  const accuracy =
    totalQuestions > 0 ? Math.round((correctAnswers / totalQuestions) * 100) : 0;
  const passed = accuracy >= quiz.passingScore;

  return {
    id: `attempt-${quiz.id}-${Date.now()}`,
    quizId: quiz.id,
    quizTitle: quiz.title,
    level: quiz.level,
    category: quiz.category,
    score: correctAnswers,
    totalQuestions,
    accuracy,
    correctAnswers,
    incorrectAnswers,
    passed,
    durationSeconds: Math.max(1, durationSeconds),
    completedAt: new Date().toISOString(),
    attemptNumber: previousAttemptsCount + 1,
    evaluations,
  };
}

export function getBestAttemptForQuiz(
  attempts: QuizAttempt[],
  quizId: string
): QuizAttempt | undefined {
  const matching = attempts.filter((a) => a.quizId === quizId);
  if (matching.length === 0) return undefined;
  return matching.reduce((best, curr) =>
    curr.accuracy > best.accuracy ? curr : best
  );
}

export function isQuizPassed(attempts: QuizAttempt[], quizId: string): boolean {
  return attempts.some((a) => a.quizId === quizId && a.passed);
}

export function isQuizUnlocked(
  quiz: Quiz,
  allQuizzes: Quiz[],
  attempts: QuizAttempt[],
  unrestrictedMode: boolean
): boolean {
  if (unrestrictedMode || quiz.number <= 1) return true;
  const prevQuiz = allQuizzes.find((q) => q.number === quiz.number - 1);
  if (!prevQuiz) return true;
  return isQuizPassed(attempts, prevQuiz.id);
}

export function getPerformanceMessage(accuracy: number, passed: boolean): string {
  if (accuracy === 100) return "Ausgezeichnet! Perfect score — complete mastery!";
  if (accuracy >= 85) return "Sehr gut! Strong command of this German topic.";
  if (passed) return "Gut gemacht! You passed and unlocked the next step.";
  if (accuracy >= 50)
    return "Fast geschafft! Review the explanations and retry to reach 70%.";
  return "Übung macht den Meister! Study the related lesson and try again.";
}

export function getLevelBreakdown(
  allQuizzes: Quiz[],
  attempts: QuizAttempt[]
): Record<
  CEFRLevel,
  { total: number; passed: number; attempted: number; averageAccuracy: number }
> {
  const levels: CEFRLevel[] = ["A1", "A2", "B1", "B2"];
  const result = {} as Record<
    CEFRLevel,
    { total: number; passed: number; attempted: number; averageAccuracy: number }
  >;

  for (const level of levels) {
    const levelQuizzes = allQuizzes.filter((q) => q.level === level);
    const passed = levelQuizzes.filter((q) => isQuizPassed(attempts, q.id)).length;
    const levelAttempts = attempts.filter((a) => a.level === level);
    const attemptedQuizIds = new Set(levelAttempts.map((a) => a.quizId));
    const averageAccuracy =
      levelAttempts.length > 0
        ? Math.round(
            levelAttempts.reduce((sum, a) => sum + a.accuracy, 0) /
              levelAttempts.length
          )
        : 0;

    result[level] = {
      total: levelQuizzes.length,
      passed,
      attempted: attemptedQuizIds.size,
      averageAccuracy,
    };
  }

  return result;
}

export function computeAchievements(
  progress: UserProgress,
  totalQuizzesCount: number
): AchievementBadge[] {
  const passedIds = new Set(
    progress.attempts.filter((a) => a.passed).map((a) => a.quizId)
  );
  const perfectScores = progress.attempts.filter((a) => a.accuracy === 100).length;

  return [
    {
      id: "first-quiz",
      title: "Erster Schritt",
      description: "Complete and pass your first German quiz.",
      unlocked: passedIds.size >= 1,
      progressLabel: `${Math.min(passedIds.size, 1)}/1 passed`,
    },
    {
      id: "perfect-score",
      title: "Fehlerfrei",
      description: "Achieve a 100% score on any quiz.",
      unlocked: perfectScores >= 1,
      progressLabel: `${Math.min(perfectScores, 1)}/1 perfect`,
    },
    {
      id: "ten-quizzes",
      title: "Fleißiger Lerner",
      description: "Pass 10 different quizzes.",
      unlocked: passedIds.size >= 10,
      progressLabel: `${Math.min(passedIds.size, 10)}/10 passed`,
    },
    {
      id: "vocab-builder",
      title: "Wortschatz-Sammler",
      description: "Mark 25 vocabulary words as learned.",
      unlocked: progress.learnedVocabIds.length >= 25,
      progressLabel: `${Math.min(progress.learnedVocabIds.length, 25)}/25 words`,
    },
    {
      id: "lesson-scholar",
      title: "Grammatik-Kenner",
      description: "Complete 6 structured German lessons.",
      unlocked: progress.completedLessonIds.length >= 6,
      progressLabel: `${Math.min(progress.completedLessonIds.length, 6)}/6 lessons`,
    },
    {
      id: "halfway-champion",
      title: "Wortiva Champion",
      description: `Pass 25 of ${totalQuizzesCount} quizzes across CEFR levels.`,
      unlocked: passedIds.size >= 25,
      progressLabel: `${Math.min(passedIds.size, 25)}/25 passed`,
    },
  ];
}
