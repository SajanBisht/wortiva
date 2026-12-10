import { UserProgress } from "@/types";

export const STORAGE_KEY = "wortiva_progress_v1";

export const DEFAULT_USER_PROGRESS: UserProgress = {
  currentLevel: "A1",
  attempts: [],
  completedLessonIds: [],
  completedGrammarIds: [],
  learnedVocabIds: [],
  bookmarkedVocabIds: [],
  bookmarkedLessonIds: [],
  bookmarkedGrammarIds: [],
  streakDays: 0,
  lastActiveDate: null,
  recentActivity: [],
  settings: {
    unrestrictedMode: false,
    showHints: true,
    theme: "cream",
    dailyGoalQuizzes: 2,
  },
};

export function loadUserProgress(): UserProgress {
  if (typeof window === "undefined") {
    return DEFAULT_USER_PROGRESS;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_USER_PROGRESS;

    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    if (!parsed || typeof parsed !== "object") {
      return DEFAULT_USER_PROGRESS;
    }

    return {
      currentLevel:
        parsed.currentLevel === "A1" ||
        parsed.currentLevel === "A2" ||
        parsed.currentLevel === "B1" ||
        parsed.currentLevel === "B2"
          ? parsed.currentLevel
          : "A1",
      attempts: Array.isArray(parsed.attempts) ? parsed.attempts : [],
      completedLessonIds: Array.isArray(parsed.completedLessonIds)
        ? parsed.completedLessonIds
        : [],
      completedGrammarIds: Array.isArray(parsed.completedGrammarIds)
        ? parsed.completedGrammarIds
        : [],
      learnedVocabIds: Array.isArray(parsed.learnedVocabIds)
        ? parsed.learnedVocabIds
        : [],
      bookmarkedVocabIds: Array.isArray(parsed.bookmarkedVocabIds)
        ? parsed.bookmarkedVocabIds
        : [],
      bookmarkedLessonIds: Array.isArray(parsed.bookmarkedLessonIds)
        ? parsed.bookmarkedLessonIds
        : [],
      bookmarkedGrammarIds: Array.isArray(parsed.bookmarkedGrammarIds)
        ? parsed.bookmarkedGrammarIds
        : [],
      streakDays: typeof parsed.streakDays === "number" ? parsed.streakDays : 0,
      lastActiveDate:
        typeof parsed.lastActiveDate === "string" ? parsed.lastActiveDate : null,
      recentActivity: Array.isArray(parsed.recentActivity)
        ? parsed.recentActivity
        : [],
      settings: {
        unrestrictedMode: Boolean(parsed.settings?.unrestrictedMode),
        showHints:
          parsed.settings?.showHints !== undefined
            ? Boolean(parsed.settings.showHints)
            : true,
        theme:
          parsed.settings?.theme === "clean-white" ? "clean-white" : "cream",
        dailyGoalQuizzes:
          typeof parsed.settings?.dailyGoalQuizzes === "number"
            ? parsed.settings.dailyGoalQuizzes
            : 2,
      },
    };
  } catch {
    return DEFAULT_USER_PROGRESS;
  }
}

export function saveUserProgress(progress: UserProgress): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota or private mode errors gracefully
  }
}

export function getTodayIsoDate(): string {
  return new Date().toISOString().slice(0, 10);
}

export function computeUpdatedStreak(
  currentStreak: number,
  lastActiveDate: string | null
): { streakDays: number; lastActiveDate: string } {
  const today = getTodayIsoDate();
  if (!lastActiveDate) {
    return { streakDays: 1, lastActiveDate: today };
  }
  if (lastActiveDate === today) {
    return { streakDays: Math.max(1, currentStreak), lastActiveDate: today };
  }

  const prev = new Date(`${lastActiveDate}T00:00:00Z`).getTime();
  const curr = new Date(`${today}T00:00:00Z`).getTime();
  const diffDays = Math.round((curr - prev) / (1000 * 60 * 60 * 24));

  if (diffDays === 1) {
    return { streakDays: currentStreak + 1, lastActiveDate: today };
  }
  return { streakDays: 1, lastActiveDate: today };
}
