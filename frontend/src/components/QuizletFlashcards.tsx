"use client";

import { useState } from "react";
import { Check, ChevronLeft, ChevronRight, RotateCw, X } from "lucide-react";

export interface FlashcardItem {
  id: string;
  exam: string;
  accentColor: string;
  term: string;
  definition: string;
}

const DEFAULT_FLASHCARDS: FlashcardItem[] = [
  {
    id: "fc-1",
    exam: "IOE • Calculus",
    accentColor: "#25a6eb",
    term: "lim(x → 0) sin(ax) / tan(bx)",
    definition: "Equals a / b. Both sin(ax)/ax and tan(bx)/bx approach 1 as x → 0.",
  },
  {
    id: "fc-2",
    exam: "CEE • Zoology",
    accentColor: "#10b981",
    term: "Cardiac Output (CO) Formula",
    definition: "CO = Stroke Volume × Heart Rate (~70 mL × 72 bpm ≈ 5 L/min).",
  },
  {
    id: "fc-3",
    exam: "IOST • Digital Logic",
    accentColor: "#6366f1",
    term: "Universal Logic Gates",
    definition: "NAND and NOR — any boolean function can be built using only NAND or only NOR gates.",
  },
  {
    id: "fc-4",
    exam: "CMAT • Quantitative",
    accentColor: "#f59e0b",
    term: "Price Rise vs Consumption Rule",
    definition: "If price rises by R%, reduce consumption by [R / (100 + R)] × 100% to keep expenditure unchanged.",
  },
  {
    id: "fc-5",
    exam: "Nursing • Clinical",
    accentColor: "#ec4899",
    term: "Normal Saline (0.9% NaCl)",
    definition: "Isotonic IV fluid matching human blood plasma osmolarity (~308 mOsm/L).",
  },
];

export function QuizletFlashcards({ examFilter }: { examFilter?: string }) {
  const cards = examFilter
    ? DEFAULT_FLASHCARDS.filter((c) =>
        c.exam.toLowerCase().startsWith(examFilter.toLowerCase()),
      )
    : DEFAULT_FLASHCARDS;

  const list = cards.length > 0 ? cards : DEFAULT_FLASHCARDS;
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [mastered, setMastered] = useState<Record<string, boolean>>({});

  const safeIdx = idx % list.length;
  const current = list[safeIdx];
  const masteredCount = list.filter((c) => mastered[c.id]).length;

  const next = () => {
    setFlipped(false);
    setIdx((i) => (i + 1) % list.length);
  };

  const prev = () => {
    setFlipped(false);
    setIdx((i) => (i - 1 + list.length) % list.length);
  };

  const mark = (known: boolean) => {
    setMastered((m) => ({ ...m, [current.id]: known }));
    next();
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6 animate-reveal">
      {/* Mastery Progress Bar */}
      <div className="rounded-2xl border border-[#e5e7eb] bg-white p-4 flex items-center justify-between gap-4">
        <div className="text-xs font-semibold text-[#4b5563]">
          Card {safeIdx + 1} of {list.length}
        </div>
        <div className="flex-1 h-2 rounded-full bg-[#f3f4f6] overflow-hidden">
          <div
            className="h-full rounded-full bg-[#10b981] transition-all duration-300"
            style={{ width: `${(masteredCount / list.length) * 100}%` }}
          />
        </div>
        <div className="text-xs font-bold text-[#10b981]">
          {masteredCount}/{list.length} Mastered
        </div>
      </div>

      {/* 3D Flip Card */}
      <div className="perspective-1000">
        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          className={`relative h-72 w-full rounded-3xl transition-transform duration-500 preserve-3d cursor-pointer text-left ${
            flipped ? "rotate-y-180" : ""
          }`}
        >
          {/* Front */}
          <div className="absolute inset-0 flex flex-col justify-between rounded-3xl border border-[#e5e7eb] bg-white p-8 shadow-[0_14px_34px_-16px_rgba(37,166,235,0.22)] backface-hidden">
            <div className="flex items-center justify-between">
              <span
                className="rounded-full px-3 py-1 text-xs font-bold"
                style={{
                  backgroundColor: `${current.accentColor}15`,
                  color: current.accentColor,
                }}
              >
                {current.exam}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-[#9ca3af]">
                <RotateCw className="h-3.5 w-3.5" /> Tap to flip
              </span>
            </div>
            <div className="font-display text-2xl font-bold text-[#111827] text-center px-4">
              {current.term}
            </div>
            <div className="text-center text-xs text-[#9ca3af]">
              Concept / Formula
            </div>
          </div>

          {/* Back */}
          <div className="absolute inset-0 flex flex-col justify-between rounded-3xl border border-[#bae6fd] bg-gradient-to-br from-[#d3edfb]/40 via-white to-[#d1fae5]/30 p-8 shadow-[0_14px_34px_-16px_rgba(16,185,129,0.22)] backface-hidden rotate-y-180">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-[#d1fae5] px-3 py-1 text-xs font-bold text-[#065f46]">
                Answer &amp; Insight
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-[#6b7280]">
                <RotateCw className="h-3.5 w-3.5" /> Tap to flip back
              </span>
            </div>
            <p className="text-base sm:text-lg font-medium leading-relaxed text-[#111827] text-center px-2">
              {current.definition}
            </p>
            <div className="text-center text-xs text-[#6b7280]">
              {current.exam}
            </div>
          </div>
        </button>
      </div>

      {/* Quizlet-style Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={prev}
          className="inline-flex items-center gap-1 rounded-xl border border-[#e5e7eb] bg-white px-4 py-2.5 text-xs font-semibold text-[#374151] hover:bg-[#f9fafb]"
        >
          <ChevronLeft className="h-4 w-4" /> Prev
        </button>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => mark(false)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#fecaca] bg-white px-4 py-2.5 text-xs font-semibold text-[#ef4444] hover:bg-[#fef2f2] transition"
          >
            <X className="h-4 w-4" /> Still learning
          </button>
          <button
            onClick={() => mark(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#10b981] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#059669] transition"
          >
            <Check className="h-4 w-4" /> Got it!
          </button>
        </div>

        <button
          onClick={next}
          className="inline-flex items-center gap-1 rounded-xl border border-[#e5e7eb] bg-white px-4 py-2.5 text-xs font-semibold text-[#374151] hover:bg-[#f9fafb]"
        >
          Next <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
