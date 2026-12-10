"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";
import {
  ActivityItem,
  CEFRLevel,
  QuizAttempt,
  UserProgress,
  UserSettings,
} from "@/types";
import {
  DEFAULT_USER_PROGRESS,
  STORAGE_KEY,
  computeUpdatedStreak,
  loadUserProgress,
  saveUserProgress,
} from "@/lib/storage";

interface ProgressContextValue {
  progress: UserProgress;
  isHydrated: boolean;
  setCurrentLevel: (level: CEFRLevel) => void;
  recordQuizAttempt: (attempt: QuizAttempt) => void;
  toggleLessonComplete: (lessonId: string, title: string) => void;
  toggleGrammarComplete: (grammarId: string, title: string) => void;
  toggleVocabLearned: (vocabId: string, germanWord: string) => void;
  toggleVocabBookmark: (vocabId: string) => void;
  toggleLessonBookmark: (lessonId: string) => void;
  toggleGrammarBookmark: (grammarId: string) => void;
  updateSettings: (partial: Partial<UserSettings>) => void;
  resetAllProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | undefined>(
  undefined
);

function prependActivity(
  existing: ActivityItem[],
  item: ActivityItem
): ActivityItem[] {
  return [item, ...existing].slice(0, 12);
}

let cachedSnapshot: UserProgress | null = null;
const listeners = new Set<() => void>();

function getClientSnapshot(): UserProgress {
  if (cachedSnapshot === null) {
    cachedSnapshot = loadUserProgress();
  }
  return cachedSnapshot;
}

function getServerSnapshot(): UserProgress {
  return DEFAULT_USER_PROGRESS;
}

function subscribe(callback: () => void): () => void {
  listeners.add(callback);
  const handleStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      cachedSnapshot = loadUserProgress();
      callback();
    }
  };
  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", handleStorage);
  };
}

function updateStore(updater: (prev: UserProgress) => UserProgress): void {
  const prev = getClientSnapshot();
  const next = updater(prev);
  cachedSnapshot = next;
  saveUserProgress(next);
  listeners.forEach((listener) => listener());
}

const subscribeHydration = () => () => {};

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const progress = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  );
  const isHydrated = useSyncExternalStore(
    subscribeHydration,
    () => true,
    () => false
  );

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute(
        "data-theme",
        progress.settings.theme
      );
    }
  }, [progress.settings.theme]);

  const setCurrentLevel = useCallback((level: CEFRLevel) => {
    updateStore((prev) => ({ ...prev, currentLevel: level }));
  }, []);

  const recordQuizAttempt = useCallback((attempt: QuizAttempt) => {
    updateStore((prev) => {
      const streak = computeUpdatedStreak(prev.streakDays, prev.lastActiveDate);
      const activity: ActivityItem = {
        id: attempt.id,
        type: "quiz",
        title: attempt.quizTitle,
        subtitle: `Scored ${attempt.score}/${attempt.totalQuestions} (${attempt.accuracy}%) • ${attempt.passed ? "Passed" : "Retry"}`,
        timestamp: attempt.completedAt,
        href: `/quizzes/${attempt.quizId}`,
      };
      return {
        ...prev,
        ...streak,
        attempts: [attempt, ...prev.attempts],
        recentActivity: prependActivity(prev.recentActivity, activity),
      };
    });
  }, []);

  const toggleLessonComplete = useCallback((lessonId: string, title: string) => {
    updateStore((prev) => {
      const exists = prev.completedLessonIds.includes(lessonId);
      const completedLessonIds = exists
        ? prev.completedLessonIds.filter((id) => id !== lessonId)
        : [...prev.completedLessonIds, lessonId];
      const streak = exists
        ? { streakDays: prev.streakDays, lastActiveDate: prev.lastActiveDate }
        : computeUpdatedStreak(prev.streakDays, prev.lastActiveDate);
      const recentActivity = exists
        ? prev.recentActivity
        : prependActivity(prev.recentActivity, {
            id: `act-lesson-${lessonId}-${Date.now()}`,
            type: "lesson",
            title,
            subtitle: "Lesson completed",
            timestamp: new Date().toISOString(),
            href: `/learn/${lessonId}`,
          });

      return {
        ...prev,
        ...streak,
        completedLessonIds,
        recentActivity,
      };
    });
  }, []);

  const toggleGrammarComplete = useCallback(
    (grammarId: string, title: string) => {
      updateStore((prev) => {
        const exists = prev.completedGrammarIds.includes(grammarId);
        const completedGrammarIds = exists
          ? prev.completedGrammarIds.filter((id) => id !== grammarId)
          : [...prev.completedGrammarIds, grammarId];
        const streak = exists
          ? { streakDays: prev.streakDays, lastActiveDate: prev.lastActiveDate }
          : computeUpdatedStreak(prev.streakDays, prev.lastActiveDate);
        const recentActivity = exists
          ? prev.recentActivity
          : prependActivity(prev.recentActivity, {
              id: `act-grammar-${grammarId}-${Date.now()}`,
              type: "grammar",
              title,
              subtitle: "Grammar guide mastered",
              timestamp: new Date().toISOString(),
              href: `/grammar/${grammarId}`,
            });

        return {
          ...prev,
          ...streak,
          completedGrammarIds,
          recentActivity,
        };
      });
    },
    []
  );

  const toggleVocabLearned = useCallback(
    (vocabId: string, germanWord: string) => {
      updateStore((prev) => {
        const exists = prev.learnedVocabIds.includes(vocabId);
        const learnedVocabIds = exists
          ? prev.learnedVocabIds.filter((id) => id !== vocabId)
          : [...prev.learnedVocabIds, vocabId];
        const streak = exists
          ? { streakDays: prev.streakDays, lastActiveDate: prev.lastActiveDate }
          : computeUpdatedStreak(prev.streakDays, prev.lastActiveDate);
        const recentActivity = exists
          ? prev.recentActivity
          : prependActivity(prev.recentActivity, {
              id: `act-vocab-${vocabId}-${Date.now()}`,
              type: "vocabulary",
              title: germanWord,
              subtitle: "Marked as learned in Vocabulary",
              timestamp: new Date().toISOString(),
              href: "/vocabulary",
            });

        return {
          ...prev,
          ...streak,
          learnedVocabIds,
          recentActivity,
        };
      });
    },
    []
  );

  const toggleVocabBookmark = useCallback((vocabId: string) => {
    updateStore((prev) => {
      const exists = prev.bookmarkedVocabIds.includes(vocabId);
      return {
        ...prev,
        bookmarkedVocabIds: exists
          ? prev.bookmarkedVocabIds.filter((id) => id !== vocabId)
          : [...prev.bookmarkedVocabIds, vocabId],
      };
    });
  }, []);

  const toggleLessonBookmark = useCallback((lessonId: string) => {
    updateStore((prev) => {
      const exists = prev.bookmarkedLessonIds.includes(lessonId);
      return {
        ...prev,
        bookmarkedLessonIds: exists
          ? prev.bookmarkedLessonIds.filter((id) => id !== lessonId)
          : [...prev.bookmarkedLessonIds, lessonId],
      };
    });
  }, []);

  const toggleGrammarBookmark = useCallback((grammarId: string) => {
    updateStore((prev) => {
      const exists = prev.bookmarkedGrammarIds.includes(grammarId);
      return {
        ...prev,
        bookmarkedGrammarIds: exists
          ? prev.bookmarkedGrammarIds.filter((id) => id !== grammarId)
          : [...prev.bookmarkedGrammarIds, grammarId],
      };
    });
  }, []);

  const updateSettings = useCallback((partial: Partial<UserSettings>) => {
    updateStore((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...partial },
    }));
  }, []);

  const resetAllProgress = useCallback(() => {
    cachedSnapshot = DEFAULT_USER_PROGRESS;
    saveUserProgress(DEFAULT_USER_PROGRESS);
    listeners.forEach((listener) => listener());
  }, []);

  return (
    <ProgressContext.Provider
      value={{
        progress,
        isHydrated,
        setCurrentLevel,
        recordQuizAttempt,
        toggleLessonComplete,
        toggleGrammarComplete,
        toggleVocabLearned,
        toggleVocabBookmark,
        toggleLessonBookmark,
        toggleGrammarBookmark,
        updateSettings,
        resetAllProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error("useProgress must be used within a ProgressProvider");
  }
  return ctx;
}
