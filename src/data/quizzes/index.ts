import { Quiz, QuizCategory } from "@/types";
import { QUIZZES_A1 } from "./a1";
import { QUIZZES_A2 } from "./a2";
import { QUIZZES_B1 } from "./b1";
import { QUIZZES_B2 } from "./b2";
import { QUIZZES_EXTRA } from "./extra";

export const ALL_QUIZZES: Quiz[] = [
  ...QUIZZES_A1,
  ...QUIZZES_A2,
  ...QUIZZES_B1,
  ...QUIZZES_B2,
  ...QUIZZES_EXTRA,
].sort((a, b) => a.number - b.number);

export const QUIZ_CATEGORIES: QuizCategory[] = [
  "Vocabulary",
  "Grammar",
  "Articles",
  "Verb Conjugation",
  "Sentence Formation",
  "Translation",
  "Reading",
  "Synonyms & Antonyms",
  "Mixed Practice",
];
