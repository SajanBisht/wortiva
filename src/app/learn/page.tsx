import React, { Suspense } from "react";
import { LessonsBrowser } from "@/components/learning/LessonsBrowser";

export default function LearnPage() {
  return (
    <Suspense
      fallback={
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-sm text-[#64748B]">
          Loading German lessons...
        </div>
      }
    >
      <LessonsBrowser />
    </Suspense>
  );
}
