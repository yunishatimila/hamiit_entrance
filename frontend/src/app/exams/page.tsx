import Link from "next/link";
import { getExams } from "@/lib/api";
import { ExamCard } from "@/components/ExamCard";
import { ArrowRight, GraduationCap, Timer } from "lucide-react";

export default async function ExamsDirectoryPage() {
  const exams = await getExams();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#d3edfb] px-3 py-1 text-xs font-semibold text-[#1e8bc4]">
          <GraduationCap className="h-3.5 w-3.5" />
          Entrance Exam Hubs
        </div>
        <h1 className="mt-3 font-display text-3xl font-bold text-[#111827] sm:text-4xl">
          All Entrance Categories
        </h1>
        <p className="mt-2 text-sm sm:text-base text-[#6b7280]">
          Select your target entrance exam to access subject weightages,
          chapter-wise practice quizzes, timed mock tests, and revision notes.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {exams.map((exam) => (
          <ExamCard key={exam.id} exam={exam} />
        ))}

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
                Timed Mode
              </span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold text-[#111827] group-hover:text-[#25a6eb] transition-colors">
              Full-Length Mock Tests
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#6b7280]">
              Jump straight into timed mock exams with negative marking and instant scorecards.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-[#e5e7eb]/70 flex items-center justify-between text-xs text-[#6b7280]">
            <span>All 5 entrance streams</span>
            <span className="inline-flex items-center gap-1 font-semibold text-[#25a6eb] group-hover:translate-x-0.5 transition-transform">
              Open Mocks
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </Link>
      </div>
    </div>
  );
}
