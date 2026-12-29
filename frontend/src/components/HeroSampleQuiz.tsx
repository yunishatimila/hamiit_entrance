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
      {/* Soft Ice Blue ambient glow behind the interactive card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-[#CFE9FC]/70 via-[#E8F8F5]/50 to-transparent blur-2xl"
      />

      <div className="relative rounded-3xl border border-[#CFE9FC] bg-[#FFFFFF] p-6 sm:p-7 shadow-[0_24px_60px_-15px_rgba(43,149,246,0.2)]">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${getExamBadgeClass(
                SAMPLE_QUESTION.examSlug,
              )}`}
            >
              <Sparkles className="h-3.5 w-3.5 text-[#1FC2A8]" />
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
          <span className="text-xs font-medium text-[#64748B]">
            Try a live question
          </span>
        </div>

        <p className="mt-4 font-display text-base font-semibold leading-relaxed text-[#0F172A]">
          <MathText text={SAMPLE_QUESTION.prompt} />
        </p>

        <div className="mt-4 space-y-2.5">
          {SAMPLE_QUESTION.options.map((opt, idx) => {
            const isSelected = selected === idx;
            const isCorrect = idx === SAMPLE_QUESTION.correctIndex;

            let style =
              "border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#2B95F6]/50 hover:bg-[#CFE9FC]/25";
            if (answered) {
              if (isCorrect) {
                style =
                  "border-[#1FC2A8] bg-[#E8F8F5] text-[#157F71] font-semibold";
              } else if (isSelected) {
                style = "border-[#ef4444] bg-[#fee2e2]/55 text-[#991b1b]";
              } else {
                style = "border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B]";
              }
            }

            return (
              <button
                key={opt}
                onClick={() => setSelected(idx)}
                className={`w-full flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm transition-all duration-150 ${style}`}
              >
                <span className="flex items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#FFFFFF] text-xs font-bold text-[#64748B] border border-[#E2E8F0]">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <MathText text={opt} />
                </span>
                {answered && isCorrect && (
                  <CheckCircle2 className="h-4 w-4 text-[#1FC2A8] shrink-0" />
                )}
                {answered && isSelected && !isCorrect && (
                  <XCircle className="h-4 w-4 text-[#ef4444] shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {answered ? (
          <div className="mt-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 text-xs leading-relaxed text-[#475569]">
            <span className="font-semibold text-[#0F172A]">Explanation: </span>
            <MathText text={SAMPLE_QUESTION.explanation} />
          </div>
        ) : (
          <p className="mt-4 text-center text-xs text-[#64748B]">
            Tap an option above to see instant feedback
          </p>
        )}
      </div>
    </div>
  );
}
