"use client";

import { useState } from "react";
import { CheckCircle2, XCircle, Sparkles } from "lucide-react";

const SAMPLE_QUESTION = {
  exam: "IOE • Mathematics",
  prompt: "What is the value of lim(x → 0) (sin 5x) / (tan 3x)?",
  options: ["3 / 5", "5 / 3", "1", "0"],
  correctIndex: 1,
  explanation:
    "Since sin(ax)/ax → 1 and tan(bx)/bx → 1 as x → 0, the limit simplifies directly to 5/3.",
};

export function HeroSampleQuiz() {
  const [selected, setSelected] = useState<number | null>(null);
  const answered = selected !== null;

  return (
    <div className="rounded-3xl border border-[#e5e7eb] bg-white p-6 shadow-[0_20px_50px_-15px_rgba(37,166,235,0.16)]">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#d3edfb] px-3 py-1 text-xs font-semibold text-[#1e8bc4]">
          <Sparkles className="h-3.5 w-3.5" />
          {SAMPLE_QUESTION.exam}
        </span>
        <span className="text-xs font-medium text-[#6b7280]">
          Try a live question
        </span>
      </div>

      <p className="mt-4 font-display text-base font-semibold leading-snug text-[#111827]">
        {SAMPLE_QUESTION.prompt}
      </p>

      <div className="mt-4 space-y-2.5">
        {SAMPLE_QUESTION.options.map((opt, idx) => {
          const isSelected = selected === idx;
          const isCorrect = idx === SAMPLE_QUESTION.correctIndex;

          let style =
            "border-[#e5e7eb] bg-[#f9fafb] text-[#374151] hover:border-[#bae6fd] hover:bg-[#d3edfb]/30";
          if (answered) {
            if (isCorrect) {
              style =
                "border-[#10b981] bg-[#d1fae5]/60 text-[#065f46] font-semibold";
            } else if (isSelected) {
              style = "border-[#ef4444] bg-[#fee2e2]/60 text-[#991b1b]";
            } else {
              style = "border-[#f3f4f6] bg-[#f9fafb] text-[#9ca3af]";
            }
          }

          return (
            <button
              key={opt}
              onClick={() => setSelected(idx)}
              className={`w-full flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm transition-all duration-150 ${style}`}
            >
              <span className="flex items-center gap-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-white text-xs font-bold text-[#6b7280] shadow-2xs">
                  {String.fromCharCode(65 + idx)}
                </span>
                {opt}
              </span>
              {answered && isCorrect && (
                <CheckCircle2 className="h-4 w-4 text-[#10b981] shrink-0" />
              )}
              {answered && isSelected && !isCorrect && (
                <XCircle className="h-4 w-4 text-[#ef4444] shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      {answered ? (
        <div className="mt-4 rounded-xl bg-[#f3f4f6] p-3.5 text-xs leading-relaxed text-[#374151]">
          <span className="font-semibold text-[#111827]">Explanation: </span>
          {SAMPLE_QUESTION.explanation}
        </div>
      ) : (
        <p className="mt-4 text-center text-xs text-[#9ca3af]">
          Tap an option above to see instant feedback
        </p>
      )}
    </div>
  );
}
