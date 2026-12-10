import { Question, QuestionEvaluation } from "@/types";

/**
 * Normalizes minor whitespace and punctuation spacing differences
 * while preserving German capitalization, umlauts (ä, ö, ü), and ß.
 */
export function normalizeGermanText(input: string): string {
  return input
    .trim()
    .replace(/\s+/g, " ")
    .replace(/\s+([.,!?;:])/g, "$1")
    .replace(/[„“”]/g, '"')
    .replace(/[’‘]/g, "'");
}

/**
 * Checks whether two strings differ only by ASCII-vs-umlaut/ß or capitalization
 * so we can give helpful diagnostic feedback without falsely marking errors correct.
 */
export function getFormattingDiagnostic(
  userInput: string,
  expected: string
): string | null {
  const normUser = normalizeGermanText(userInput);
  const normExpected = normalizeGermanText(expected);
  if (!normUser || normUser === normExpected) return null;

  if (normUser.toLowerCase() === normExpected.toLowerCase()) {
    return "Watch German capitalization: nouns and the start of a sentence must be capitalized, while mid-sentence verbs/adjectives stay lowercase.";
  }

  const stripDiacritics = (s: string) =>
    s
      .toLowerCase()
      .replace(/ä/g, "a")
      .replace(/ö/g, "o")
      .replace(/ü/g, "u")
      .replace(/ß/g, "ss");

  if (stripDiacritics(normUser) === stripDiacritics(normExpected)) {
    return "Check German special characters (ä, ö, ü, ß). You can use the umlaut quick-keys below the input.";
  }

  return null;
}

export function evaluateQuestion(
  question: Question,
  rawUserAnswer: string
): QuestionEvaluation {
  if (rawUserAnswer === "__SKIPPED__" || rawUserAnswer.trim() === "") {
    return {
      questionId: question.id,
      userAnswer: rawUserAnswer === "__SKIPPED__" ? "Skipped" : "",
      correctAnswer: question.correctAnswer,
      isCorrect: false,
      isSkipped: true,
    };
  }

  if (question.type === "vocabulary-matching" && question.matchingPairs) {
    try {
      const selectedMap = JSON.parse(rawUserAnswer) as Record<string, string>;
      let correctCount = 0;
      const summaryParts: string[] = [];

      for (const pair of question.matchingPairs) {
        const picked = selectedMap[pair.id] ?? "—";
        if (picked === pair.english) {
          correctCount += 1;
        }
        summaryParts.push(`${pair.german} → ${picked}`);
      }

      const total = question.matchingPairs.length;
      return {
        questionId: question.id,
        userAnswer: summaryParts.join(" | "),
        correctAnswer: question.matchingPairs
          .map((p) => `${p.german} → ${p.english}`)
          .join(" | "),
        isCorrect: correctCount === total,
        matchingScore: { correct: correctCount, total },
      };
    } catch {
      return {
        questionId: question.id,
        userAnswer: rawUserAnswer,
        correctAnswer: question.correctAnswer,
        isCorrect: false,
      };
    }
  }

  const normUser = normalizeGermanText(rawUserAnswer);
  const validAnswers = [
    question.correctAnswer,
    ...(question.acceptedAnswers ?? []),
  ].map(normalizeGermanText);

  const isCorrect = validAnswers.includes(normUser);

  return {
    questionId: question.id,
    userAnswer: normUser,
    correctAnswer: question.correctAnswer,
    isCorrect,
  };
}
