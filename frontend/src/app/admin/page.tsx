"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Activity,
  AlertCircle,
  BookOpen,
  FileQuestion,
  GraduationCap,
  Timer,
  Users,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { AdminStatsResponse, getAdminStats } from "@/lib/api";
import { CardSkeleton } from "@/components/Skeletons";

const FALLBACK_ADMIN_STATS: AdminStatsResponse = {
  counts: {
    viewers: 1,
    admins: 1,
    exams: 5,
    questions: 22,
    mockTests: 5,
    resources: 5,
    attempts: 2,
  },
  recentAttempts: [
    {
      id: "demo-att-1",
      score: 4.9,
      totalMarks: 5,
      accuracy: 98,
      completedAt: new Date().toISOString(),
      user: { name: "Aarav Adhikari", email: "aarav@hamiit.com" },
      exam: { name: "IOE", slug: "ioe", accentColor: "#25a6eb" },
      mockTest: { title: "IOE Pulchowk Prep — Model Set #1" },
    },
  ],
};

export default function AdminOverviewPage() {
  const { token, logout } = useAuth();
  const [stats, setStats] = useState<AdminStatsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [offlineReason, setOfflineReason] = useState<string | null>(null);

  useEffect(() => {
    if (!token) return;
    if (token === "demo-token") {
      setStats(FALLBACK_ADMIN_STATS);
      setOfflineReason(
        "You signed in while the backend API was offline. Start the backend on port 4000 and sign in again for live NeonDB data.",
      );
      setLoading(false);
      return;
    }

    getAdminStats(token)
      .then((res) => {
        setStats(res);
        setOfflineReason(null);
      })
      .catch(() => {
        setStats(FALLBACK_ADMIN_STATS);
        setOfflineReason(
          "Could not reach the NestJS API on port 4000 (or your session expired). Showing preview data.",
        );
      })
      .finally(() => setLoading(false));
  }, [token]);

  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
      </div>
    );
  }

  const displayStats = stats ?? FALLBACK_ADMIN_STATS;

  const cards = [
    {
      label: "Registered Viewers",
      value: displayStats.counts.viewers,
      icon: Users,
      color: "#25a6eb",
      href: "/admin/users",
    },
    {
      label: "Question Bank",
      value: displayStats.counts.questions,
      icon: FileQuestion,
      color: "#10b981",
      href: "/admin/questions",
    },
    {
      label: "Study Resources",
      value: displayStats.counts.resources,
      icon: BookOpen,
      color: "#6366f1",
      href: "/admin/resources",
    },
    {
      label: "Mock Tests",
      value: displayStats.counts.mockTests,
      icon: Timer,
      color: "#f59e0b",
      href: "/mock-tests",
    },
    {
      label: "Exam Tracks",
      value: displayStats.counts.exams,
      icon: GraduationCap,
      color: "#ec4899",
      href: "/exams",
    },
    {
      label: "Total Test Attempts",
      value: displayStats.counts.attempts,
      icon: Activity,
      color: "#0ea5e9",
      href: "/admin",
    },
  ];

  return (
    <div className="space-y-6">
      {offlineReason && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#fde68a] bg-[#fef3c7]/60 px-5 py-3.5 text-xs text-[#92400e]">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0 text-[#d97706]" />
            <span>{offlineReason}</span>
          </div>
          <Link
            href="/auth"
            onClick={() => logout()}
            className="rounded-lg bg-[#111827] px-3 py-1.5 font-semibold text-white hover:bg-[#1f2937] transition"
          >
            Re-sign in
          </Link>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <Link
              key={c.label}
              href={c.href}
              className="rounded-2xl border border-[#e5e7eb] bg-white p-5 shadow-2xs transition hover:-translate-y-0.5 hover:border-[#bae6fd]"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#6b7280]">
                  {c.label}
                </span>
                <Icon className="h-4 w-4" style={{ color: c.color }} />
              </div>
              <div className="mt-2 font-display text-3xl font-bold text-[#111827]">
                {c.value}
              </div>
            </Link>
          );
        })}
      </div>

      <div className="rounded-2xl border border-[#e5e7eb] bg-white p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display text-base font-bold text-[#111827]">
            Recent Student Attempts
          </h3>
          <Link
            href="/admin/questions"
            className="text-xs font-semibold text-[#25a6eb] hover:text-[#1e8bc4]"
          >
            + Add Question
          </Link>
        </div>

        {displayStats.recentAttempts.length === 0 ? (
          <p className="text-sm text-[#6b7280]">No test attempts recorded yet.</p>
        ) : (
          <div className="space-y-3">
            {displayStats.recentAttempts.map((att) => (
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
                    <span className="text-xs font-semibold text-[#111827]">
                      {att.user?.name ?? "Guest Viewer"}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#6b7280]">
                    {att.mockTest?.title ?? `${att.exam.name} Practice`}
                  </p>
                </div>

                <div className="text-right">
                  <div className="font-display text-sm font-bold text-[#111827]">
                    {att.score} / {att.totalMarks}
                  </div>
                  <div className="text-[11px] font-semibold text-[#10b981]">
                    {att.accuracy}% accuracy
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
