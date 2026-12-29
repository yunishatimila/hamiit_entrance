"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Clock,
  Flame,
  Sparkles,
  Timer,
  Trees,
  TrendingUp,
} from "lucide-react";
import { getPerformanceOverview } from "@/lib/api";
import { PerformanceOverview } from "@/lib/types";
import { useAuth } from "@/context/AuthContext";
import { CardSkeleton } from "@/components/Skeletons";
import { StudyTodoList } from "@/components/StudyTodoList";

const WEEK_DAYS = ["M", "T", "W", "T", "F", "S", "S"];

export default function PerformancePage() {
  const { token, user } = useAuth();
  const [data, setData] = useState<PerformanceOverview | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPerformanceOverview(token)
      .then(setData)
      .finally(() => setLoading(false));
  }, [token]);

  if (loading || !data) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
      </div>
    );
  }

  const displayUser = user ?? data.user;
  const level = Math.floor(displayUser.totalXp / 500) + 1;
  const levelXp = displayUser.totalXp % 500;
  const levelPct = Math.min(100, Math.round((levelXp / 500) * 100));
  const activeStreakDays = Math.min(7, Math.max(1, displayUser.streakDays));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      {/* Notion-style Workspace Header */}
      <div className="rounded-3xl border border-[#e5e7eb] bg-white p-6 sm:p-8 shadow-2xs animate-reveal">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#d3edfb] px-3 py-1 text-xs font-semibold text-[#1e8bc4]">
              <BarChart3 className="h-3.5 w-3.5" />
              Study Workspace
            </div>
            <h1 className="mt-3 font-display text-3xl font-bold text-[#111827]">
              {displayUser.name.split(" ")[0]}&apos;s Entrance Dashboard
            </h1>
            <p className="mt-1 text-sm text-[#6b7280]">
              Notion-style clarity for your mock history, paired with daily streak &amp; XP milestones.
            </p>
          </div>

          {/* Notion Quick-Action Blocks */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <Link
              href="/exams"
              className="flex items-center gap-2 rounded-xl border border-[#e5e7eb] bg-[#f9fafb] px-3.5 py-2.5 text-xs font-semibold text-[#111827] hover:border-[#bae6fd] hover:bg-white transition"
            >
              <Sparkles className="h-4 w-4 text-[#25a6eb]" />
              All Exams
            </Link>
            <Link
              href="/mock-tests"
              className="flex items-center gap-2 rounded-xl border border-[#e5e7eb] bg-[#f9fafb] px-3.5 py-2.5 text-xs font-semibold text-[#111827] hover:border-[#bae6fd] hover:bg-white transition"
            >
              <Timer className="h-4 w-4 text-[#6366f1]" />
              Mock Test
            </Link>
            <Link
              href="/focus"
              className="flex items-center gap-2 rounded-xl border border-[#e5e7eb] bg-[#f9fafb] px-3.5 py-2.5 text-xs font-semibold text-[#111827] hover:border-[#bae6fd] hover:bg-white transition"
            >
              <Trees className="h-4 w-4 text-[#10b981]" />
              Focus Tree
            </Link>
            <Link
              href="/resources"
              className="flex items-center gap-2 rounded-xl border border-[#e5e7eb] bg-[#f9fafb] px-3.5 py-2.5 text-xs font-semibold text-[#111827] hover:border-[#bae6fd] hover:bg-white transition"
            >
              <BookOpen className="h-4 w-4 text-[#f59e0b]" />
              Flashcards
            </Link>
          </div>
        </div>

        {/* Duolingo-style Streak & XP Level Strip */}
        <div className="mt-6 pt-6 border-t border-[#f3f4f6] grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="flex items-center justify-between gap-4 rounded-2xl bg-[#d1fae5]/45 border border-[#a7f3d0] p-4">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#065f46]">
                <Flame className="h-4 w-4 text-[#10b981]" />
                {displayUser.streakDays} Day Study Streak
              </div>
              <p className="mt-1 text-xs text-[#047857]">
                Keep practicing daily to protect your streak!
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              {WEEK_DAYS.map((day, i) => {
                const active = i < activeStreakDays;
                return (
                  <div
                    key={`${day}-${i}`}
                    className={`flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-bold ${
                      active
                        ? "bg-[#10b981] text-white shadow-2xs"
                        : "bg-white text-[#9ca3af] border border-[#e5e7eb]"
                    }`}
                  >
                    {day}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col justify-center rounded-2xl bg-[#d3edfb]/45 border border-[#bae6fd] p-4">
            <div className="flex items-center justify-between text-xs font-bold text-[#1e8bc4]">
              <span className="inline-flex items-center gap-1.5">
                <Award className="h-4 w-4 text-[#25a6eb]" />
                Level {level} Scholar • {displayUser.totalXp} XP
              </span>
              <span>{levelXp} / 500 XP to Lv.{level + 1}</span>
            </div>
            <div className="mt-2.5 h-2.5 w-full rounded-full bg-white overflow-hidden border border-[#bae6fd]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#25a6eb] to-[#10b981] transition-all duration-500"
                style={{ width: `${levelPct}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 animate-reveal-delay-1">
        <div className="rounded-2xl border border-[#e5e7eb] bg-white p-5">
          <div className="flex items-center justify-between text-xs font-medium text-[#6b7280]">
            <span>Average Accuracy</span>
            <TrendingUp className="h-4 w-4 text-[#10b981]" />
          </div>
          <div className="mt-2 font-display text-3xl font-bold text-[#111827]">
            {data.summary.avgAccuracy}%
          </div>
        </div>
        <div className="rounded-2xl border border-[#e5e7eb] bg-white p-5">
          <div className="flex items-center justify-between text-xs font-medium text-[#6b7280]">
            <span>Tests Completed</span>
            <CheckCircle2 className="h-4 w-4 text-[#25a6eb]" />
          </div>
          <div className="mt-2 font-display text-3xl font-bold text-[#111827]">
            {data.summary.totalAttempts}
          </div>
        </div>
        <div className="rounded-2xl border border-[#e5e7eb] bg-white p-5">
          <div className="flex items-center justify-between text-xs font-medium text-[#6b7280]">
            <span>Questions Solved</span>
            <Award className="h-4 w-4 text-[#6366f1]" />
          </div>
          <div className="mt-2 font-display text-3xl font-bold text-[#111827]">
            {data.summary.totalQuestionsSolved}
          </div>
        </div>
        <div className="rounded-2xl border border-[#e5e7eb] bg-white p-5">
          <div className="flex items-center justify-between text-xs font-medium text-[#6b7280]">
            <span>Focused Study</span>
            <Clock className="h-4 w-4 text-[#f59e0b]" />
          </div>
          <div className="mt-2 font-display text-3xl font-bold text-[#111827]">
            {data.summary.totalTimeMinutes}m
          </div>
        </div>
      </div>

      {/* Study To-Do List */}
      <StudyTodoList />

      {/* Breakdown & Recent Attempts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 animate-reveal-delay-2">
        <div className="lg:col-span-5 rounded-2xl border border-[#e5e7eb] bg-white p-6">
          <h2 className="font-display text-lg font-bold text-[#111827]">
            Accuracy by Entrance Track
          </h2>
          <div className="mt-5 space-y-5">
            {data.examBreakdown.map((item) => (
              <div key={item.slug} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-[#111827]">
                    {item.name}
                  </span>
                  <span className="text-xs font-semibold text-[#4b5563]">
                    {item.averageAccuracy}% ({item.attempts} tests)
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-[#f3f4f6] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${item.averageAccuracy}%`,
                      backgroundColor: item.accentColor,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-[#e5e7eb] bg-white p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-[#111827]">
              Recent Mock &amp; Practice Attempts
            </h2>
            <Link
              href="/mock-tests"
              className="text-xs font-semibold text-[#25a6eb] hover:text-[#1e8bc4]"
            >
              Take another mock →
            </Link>
          </div>

          <div className="mt-5 space-y-3">
            {data.recentAttempts.map((att) => (
              <div
                key={att.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#f3f4f6] bg-[#f9fafb] p-4"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className="rounded-md px-2 py-0.5 text-[11px] font-bold"
                      style={{
                        backgroundColor: `${att.exam.accentColor}15`,
                        color: att.exam.accentColor,
                      }}
                    >
                      {att.exam.name}
                    </span>
                    <span className="text-xs text-[#6b7280]">{att.mode}</span>
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[#111827]">
                    {att.mockTest?.title ?? `${att.exam.name} Practice Session`}
                  </div>
                </div>

                <div className="flex items-center gap-4 text-right">
                  <div>
                    <div className="font-display text-sm font-bold text-[#111827]">
                      {att.score} / {att.totalMarks}
                    </div>
                    <div className="text-[11px] text-[#10b981] font-semibold">
                      {att.accuracy}% accuracy
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
