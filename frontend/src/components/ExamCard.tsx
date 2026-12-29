import Link from "next/link";
import { ArrowRight, Clock, Award, BookOpenCheck } from "lucide-react";
import { ExamCategory } from "@/lib/types";
import { getExamBadgeClass } from "@/lib/exam-theme";

export function ExamCard({ exam }: { exam: ExamCategory }) {
  return (
    <Link
      href={`/exams/${exam.slug}`}
      className="group relative flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 text-left shadow-[0_1px_3px_rgba(15,23,42,0.03)] transition-all duration-200 hover:-translate-y-1 hover:border-[#2B95F6]/50 hover:shadow-[0_12px_28px_-8px_rgba(43,149,246,0.14)]"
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
          <span className="rounded-full bg-[#F8FAFC] border border-[#E2E8F0] px-2.5 py-1 text-xs font-medium text-[#475569] tabular-nums">
            {exam.subjects.length} Subjects
          </span>
        </div>

        <h3 className="mt-4 font-display text-lg font-semibold text-[#0F172A] group-hover:text-[#2B95F6] transition-colors">
          {exam.fullName}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-[#475569] line-clamp-2">
          {exam.tagline}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-[#E2E8F0]/70 flex items-center justify-between text-xs text-[#64748B] tabular-nums">
        <div className="flex items-center gap-3.5">
          <span className="inline-flex items-center gap-1">
            <Award className="h-3.5 w-3.5 text-[#2B95F6]" />
            {exam.totalMarks} Marks
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-[#64748B]" />
            {exam.durationMinutes}m
          </span>
          <span className="hidden sm:inline-flex items-center gap-1">
            <BookOpenCheck className="h-3.5 w-3.5 text-[#64748B]" />
            {exam.negativeMarking > 0 ? `-${exam.negativeMarking}` : "No Neg."}
          </span>
        </div>
        <span className="inline-flex items-center gap-1 font-semibold text-[#2B95F6] group-hover:translate-x-0.5 transition-transform">
          Explore
          <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  );
}
