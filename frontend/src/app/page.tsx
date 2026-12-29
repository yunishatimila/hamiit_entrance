import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Clock,
  Sparkles,
  Target,
  Timer,
  Trees,
  Layers,
} from "lucide-react";
import { getExams, getMockTests, getResources } from "@/lib/api";
import { ExamCard } from "@/components/ExamCard";
import { HeroSampleQuiz } from "@/components/HeroSampleQuiz";
import {
  formatDifficultyLabel,
  getDifficultyBadgeClass,
  getExamBadgeClass,
} from "@/lib/exam-theme";

export default async function HomePage() {
  const [exams, mockTests, resources] = await Promise.all([
    getExams(),
    getMockTests(),
    getResources(),
  ]);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#e5e7eb] bg-gradient-to-b from-[#d3edfb]/40 via-white to-[#f9fafb]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#bae6fd] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1e8bc4] shadow-2xs">
                <Sparkles className="h-3.5 w-3.5 text-[#25a6eb]" />
                <span>CEE • IOE • IOST • CMAT • Nursing</span>
              </div>

              <h1 className="font-display text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl lg:text-[2.65rem] xl:text-[2.85rem] lg:leading-[1.14]">
                Study calm, practice smart,{" "}
                <span className="text-[#25a6eb]">crack your entrance.</span>
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-[#4b5563] sm:text-lg">
                HamiIT Entrance brings Nepal&apos;s top entrance exams into one
                clean, distraction-free workspace. Solve real pattern MCQs,
                take timed mock tests, and track your accuracy every day.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  href="/exams"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#25a6eb] px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-[#1e8bc4] active:scale-[0.98] transition-all"
                >
                  Choose Your Exam
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/mock-tests"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#e5e7eb] bg-white px-6 py-3.5 text-sm font-semibold text-[#111827] hover:border-[#bae6fd] hover:bg-[#f9fafb] transition-all"
                >
                  <Timer className="h-4 w-4 text-[#10b981]" />
                  Take a Mock Test
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-3 text-xs font-medium text-[#6b7280]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#10b981]" />
                  Negative-marking simulation
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#10b981]" />
                  Instant step-by-step explanations
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#10b981]" />
                  100% Free for students
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <HeroSampleQuiz />
            </div>
          </div>
        </div>
      </section>

      {/* Entrance Exam Categories */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#25a6eb]">
              5 Dedicated Tracks
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#111827] sm:text-3xl">
              Pick your entrance exam
            </h2>
            <p className="mt-1.5 text-sm text-[#6b7280]">
              Structured subjects, weightage breakdown, and curated mock sets for every stream.
            </p>
          </div>
          <Link
            href="/exams"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#25a6eb] hover:text-[#1e8bc4] transition"
          >
            View all exams
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {exams.map((exam) => (
            <ExamCard key={exam.id} exam={exam} />
          ))}

          {/* 6th Balanced Card */}
          <Link
            href="/mock-tests"
            className="group relative flex flex-col justify-between rounded-2xl border border-dashed border-[#bae6fd] bg-[#f8fbff] p-6 text-left transition-all duration-200 hover:-translate-y-1 hover:border-[#25a6eb] hover:bg-white hover:shadow-[0_12px_28px_-8px_rgba(37,166,235,0.14)]"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#bae6fd] bg-white px-3 py-1 text-xs font-bold text-[#1e8bc4]">
                  <Timer className="h-3.5 w-3.5 text-[#25a6eb]" />
                  All Tracks
                </span>
                <span className="rounded-full bg-[#e5e7eb]/70 px-2.5 py-1 text-xs font-medium text-[#4b5563]">
                  Mixed Mode
                </span>
              </div>

              <h3 className="mt-4 font-display text-lg font-semibold text-[#111827] group-hover:text-[#25a6eb] transition-colors">
                Compare Exams &amp; Custom Mocks
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#6b7280]">
                Not sure where to start? Browse full-length timed mock tests across all 5 entrance tracks.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#e5e7eb]/70 flex items-center justify-between text-xs text-[#6b7280]">
              <span>Timed simulation &amp; instant analytics</span>
              <span className="inline-flex items-center gap-1 font-semibold text-[#25a6eb] group-hover:translate-x-0.5 transition-transform">
                Browse Mocks
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>
        </div>

        {/* Modular Study Tools Strip */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Link
            href="/focus"
            className="group flex items-center gap-4 rounded-2xl border border-[#e5e7eb] bg-white p-5 transition hover:-translate-y-0.5 hover:border-[#bae6fd] hover:shadow-sm"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#d3edfb]/70 text-[#25a6eb]">
              <Trees className="h-5 w-5" />
            </div>
            <div>
              <div className="font-display text-sm font-bold text-[#111827] group-hover:text-[#25a6eb] transition-colors">
                Forest Focus Timer
              </div>
              <p className="text-xs text-[#6b7280]">
                Grow a tree while studying distraction-free
              </p>
            </div>
          </Link>

          <Link
            href="/resources"
            className="group flex items-center gap-4 rounded-2xl border border-[#e5e7eb] bg-white p-5 transition hover:-translate-y-0.5 hover:border-[#bae6fd] hover:shadow-sm"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#d3edfb] text-[#25a6eb]">
              <Layers className="h-5 w-5" />
            </div>
            <div>
              <div className="font-display text-sm font-bold text-[#111827] group-hover:text-[#25a6eb] transition-colors">
                3D Flashcards &amp; Notes
              </div>
              <p className="text-xs text-[#6b7280]">
                Flip formulas &amp; high-yield entrance concepts
              </p>
            </div>
          </Link>

          <Link
            href="/performance"
            className="group flex items-center gap-4 rounded-2xl border border-[#e5e7eb] bg-white p-5 transition hover:-translate-y-0.5 hover:border-[#bae6fd] hover:shadow-sm"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#d3edfb]/70 text-[#25a6eb]">
              <BarChart3 className="h-5 w-5" />
            </div>
            <div>
              <div className="font-display text-sm font-bold text-[#111827] group-hover:text-[#25a6eb] transition-colors">
                Streaks, XP &amp; Analytics
              </div>
              <p className="text-xs text-[#6b7280]">
                Track accuracy, daily streaks &amp; level progress
              </p>
            </div>
          </Link>
        </div>
      </section>

      {/* Mock Tests & Study Resources */}
      <section className="border-y border-[#e5e7eb] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            {/* Mock Tests */}
            <div>
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#25a6eb]">
                    Timed Simulation
                  </span>
                  <h2 className="mt-1 font-display text-2xl font-bold text-[#111827]">
                    Featured Mock Tests
                  </h2>
                </div>
                <Link
                  href="/mock-tests"
                  className="text-sm font-semibold text-[#25a6eb] hover:text-[#1e8bc4]"
                >
                  All mocks →
                </Link>
              </div>

              <div className="mt-6 space-y-4">
                {mockTests.slice(0, 3).map((mt) => (
                  <Link
                    key={mt.id}
                    href={`/mock-tests/${mt.id}`}
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-[#e5e7eb] bg-[#f9fafb] p-5 transition-all hover:border-[#bae6fd] hover:bg-white hover:shadow-sm"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span
                          className={`rounded-lg px-2.5 py-0.5 text-xs font-bold ${getExamBadgeClass(
                            mt.exam.slug,
                          )}`}
                        >
                          {mt.exam.name}
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${getDifficultyBadgeClass(
                            mt.difficulty,
                          )}`}
                        >
                          {formatDifficultyLabel(mt.difficulty)}
                        </span>
                      </div>
                      <h3 className="font-display text-base font-semibold text-[#111827] group-hover:text-[#25a6eb] transition-colors">
                        {mt.title}
                      </h3>
                      <div className="flex items-center gap-4 text-xs text-[#6b7280]">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          {mt.durationMinutes} mins
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Target className="h-3.5 w-3.5" />
                          {mt._count?.questions ?? mt.totalMarks} Questions
                        </span>
                      </div>
                    </div>
                    <span className="rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-[#25a6eb] border border-[#e5e7eb] group-hover:bg-[#25a6eb] group-hover:text-white group-hover:border-[#25a6eb] transition">
                      Start
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Study Resources */}
            <div>
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#10b981]">
                    High-Yield Notes
                  </span>
                  <h2 className="mt-1 font-display text-2xl font-bold text-[#111827]">
                    Study Resources
                  </h2>
                </div>
                <Link
                  href="/resources"
                  className="text-sm font-semibold text-[#25a6eb] hover:text-[#1e8bc4]"
                >
                  Browse all →
                </Link>
              </div>

              <div className="mt-6 space-y-4">
                {resources.slice(0, 3).map((res) => (
                  <Link
                    key={res.id}
                    href={`/resources?exam=${res.exam.slug}`}
                    className="group flex items-start justify-between gap-4 rounded-2xl border border-[#e5e7eb] bg-[#f9fafb] p-5 transition-all hover:border-[#bae6fd] hover:bg-white hover:shadow-sm"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span
                          className={`rounded-lg px-2.5 py-0.5 text-xs font-semibold ${getExamBadgeClass(
                            res.exam.slug,
                          )}`}
                        >
                          {res.exam.name}
                        </span>
                        <span className="rounded-lg bg-[#e5e7eb]/70 px-2 py-0.5 text-[11px] font-medium text-[#4b5563]">
                          {res.type.replace("_", " ")}
                        </span>
                      </div>
                      <h3 className="font-display text-base font-semibold text-[#111827] group-hover:text-[#25a6eb] transition-colors">
                        {res.title}
                      </h3>
                      <p className="text-xs text-[#6b7280] line-clamp-1">
                        {res.summary}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1 text-xs font-medium text-[#6b7280]">
                      <BookOpen className="h-4 w-4 text-[#10b981]" />
                      {res.readMinutes}m
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Performance Tracking Banner */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-[#25a6eb] to-[#1e8bc4] p-8 sm:p-12 text-white shadow-[0_20px_40px_-15px_rgba(37,166,235,0.4)]">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
                <BarChart3 className="h-3.5 w-3.5" />
                Smart Performance Analytics
              </div>
              <h2 className="font-display text-2xl font-bold sm:text-3xl">
                Know your weak chapters before exam day.
              </h2>
              <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                Track your daily study streak, subject-wise accuracy, time per
                question, and mock test progress in one clean dashboard.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/performance"
                className="rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-[#1e8bc4] shadow-sm hover:bg-[#f9fafb] transition"
              >
                Open Performance Tracker
              </Link>
              <Link
                href="/auth"
                className="rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/20 transition"
              >
                Create Free Account
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
