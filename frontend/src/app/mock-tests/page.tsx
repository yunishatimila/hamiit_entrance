import Link from "next/link";
import { Clock, Play, Target, Timer } from "lucide-react";
import { getExams, getMockTests } from "@/lib/api";
import {
  formatDifficultyLabel,
  getDifficultyBadgeClass,
  getExamBadgeClass,
} from "@/lib/exam-theme";

export default async function MockTestsPage({
  searchParams,
}: {
  searchParams: Promise<{ exam?: string }>;
}) {
  const { exam } = await searchParams;
  const [exams, mockTests] = await Promise.all([
    getExams(),
    getMockTests(exam),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-[#d3edfb] px-3 py-1 text-xs font-semibold text-[#1e8bc4]">
            <Timer className="h-3.5 w-3.5" />
            Exam-Day Simulation
          </div>
          <h1 className="mt-3 font-display text-3xl font-bold text-[#111827] sm:text-4xl">
            Timed Mock Tests
          </h1>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#6b7280]">
            Practice under real entrance exam conditions with countdown timers,
            question palettes, negative marking, and instant answer reviews.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2">
          <Link
            href="/mock-tests"
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
              !exam
                ? "bg-[#25a6eb] text-white shadow-xs"
                : "bg-white border border-[#e5e7eb] text-[#4b5563] hover:bg-[#f3f4f6]"
            }`}
          >
            All Exams
          </Link>
          {exams.map((e) => (
            <Link
              key={e.id}
              href={`/mock-tests?exam=${e.slug}`}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                exam === e.slug
                  ? "bg-[#25a6eb] text-white shadow-xs"
                  : "bg-white border border-[#e5e7eb] text-[#4b5563] hover:bg-[#f3f4f6]"
              }`}
            >
              {e.name}
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {mockTests.map((mt) => (
          <div
            key={mt.id}
            className="flex flex-col justify-between rounded-2xl border border-[#e5e7eb] bg-white p-6 shadow-2xs transition-all hover:-translate-y-1 hover:border-[#bae6fd] hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`rounded-xl px-3 py-1 text-xs font-bold ${getExamBadgeClass(
                    mt.exam.slug,
                  )}`}
                >
                  {mt.exam.name}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${getDifficultyBadgeClass(
                    mt.difficulty,
                  )}`}
                >
                  {formatDifficultyLabel(mt.difficulty)}
                </span>
              </div>

              <h2 className="mt-4 font-display text-lg font-bold text-[#111827]">
                {mt.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#6b7280]">
                {mt.description}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#f3f4f6]">
              <div className="flex items-center justify-between text-xs text-[#6b7280] mb-4">
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-[#25a6eb]" />
                  {mt.durationMinutes} mins
                </span>
                <span className="inline-flex items-center gap-1">
                  <Target className="h-3.5 w-3.5 text-[#10b981]" />
                  {mt._count?.questions ?? mt.totalMarks} Questions
                </span>
                <span>
                  {mt.exam.negativeMarking > 0
                    ? `-${mt.exam.negativeMarking} neg.`
                    : "No negative"}
                </span>
              </div>

              <Link
                href={`/mock-tests/${mt.id}`}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25a6eb] py-2.5 text-sm font-semibold text-white hover:bg-[#1e8bc4] transition"
              >
                <Play className="h-4 w-4" />
                Start Mock Test
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
