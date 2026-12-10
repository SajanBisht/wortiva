import React from "react";
import { notFound } from "next/navigation";
import { ALL_QUIZZES } from "@/data/quizzes";
import { QuizRunnerClient } from "@/components/quizzes/QuizRunnerClient";

export function generateStaticParams() {
  return ALL_QUIZZES.map((quiz) => ({ id: quiz.id }));
}

export default async function QuizDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const quiz = ALL_QUIZZES.find((q) => q.id === id);
  if (!quiz) {
    notFound();
  }

  return <QuizRunnerClient quiz={quiz} allQuizzes={ALL_QUIZZES} />;
}
