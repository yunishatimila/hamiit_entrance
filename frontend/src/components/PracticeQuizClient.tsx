"use client";

import { useState } from "react";
import { CheckCircle2, XCircle, RotateCcw, BookOpen } from "lucide-react";
import { QuestionItem, SubjectItem } from "@/lib/types";
import { MathText } from "@/components/MathText";
import {
  formatDifficultyLabel,
  getDifficultyBadgeClass,
} from "@/lib/exam-theme";

export function PracticeQuizClient({
  questions,
  subjects,
  examName,
  initialSubject,
}: {
  questions: QuestionItem[];
  subjects: SubjectItem[];
  examName: string;
  initialSubject?: string;
}) {
  const validInitial =
    initialSubject && subjects.some((s) => s.slug === initialSubject)
      ? initialSubject
      : "all";
  const [selectedSubject, setSelectedSubject] = useState<string>(validInitial);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const filtered =
    selectedSubject === "all"
      ? questions
      : questions.filter((q) => q.subject?.slug === selectedSubject);

  const resetAll = () => setAnswers({});

  return (
    <div className="rounded-2xl border border-[#e5e7eb] bg-white p-6 shadow-2xs">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-[#f3f4f6] pb-4">
        <div>
          <h2 className="font-display text-xl font-bold text-[#111827]">
            {examName} Quick Practice
          </h2>
          <p className="text-xs text-[#6b7280]">
            Instant answer verification with detailed explanations
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setSelectedSubject("all")}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              selectedSubject === "all"
                ? "bg-[#25a6eb] text-white"
                : "bg-[#f3f4f6] text-[#4b5563] hover:bg-[#e5e7eb]"
            }`}
          >
            All Subjects
          </button>
          {subjects.map((sub) => (
            <button
              key={sub.id}
              onClick={() => setSelectedSubject(sub.slug)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                selectedSubject === sub.slug
                  ? "bg-[#25a6eb] text-white"
                  : "bg-[#f3f4f6] text-[#4b5563] hover:bg-[#e5e7eb]"
              }`}
            >
              {sub.name}
            </button>
          ))}
          {Object.keys(answers).length > 0 && (
            <button
              onClick={resetAll}
              className="inline-flex items-center gap-1 rounded-lg border border-[#e5e7eb] px-2.5 py-1.5 text-xs font-medium text-[#6b7280] hover:bg-[#f9fafb]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="py-12 text-center text-sm text-[#6b7280]">
          No practice questions found for this subject filter yet.
        </div>
      ) : (
        <div className="mt-6 space-y-6">
          {filtered.map((q, qIdx) => {
            const picked = answers[q.id];
            const answered = picked !== undefined;
            const correctIdx = q.correctIndex ?? 0;

            return (
              <div
                key={q.id}
                className="rounded-2xl border border-[#f3f4f6] bg-[#f9fafb] p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#25a6eb]">
                    Q{qIdx + 1} • {q.subject?.name ?? "General"}
                  </span>
                  <div className="flex items-center gap-2">
                    {q.year && (
                      <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-medium text-[#6b7280] border border-[#e5e7eb]">
                        Past {q.year}
                      </span>
                    )}
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${getDifficultyBadgeClass(
                        q.difficulty,
                      )}`}
                    >
                      {formatDifficultyLabel(q.difficulty)}
                    </span>
                  </div>
                </div>

                <p className="mt-3 text-sm sm:text-base font-semibold text-[#111827]">
                  <MathText text={q.prompt} />
                </p>

                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {q.options.map((opt, idx) => {
                    const isPicked = picked === idx;
                    const isCorrect = idx === correctIdx;

                    let cls =
                      "border-[#e5e7eb] bg-white text-[#374151] hover:border-[#bae6fd] hover:bg-[#d3edfb]/25";
                    if (answered) {
                      if (isCorrect) {
                        cls =
                          "border-[#10b981] bg-[#d1fae5]/70 text-[#065f46] font-semibold";
                      } else if (isPicked) {
                        cls =
                          "border-[#ef4444] bg-[#fee2e2]/70 text-[#991b1b]";
                      } else {
                        cls = "border-[#f3f4f6] bg-white/60 text-[#9ca3af]";
                      }
                    }

                    return (
                      <button
                        key={opt}
                        disabled={answered}
                        onClick={() =>
                          setAnswers((prev) => ({ ...prev, [q.id]: idx }))
                        }
                        className={`flex items-center justify-between rounded-xl border px-3.5 py-3 text-left text-sm transition ${cls}`}
                      >
                        <span className="flex items-center gap-2.5">
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#f3f4f6] text-xs font-bold text-[#6b7280]">
                            {String.fromCharCode(65 + idx)}
                          </span>
                          <span>{opt}</span>
                        </span>
                        {answered && isCorrect && (
                          <CheckCircle2 className="h-4 w-4 text-[#10b981] shrink-0" />
                        )}
                        {answered && isPicked && !isCorrect && (
                          <XCircle className="h-4 w-4 text-[#ef4444] shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {answered && q.explanation && (
                  <div className="mt-4 flex items-start gap-2 rounded-xl bg-white p-3.5 text-xs leading-relaxed text-[#374151] border border-[#e5e7eb]">
                    <BookOpen className="h-4 w-4 text-[#25a6eb] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-[#111827]">
                        Explanation:{" "}
                      </span>
                      {q.explanation}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
