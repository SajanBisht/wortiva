import React from "react";
import { notFound } from "next/navigation";
import { ALL_LESSONS } from "@/data/lessons";
import { LessonDetailClient } from "@/components/learning/LessonDetailClient";

export function generateStaticParams() {
  return ALL_LESSONS.map((lesson) => ({ id: lesson.id }));
}

export default async function LessonDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const idx = ALL_LESSONS.findIndex((l) => l.id === id);
  if (idx === -1) {
    notFound();
  }

  const lesson = ALL_LESSONS[idx];
  const prevLessonId = idx > 0 ? ALL_LESSONS[idx - 1].id : undefined;
  const nextLessonId =
    idx < ALL_LESSONS.length - 1 ? ALL_LESSONS[idx + 1].id : undefined;

  return (
    <LessonDetailClient
      lesson={lesson}
      prevLessonId={prevLessonId}
      nextLessonId={nextLessonId}
    />
  );
}
