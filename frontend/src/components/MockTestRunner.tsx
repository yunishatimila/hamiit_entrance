"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  RotateCcw,
  Send,
  XCircle,
} from "lucide-react";
import { MockTestItem, MockTestResult } from "@/lib/types";
import { submitMockTest } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

export function MockTestRunner({ test }: { test: MockTestItem }) {
  const questions = test.questions ?? [];
  const { token } = useAuth();

  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number | null>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(test.durationMinutes * 60);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<MockTestResult | null>(null);

  useEffect(() => {
    if (result) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [result]);

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const handleSubmit = async () => {
    if (submitting) return;
    setSubmitting(true);
    window.dispatchEvent(new Event("hamiit:loading-start"));
    try {
      const timeSpentSeconds = Math.max(
        1,
        test.durationMinutes * 60 - secondsLeft,
      );
      const payload = {
        answers: questions.map((q) => ({
          questionId: q.id,
          selectedIndex: answers[q.id] ?? null,
        })),
        timeSpentSeconds,
      };
      const res = await submitMockTest(test.id, payload, token);
      setResult(res);
    } finally {
      setSubmitting(false);
      window.dispatchEvent(new Event("hamiit:loading-done"));
    }
  };

  const handleRestart = () => {
    setAnswers({});
    setFlagged({});
    setCurrentIdx(0);
    setSecondsLeft(test.durationMinutes * 60);
    setResult(null);
  };

  if (questions.length === 0) {
    return (
      <div className="rounded-2xl border border-[#e5e7eb] bg-white p-10 text-center text-sm text-[#6b7280]">
        No questions available in this mock test yet.
      </div>
    );
  }

  if (result) {
    return (
      <div className="space-y-8">
        {/* Result Summary Card */}
        <div className="rounded-3xl border border-[#e5e7eb] bg-white p-6 sm:p-8 shadow-2xs">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <span className="inline-flex items-center rounded-full bg-[#d1fae5] px-3 py-1 text-xs font-semibold text-[#065f46]">
                Mock Test Completed
              </span>
              <h1 className="mt-3 font-display text-2xl font-bold text-[#111827] sm:text-3xl">
                {test.title}
              </h1>
              <p className="mt-1 text-sm text-[#6b7280]">
                Time spent: {Math.floor(result.timeSpentSeconds / 60)}m{" "}
                {result.timeSpentSeconds % 60}s • Negative marking:{" "}
                {result.negativeMarking > 0 ? `-${result.negativeMarking}` : "None"}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handleRestart}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#e5e7eb] bg-white px-4 py-2.5 text-sm font-semibold text-[#374151] hover:bg-[#f9fafb] transition"
              >
                <RotateCcw className="h-4 w-4" />
                Retake
              </button>
              <Link
                href="/performance"
                className="rounded-xl bg-[#25a6eb] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1e8bc4] transition"
              >
                View Analytics
              </Link>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="rounded-2xl bg-[#d3edfb]/45 p-4 text-center">
              <div className="font-display text-2xl font-bold text-[#1e8bc4]">
                {result.score} / {result.totalMarks}
              </div>
              <div className="mt-1 text-xs font-medium text-[#4b5563]">
                Final Score
              </div>
            </div>
            <div className="rounded-2xl bg-[#d1fae5]/60 p-4 text-center">
              <div className="font-display text-2xl font-bold text-[#065f46]">
                {result.accuracy}%
              </div>
              <div className="mt-1 text-xs font-medium text-[#4b5563]">
                Accuracy
              </div>
            </div>
            <div className="rounded-2xl bg-[#f3f4f6] p-4 text-center">
              <div className="font-display text-2xl font-bold text-[#10b981]">
                {result.correctCount}
              </div>
              <div className="mt-1 text-xs font-medium text-[#4b5563]">
                Correct
              </div>
            </div>
            <div className="rounded-2xl bg-[#f3f4f6] p-4 text-center">
              <div className="font-display text-2xl font-bold text-[#ef4444]">
                {result.wrongCount}
              </div>
              <div className="mt-1 text-xs font-medium text-[#4b5563]">
                Wrong ({result.skippedCount} skipped)
              </div>
            </div>
          </div>
        </div>

        {/* Question-by-Question Review */}
        <div className="space-y-4">
          <h2 className="font-display text-xl font-bold text-[#111827]">
            Answer Review &amp; Explanations
          </h2>
          {result.review.map((item, idx) => (
            <div
              key={item.questionId}
              className="rounded-2xl border border-[#e5e7eb] bg-white p-6"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#25a6eb]">
                  Q{idx + 1} • {item.subject}
                </span>
                {item.isCorrect ? (
                  <span className="inline-flex items-center gap-1 font-semibold text-[#10b981]">
                    <CheckCircle2 className="h-4 w-4" /> Correct
                  </span>
                ) : item.isSkipped ? (
                  <span className="font-semibold text-[#6b7280]">Skipped</span>
                ) : (
                  <span className="inline-flex items-center gap-1 font-semibold text-[#ef4444]">
                    <XCircle className="h-4 w-4" /> Incorrect
                  </span>
                )}
              </div>

              <p className="mt-2 font-semibold text-[#111827]">{item.prompt}</p>

              <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {item.options.map((opt, optIdx) => {
                  const isCorrect = optIdx === item.correctIndex;
                  const isSelected = optIdx === item.selectedIndex;

                  let cls = "border-[#e5e7eb] bg-[#f9fafb] text-[#4b5563]";
                  if (isCorrect) {
                    cls =
                      "border-[#10b981] bg-[#d1fae5]/70 text-[#065f46] font-semibold";
                  } else if (isSelected && !isCorrect) {
                    cls = "border-[#ef4444] bg-[#fee2e2]/70 text-[#991b1b]";
                  }

                  return (
                    <div
                      key={opt}
                      className={`rounded-xl border px-3.5 py-2.5 text-sm ${cls}`}
                    >
                      <span className="font-bold mr-2">
                        {String.fromCharCode(65 + optIdx)}.
                      </span>
                      {opt}
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 rounded-xl bg-[#f3f4f6] p-3.5 text-xs leading-relaxed text-[#374151]">
                <span className="font-semibold text-[#111827]">
                  Explanation:{" "}
                </span>
                {item.explanation}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const currentQ = questions[currentIdx];
  const answeredCount = Object.values(answers).filter(
    (v) => v !== null && v !== undefined,
  ).length;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Main Question Area */}
      <div className="lg:col-span-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#e5e7eb] bg-white px-5 py-4">
          <div>
            <span className="text-xs font-semibold text-[#25a6eb]">
              {test.exam.name} Mock Test
            </span>
            <h1 className="font-display text-base font-bold text-[#111827] sm:text-lg">
              {test.title}
            </h1>
          </div>
          <div className="flex items-center gap-2 rounded-xl bg-[#d3edfb]/60 px-3.5 py-2 text-sm font-bold text-[#1e8bc4]">
            <Clock className="h-4 w-4" />
            <span>{formatTime(secondsLeft)}</span>
          </div>
        </div>

        <div className="rounded-3xl border border-[#e5e7eb] bg-white p-6 sm:p-8 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#6b7280]">
              Question {currentIdx + 1} of {questions.length} •{" "}
              {currentQ.subject?.name ?? "General"}
            </span>
            <button
              onClick={() =>
                setFlagged((prev) => ({
                  ...prev,
                  [currentQ.id]: !prev[currentQ.id],
                }))
              }
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                flagged[currentQ.id]
                  ? "bg-[#fef3c7] text-[#b45309]"
                  : "bg-[#f3f4f6] text-[#6b7280] hover:bg-[#e5e7eb]"
              }`}
            >
              <Flag className="h-3.5 w-3.5" />
              {flagged[currentQ.id] ? "Flagged" : "Flag"}
            </button>
          </div>

          <p className="mt-5 font-display text-lg font-semibold leading-snug text-[#111827]">
            {currentQ.prompt}
          </p>

          <div className="mt-6 space-y-3">
            {currentQ.options.map((opt, idx) => {
              const isSelected = answers[currentQ.id] === idx;
              return (
                <button
                  key={opt}
                  onClick={() =>
                    setAnswers((prev) => ({
                      ...prev,
                      [currentQ.id]: isSelected ? null : idx,
                    }))
                  }
                  className={`w-full flex items-center gap-3.5 rounded-2xl border px-4 py-3.5 text-left text-sm transition-all ${
                    isSelected
                      ? "border-[#25a6eb] bg-[#d3edfb]/45 text-[#111827] font-semibold shadow-2xs"
                      : "border-[#e5e7eb] bg-[#f9fafb] text-[#374151] hover:border-[#bae6fd] hover:bg-white"
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                      isSelected
                        ? "bg-[#25a6eb] text-white"
                        : "bg-white text-[#6b7280] border border-[#e5e7eb]"
                    }`}
                  >
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-8 flex items-center justify-between pt-5 border-t border-[#f3f4f6]">
            <button
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#e5e7eb] bg-white px-4 py-2.5 text-sm font-semibold text-[#374151] disabled:opacity-40 hover:bg-[#f9fafb] transition"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </button>

            {currentIdx < questions.length - 1 ? (
              <button
                onClick={() =>
                  setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#25a6eb] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1e8bc4] transition"
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-xl bg-[#10b981] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#059669] transition"
              >
                <Send className="h-4 w-4" />
                {submitting ? "Submitting..." : "Submit Test"}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Question Palette Sidebar */}
      <aside className="lg:col-span-4">
        <div className="sticky top-24 rounded-2xl border border-[#e5e7eb] bg-white p-6 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-sm font-bold text-[#111827]">
              Question Palette
            </h2>
            <span className="text-xs font-medium text-[#6b7280]">
              {answeredCount}/{questions.length} answered
            </span>
          </div>

          <div className="grid grid-cols-5 gap-2.5">
            {questions.map((q, idx) => {
              const isCurrent = idx === currentIdx;
              const isAnswered =
                answers[q.id] !== null && answers[q.id] !== undefined;
              const isFlag = flagged[q.id];

              let cls =
                "border-[#e5e7eb] bg-[#f9fafb] text-[#4b5563] hover:border-[#bae6fd]";
              if (isCurrent) {
                cls = "border-[#25a6eb] bg-[#25a6eb] text-white font-bold";
              } else if (isFlag) {
                cls = "border-[#f59e0b] bg-[#fef3c7] text-[#b45309] font-semibold";
              } else if (isAnswered) {
                cls = "border-[#10b981] bg-[#d1fae5] text-[#065f46] font-semibold";
              }

              return (
                <button
                  key={q.id}
                  onClick={() => setCurrentIdx(idx)}
                  className={`h-10 rounded-xl border text-xs transition ${cls}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-[#f3f4f6] space-y-2 text-xs text-[#6b7280]">
            <div className="flex items-center justify-between">
              <span>Negative Marking</span>
              <span className="font-semibold text-[#111827]">
                {test.exam.negativeMarking > 0
                  ? `-${test.exam.negativeMarking} per wrong`
                  : "None"}
              </span>
            </div>
          </div>

          <button
            onClick={handleSubmit}
            disabled={submitting}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#10b981] py-3 text-sm font-semibold text-white hover:bg-[#059669] transition"
          >
            <Send className="h-4 w-4" />
            {submitting ? "Grading..." : "Finish & Grade Test"}
          </button>
        </div>
      </aside>
    </div>
  );
}
