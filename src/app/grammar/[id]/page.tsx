import React from "react";
import { notFound } from "next/navigation";
import { ALL_GRAMMAR_TOPICS } from "@/data/grammar";
import { GrammarDetailClient } from "@/components/learning/GrammarDetailClient";

export function generateStaticParams() {
  return ALL_GRAMMAR_TOPICS.map((topic) => ({ id: topic.id }));
}

export default async function GrammarDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const topic = ALL_GRAMMAR_TOPICS.find((t) => t.id === id);
  if (!topic) {
    notFound();
  }

  return <GrammarDetailClient topic={topic} />;
}
