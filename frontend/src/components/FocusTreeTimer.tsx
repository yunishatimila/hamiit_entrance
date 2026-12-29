"use client";

import { useEffect, useState } from "react";
import { Pause, Play, RotateCcw, Sparkles, Trees } from "lucide-react";

const PRESETS = [
  { label: "15m Sprint", minutes: 15 },
  { label: "25m Focus", minutes: 25 },
  { label: "45m Deep", minutes: 45 },
];

const TRACKS = ["CEE", "IOE", "IOST", "CMAT", "Nursing"];

export function FocusTreeTimer() {
  const [minutes, setMinutes] = useState(25);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [track, setTrack] = useState("IOE");
  const [treesPlanted, setTreesPlanted] = useState(3);
  const [completedNow, setCompletedNow] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("hamiit_trees_planted");
      if (saved) setTreesPlanted(Number(saved));
    } catch {
      // Ignore storage error
    }
  }, []);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(id);
          setRunning(false);
          setCompletedNow(true);
          setTreesPlanted((count) => {
            const next = count + 1;
            try {
              localStorage.setItem("hamiit_trees_planted", String(next));
            } catch {
              // Ignore
            }
            return next;
          });
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  const totalSeconds = minutes * 60;
  const progress =
    totalSeconds > 0 ? Math.min(1, (totalSeconds - secondsLeft) / totalSeconds) : 0;

  const selectPreset = (m: number) => {
    setRunning(false);
    setCompletedNow(false);
    setMinutes(m);
    setSecondsLeft(m * 60);
  };

  const reset = () => {
    setRunning(false);
    setCompletedNow(false);
    setSecondsLeft(minutes * 60);
  };

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");

  // SVG Ring math
  const radius = 104;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress);

  // Tree growth stage (0 -> 3)
  const stage =
    progress >= 0.85 ? 3 : progress >= 0.45 ? 2 : progress >= 0.15 ? 1 : 0;

  return (
    <div className="rounded-3xl border border-[#e5e7eb] bg-white p-6 sm:p-10 shadow-[0_16px_40px_-20px_rgba(37,166,235,0.2)] animate-reveal">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#f3f4f6] pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#d1fae5] px-3 py-1 text-xs font-semibold text-[#065f46]">
            <Trees className="h-3.5 w-3.5 text-[#10b981]" />
            Forest Focus Mode
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#111827]">
            Stay Distraction-Free, Grow Your Study Forest
          </h2>
        </div>
        <div className="rounded-2xl bg-[#f9fafb] border border-[#e5e7eb] px-4 py-2.5 text-right">
          <div className="text-[11px] font-medium text-[#6b7280]">
            Your Study Forest
          </div>
          <div className="font-display text-lg font-bold text-[#10b981]">
            {treesPlanted} Trees Grown
          </div>
        </div>
      </div>

      {/* Track & Preset Controls */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-1.5">
          {TRACKS.map((t) => (
            <button
              key={t}
              disabled={running}
              onClick={() => setTrack(t)}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                track === t
                  ? "bg-[#25a6eb] text-white"
                  : "bg-[#f3f4f6] text-[#4b5563] hover:bg-[#e5e7eb]"
              } disabled:opacity-60`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="flex gap-1.5">
          {PRESETS.map((p) => (
            <button
              key={p.minutes}
              disabled={running}
              onClick={() => selectPreset(p.minutes)}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                minutes === p.minutes
                  ? "bg-[#111827] text-white"
                  : "border border-[#e5e7eb] bg-white text-[#4b5563] hover:bg-[#f9fafb]"
              } disabled:opacity-60`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tree + Circular Ring */}
      <div className="my-10 flex flex-col items-center justify-center">
        <div className="relative flex h-64 w-64 items-center justify-center">
          <svg className="h-64 w-64 -rotate-90" viewBox="0 0 240 240">
            <circle
              cx="120"
              cy="120"
              r={radius}
              fill="none"
              stroke="#f3f4f6"
              strokeWidth="10"
            />
            <circle
              cx="120"
              cy="120"
              r={radius}
              fill="none"
              stroke={completedNow ? "#10b981" : "#25a6eb"}
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-700 ease-out"
            />
          </svg>

          {/* Growing SVG Tree in center */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <svg
              viewBox="0 0 100 100"
              className="h-28 w-28 transition-transform duration-700"
            >
              {/* Soil */}
              <ellipse cx="50" cy="86" rx="26" ry="5" fill="#e5e7eb" />
              {/* Trunk */}
              <path
                d={
                  stage === 0
                    ? "M50 85 L50 72"
                    : stage === 1
                      ? "M50 85 L50 60"
                      : "M47 85 L49 50 L51 50 L53 85 Z"
                }
                stroke="#78350f"
                strokeWidth={stage < 2 ? 3 : 4}
                strokeLinecap="round"
                fill="#78350f"
              />
              {/* Leaves */}
              {stage >= 0 && (
                <circle
                  cx="50"
                  cy={stage === 0 ? 68 : stage === 1 ? 54 : 44}
                  r={stage === 0 ? 8 : stage === 1 ? 15 : 22}
                  fill="#10b981"
                  opacity="0.9"
                />
              )}
              {stage >= 2 && (
                <>
                  <circle cx="37" cy="50" r="13" fill="#059669" opacity="0.85" />
                  <circle cx="63" cy="50" r="13" fill="#34d399" opacity="0.85" />
                </>
              )}
              {stage === 3 && (
                <>
                  <circle cx="50" cy="30" r="14" fill="#25a6eb" opacity="0.22" />
                  <circle cx="44" cy="39" r="3" fill="#fef3c7" />
                  <circle cx="58" cy="43" r="3" fill="#fef3c7" />
                </>
              )}
            </svg>
            <div className="font-display text-3xl font-bold tracking-tight text-[#111827]">
              {mm}:{ss}
            </div>
            <div className="text-[11px] font-medium text-[#6b7280]">
              {running ? `Focusing on ${track}...` : completedNow ? "Tree grown! +50 XP" : `Ready for ${track}`}
            </div>
          </div>
        </div>

        {completedNow && (
          <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#d1fae5] px-4 py-1.5 text-xs font-semibold text-[#065f46]">
            <Sparkles className="h-3.5 w-3.5 text-[#10b981]" />
            Session complete! You planted a new tree in your study forest.
          </div>
        )}

        <div className="mt-6 flex items-center gap-3">
          <button
            onClick={() => {
              setCompletedNow(false);
              setRunning((r) => !r);
            }}
            className={`inline-flex items-center gap-2 rounded-2xl px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition active:scale-[0.98] ${
              running
                ? "bg-[#f59e0b] hover:bg-[#d97706]"
                : "bg-[#25a6eb] hover:bg-[#1e8bc4]"
            }`}
          >
            {running ? (
              <>
                <Pause className="h-4 w-4" /> Pause Focus
              </>
            ) : (
              <>
                <Play className="h-4 w-4" /> Plant &amp; Start
              </>
            )}
          </button>

          <button
            onClick={reset}
            title="Reset timer"
            className="inline-flex items-center gap-1.5 rounded-2xl border border-[#e5e7eb] bg-white px-4 py-3.5 text-sm font-semibold text-[#4b5563] hover:bg-[#f9fafb] transition"
          >
            <RotateCcw className="h-4 w-4" />
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
