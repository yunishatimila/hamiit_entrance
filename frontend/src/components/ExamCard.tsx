import Link from "next/link";
import { ArrowRight, Clock, Award, BookOpenCheck } from "lucide-react";
import { ExamCategory } from "@/lib/types";
import { getExamBadgeClass } from "@/lib/exam-theme";

export function ExamCard({ exam }: { exam: ExamCategory }) {
  return (
    <Link
      href={`/exams/${exam.slug}`}
      className="group relative flex flex-col justify-between rounded-2xl border border-[#e5e7eb] bg-white p-6 text-left shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition-all duration-200 hover:-translate-y-1 hover:border-[#bae6fd] hover:shadow-[0_12px_28px_-8px_rgba(37,166,235,0.16)]"
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <span
            className={`inline-flex items-center rounded-xl px-3 py-1 text-xs font-bold tracking-tight ${getExamBadgeClass(
              exam.slug,
            )}`}
          >
            {exam.name}
          </span>
          <span className="rounded-full bg-[#f3f4f6] px-2.5 py-1 text-xs font-medium text-[#4b5563] tabular-nums">
            {exam.subjects.length} Subjects
          </span>
        </div>

        <h3 className="mt-4 font-display text-lg font-semibold text-[#111827] group-hover:text-[#25a6eb] transition-colors">
          {exam.fullName}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-[#6b7280] line-clamp-2">
          {exam.tagline}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-[#f3f4f6] flex items-center justify-between text-xs text-[#6b7280] tabular-nums">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1">
            <Award className="h-3.5 w-3.5 text-[#25a6eb]" />
            {exam.totalMarks} Marks
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-[#6b7280]" />
            {exam.durationMinutes}m
          </span>
          <span className="hidden sm:inline-flex items-center gap-1">
            <BookOpenCheck className="h-3.5 w-3.5 text-[#6b7280]" />
            {exam.negativeMarking > 0 ? `-${exam.negativeMarking}` : "No Neg."}
          </span>
        </div>
        <span className="inline-flex items-center gap-1 font-semibold text-[#25a6eb] group-hover:translate-x-0.5 transition-transform">
          Explore
          <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  );
}
