"use client";

import { useState } from "react";
import { CheckCircle2, XCircle, Sparkles } from "lucide-react";
import { MathText } from "@/components/MathText";
import {
  formatDifficultyLabel,
  getDifficultyBadgeClass,
  getExamBadgeClass,
} from "@/lib/exam-theme";

const SAMPLE_QUESTION = {
  examSlug: "ioe",
  exam: "IOE • Mathematics",
  difficulty: "MEDIUM",
  prompt: "What is the value of $\\lim_{x \\to 0} \\frac{\\sin 5x}{\\tan 3x}$?",
  options: ["$\\frac{3}{5}$", "$\\frac{5}{3}$", "$1$", "$0$"],
  correctIndex: 1,
  explanation:
    "Since $\\frac{\\sin(ax)}{ax} \\to 1$ and $\\frac{\\tan(bx)}{bx} \\to 1$ as $x \\to 0$, the limit simplifies directly to $\\frac{5}{3}$.",
};

export function HeroSampleQuiz() {
  const [selected, setSelected] = useState<number | null>(null);
  const answered = selected !== null;

  return (
    <div className="relative">
      {/* Soft ambient glow behind the interactive card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-[#bae6fd]/45 via-[#d3edfb]/30 to-transparent blur-2xl"
      />

      <div className="relative rounded-3xl border border-[#bae6fd]/80 bg-white p-6 shadow-[0_24px_60px_-15px_rgba(37,166,235,0.22)]">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${getExamBadgeClass(
                SAMPLE_QUESTION.examSlug,
              )}`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              {SAMPLE_QUESTION.exam}
            </span>
            <span
              className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${getDifficultyBadgeClass(
                SAMPLE_QUESTION.difficulty,
              )}`}
            >
              {formatDifficultyLabel(SAMPLE_QUESTION.difficulty)}
            </span>
          </div>
          <span className="text-xs font-medium text-[#6b7280]">
            Try a live question
          </span>
        </div>

        <p className="mt-4 font-display text-base font-semibold leading-relaxed text-[#111827]">
          <MathText text={SAMPLE_QUESTION.prompt} />
        </p>

        <div className="mt-4 space-y-2.5">
          {SAMPLE_QUESTION.options.map((opt, idx) => {
            const isSelected = selected === idx;
            const isCorrect = idx === SAMPLE_QUESTION.correctIndex;

            let style =
              "border-[#e5e7eb] bg-[#f9fafb] text-[#374151] hover:border-[#bae6fd] hover:bg-[#f0f9ff]";
            if (answered) {
              if (isCorrect) {
                style =
                  "border-[#10b981] bg-[#d1fae5]/55 text-[#065f46] font-semibold";
              } else if (isSelected) {
                style = "border-[#ef4444] bg-[#fee2e2]/55 text-[#991b1b]";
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
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white text-xs font-bold text-[#6b7280] border border-[#e5e7eb]/70">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <MathText text={opt} />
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
          <div className="mt-4 rounded-xl border border-[#e5e7eb] bg-[#f9fafb] p-3.5 text-xs leading-relaxed text-[#374151]">
            <span className="font-semibold text-[#111827]">Explanation: </span>
            <MathText text={SAMPLE_QUESTION.explanation} />
          </div>
        ) : (
          <p className="mt-4 text-center text-xs text-[#9ca3af]">
            Tap an option above to see instant feedback
          </p>
        )}
      </div>
    </div>
  );
}
