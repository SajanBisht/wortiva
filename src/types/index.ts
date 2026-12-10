export type CEFRLevel = "A1" | "A2" | "B1" | "B2";

export type QuizCategory =
  | "Vocabulary"
  | "Grammar"
  | "Articles"
  | "Verb Conjugation"
  | "Reading"
  | "Sentence Formation"
  | "Translation"
  | "Synonyms & Antonyms"
  | "Mixed Practice";

export type QuizDifficulty = "Easy" | "Medium" | "Hard";

export type QuestionType =
  | "multiple-choice"
  | "fill-blank"
  | "synonym"
  | "antonym"
  | "sentence-formation"
  | "grammar-correction"
  | "translation"
  | "vocabulary-matching"
  | "reading-comprehension"
  | "verb-conjugation"
  | "article-selection";

export interface MatchingPair {
  id: string;
  german: string;
  english: string;
}

export interface Question {
  id: string;
  type: QuestionType;
  prompt: string;
  /** Optional subtitle/instruction, e.g., "Translate to German" or "Arrange the words" */
  instruction?: string;
  /** Optional German sentence/context shown prominently */
  contextGerman?: string;
  /** Optional English hint or translation shown after submission */
  englishTranslation?: string;
  /** Optional reading passage for reading-comprehension questions */
  passageTitle?: string;
  passageText?: string;
  /** For option-based questions */
  options?: string[];
  /** Canonical correct answer string */
  correctAnswer: string;
  /** Additional valid accepted answers (e.g., for typed fill-blank or translation) */
  acceptedAnswers?: string[];
  /** Whether fill-blank / translation uses typed input instead of option cards */
  inputMode?: "options" | "text";
  /** For sentence-formation: shuffled word tokens */
  words?: string[];
  /** For vocabulary-matching: 4 pairs of German <-> English */
  matchingPairs?: MatchingPair[];
  /** Brief grammar/vocabulary explanation shown after submission */
  explanation: string;
  /** Optional speech text for Web Speech API audio button */
  audioText?: string;
}

export interface Quiz {
  id: string;
  number: number;
  title: string;
  description: string;
  level: CEFRLevel;
  category: QuizCategory;
  difficulty: QuizDifficulty;
  estimatedMinutes: number;
  passingScore: number; // percentage, e.g. 70
  instructions: string;
  relatedLessonId?: string;
  questions: Question[];
}

export interface QuestionEvaluation {
  questionId: string;
  userAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
  isSkipped?: boolean;
  /** For matching questions: number of pairs matched out of total */
  matchingScore?: { correct: number; total: number };
}

export interface QuizAttempt {
  id: string;
  quizId: string;
  quizTitle: string;
  level: CEFRLevel;
  category: QuizCategory;
  score: number;
  totalQuestions: number;
  accuracy: number;
  correctAnswers: number;
  incorrectAnswers: number;
  passed: boolean;
  durationSeconds: number;
  completedAt: string;
  attemptNumber: number;
  evaluations: QuestionEvaluation[];
}

export interface LessonExample {
  german: string;
  english: string;
  note?: string;
}

export interface LessonVocabItem {
  german: string;
  article?: string;
  plural?: string;
  english: string;
}

export interface LessonMistake {
  wrong: string;
  right: string;
  why: string;
}

export interface LessonExercise {
  prompt: string;
  answer: string;
  hint: string;
}

export interface Lesson {
  id: string;
  number: number;
  level: CEFRLevel;
  topic: string;
  title: string;
  estimatedMinutes: number;
  intro: string;
  explanation: string[];
  examples: LessonExample[];
  vocabulary: LessonVocabItem[];
  grammarRules: string[];
  commonMistakes: LessonMistake[];
  practiceExercises: LessonExercise[];
  relatedQuizIds: string[];
}

export type VocabularyTopic =
  | "Greetings"
  | "Family"
  | "Food"
  | "Animals"
  | "Transportation"
  | "Work"
  | "Education"
  | "Shopping"
  | "Travel"
  | "Weather"
  | "Body parts"
  | "Home"
  | "Emotions"
  | "Technology"
  | "Everyday life";

export type WordType =
  | "Noun"
  | "Verb"
  | "Adjective"
  | "Adverb"
  | "Phrase"
  | "Preposition"
  | "Connector";

export interface VocabularyEntry {
  id: string;
  german: string;
  english: string;
  article?: "der" | "die" | "das" | "die (pl.)";
  plural?: string;
  wordType: WordType;
  level: CEFRLevel;
  topic: VocabularyTopic;
  exampleGerman: string;
  exampleEnglish: string;
}

export interface GrammarTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface GrammarTopic {
  id: string;
  title: string;
  level: CEFRLevel;
  difficulty: QuizDifficulty;
  summary: string;
  explanation: string[];
  tables: GrammarTable[];
  examples: { german: string; english: string; highlight?: string }[];
  commonMistakes: { wrong: string; right: string; explanation: string }[];
  practiceExercises: {
    question: string;
    options: string[];
    answer: string;
    explanation: string;
  }[];
  relatedQuizIds: string[];
}

export interface UserSettings {
  unrestrictedMode: boolean;
  showHints: boolean;
  theme: "cream" | "clean-white";
  dailyGoalQuizzes: number;
}

export interface ActivityItem {
  id: string;
  type: "quiz" | "lesson" | "vocabulary" | "grammar";
  title: string;
  subtitle: string;
  timestamp: string;
  href: string;
}

export interface UserProgress {
  currentLevel: CEFRLevel;
  attempts: QuizAttempt[];
  completedLessonIds: string[];
  completedGrammarIds: string[];
  learnedVocabIds: string[];
  bookmarkedVocabIds: string[];
  bookmarkedLessonIds: string[];
  bookmarkedGrammarIds: string[];
  streakDays: number;
  lastActiveDate: string | null;
  recentActivity: ActivityItem[];
  settings: UserSettings;
}

export interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
  progressLabel: string;
}
