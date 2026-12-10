import React, { Suspense } from "react";
import { QuizzesBrowser } from "@/components/quizzes/QuizzesBrowser";

export default function QuizzesPage() {
  return (
    <Suspense
      fallback={
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-sm text-[#64748B]">
          Loading 52 German quizzes...
        </div>
      }
    >
      <QuizzesBrowser />
    </Suspense>
  );
}
