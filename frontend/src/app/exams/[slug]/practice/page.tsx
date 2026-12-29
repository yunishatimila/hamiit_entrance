import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, HelpCircle, ListChecks, Timer } from "lucide-react";
import { getExamBySlug, getPracticeQuestions } from "@/lib/api";
import { PracticeQuizClient } from "@/components/PracticeQuizClient";

export default async function ExamPracticePage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ subject?: string }>;
}) {
  const { slug } = await params;
  const { subject } = await searchParams;

  const exam = await getExamBySlug(slug);
  if (!exam) notFound();

  const { questions } = await getPracticeQuestions(slug);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href={`/exams/${slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6b7280] hover:text-[#25a6eb] transition"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to {exam.name} Syllabus
        </Link>

        <div className="flex items-center gap-2">
          <Link
            href={`/exams/${slug}`}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#e5e7eb] bg-white px-3.5 py-2 text-xs font-semibold text-[#374151] hover:border-[#bae6fd] hover:text-[#25a6eb] transition"
          >
            <ListChecks className="h-3.5 w-3.5" />
            Syllabus
          </Link>
          <Link
            href={`/mock-tests?exam=${slug}`}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#25a6eb] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1e90d0] transition"
          >
            <Timer className="h-3.5 w-3.5" />
            Mock Tests
          </Link>
        </div>
      </div>

      <div className="rounded-3xl border border-[#e5e7eb] bg-white p-6 sm:p-7 shadow-2xs">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span
              className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1 text-xs font-bold"
              style={{
                backgroundColor: `${exam.accentColor}15`,
                color: exam.accentColor,
              }}
            >
              <HelpCircle className="h-3.5 w-3.5" />
              {exam.name} MCQs &amp; Quick Practice
            </span>
            <h1 className="mt-2 font-display text-2xl font-bold text-[#111827]">
              {exam.fullName}
            </h1>
            <p className="mt-1 text-sm text-[#6b7280]">
              Filter by unit and practice with instant answer verification and step-by-step explanations.
            </p>
          </div>
          <div className="rounded-2xl border border-[#f3f4f6] bg-[#f9fafb] px-5 py-3 text-center shrink-0">
            <div className="font-display text-xl font-bold text-[#111827]">
              {questions.length}
            </div>
            <div className="text-[11px] font-medium text-[#6b7280]">
              Practice Questions
            </div>
          </div>
        </div>
      </div>

      <PracticeQuizClient
        questions={questions}
        subjects={exam.subjects}
        examName={exam.name}
        initialSubject={subject}
      />
    </div>
  );
}
