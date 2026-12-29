import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Award, Clock, FileText, HelpCircle, Play } from "lucide-react";
import {
  getExamBySlug,
  getMockTests,
  getResources,
} from "@/lib/api";

export default async function ExamDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const exam = await getExamBySlug(slug);
  if (!exam) notFound();

  const [mockTests, resources] = await Promise.all([
    getMockTests(slug),
    getResources({ exam: slug }),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      <div>
        <Link
          href="/exams"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6b7280] hover:text-[#25a6eb] transition"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All Entrance Exams
        </Link>

        <div className="mt-4 rounded-3xl border border-[#e5e7eb] bg-white p-6 sm:p-8 shadow-2xs">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="space-y-3 max-w-2xl">
              <span
                className="inline-flex items-center rounded-xl px-3 py-1 text-xs font-bold"
                style={{
                  backgroundColor: `${exam.accentColor}15`,
                  color: exam.accentColor,
                }}
              >
                {exam.name} Track
              </span>
              <h1 className="font-display text-2xl font-bold text-[#111827] sm:text-3xl">
                {exam.fullName}
              </h1>
              <p className="text-sm leading-relaxed text-[#6b7280]">
                {exam.description}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 sm:gap-4 shrink-0">
              <div className="rounded-2xl bg-[#f9fafb] border border-[#f3f4f6] p-4 text-center">
                <Award className="mx-auto h-5 w-5 text-[#25a6eb]" />
                <div className="mt-1.5 font-display text-lg font-bold text-[#111827]">
                  {exam.totalMarks}
                </div>
                <div className="text-[11px] text-[#6b7280]">Full Marks</div>
              </div>
              <div className="rounded-2xl bg-[#f9fafb] border border-[#f3f4f6] p-4 text-center">
                <Clock className="mx-auto h-5 w-5 text-[#10b981]" />
                <div className="mt-1.5 font-display text-lg font-bold text-[#111827]">
                  {exam.durationMinutes}m
                </div>
                <div className="text-[11px] text-[#6b7280]">Duration</div>
              </div>
              <div className="rounded-2xl bg-[#f9fafb] border border-[#f3f4f6] p-4 text-center">
                <FileText className="mx-auto h-5 w-5 text-[#f59e0b]" />
                <div className="mt-1.5 font-display text-lg font-bold text-[#111827]">
                  {exam.negativeMarking > 0 ? `-${exam.negativeMarking}` : "0"}
                </div>
                <div className="text-[11px] text-[#6b7280]">Neg. Mark</div>
              </div>
            </div>
          </div>

          {/* Khan Academy-style Unit Mastery Path */}
          <div id="syllabus" className="mt-8 pt-6 border-t border-[#f3f4f6] scroll-mt-24">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[#6b7280]">
                  Course Units &amp; Mastery Path
                </h2>
                <span className="text-xs font-medium text-[#25a6eb]">
                  {exam.subjects.length} Structured Units
                </span>
              </div>
              <Link
                href={`/exams/${slug}/practice`}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#25a6eb] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1e90d0] transition"
              >
                <HelpCircle className="h-3.5 w-3.5" />
                Quick Practice (MCQs)
              </Link>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {exam.subjects.map((sub, idx) => (
                <Link
                  key={sub.id}
                  href={`/exams/${slug}/practice?subject=${sub.slug}`}
                  className="group rounded-2xl border border-[#e5e7eb] bg-[#f9fafb] p-4 transition-all hover:-translate-y-0.5 hover:border-[#bae6fd] hover:bg-white hover:shadow-xs"
                >
                  <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#6b7280]">
                    <span>Unit {idx + 1}</span>
                    <span className="text-[#25a6eb]">{sub.weightage}% weight</span>
                  </div>
                  <div className="mt-1.5 font-display font-semibold text-sm text-[#111827] group-hover:text-[#25a6eb] transition-colors">
                    {sub.name}
                  </div>
                  <p className="mt-1 text-xs text-[#6b7280] line-clamp-2">
                    {sub.description}
                  </p>
                  <div className="mt-3 flex items-center gap-2">
                    <div className="h-1.5 flex-1 rounded-full bg-[#e5e7eb] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#10b981] transition-all"
                        style={{ width: `${Math.min(100, sub.weightage * 2)}%` }}
                      />
                    </div>
                    <span className="text-[11px] font-semibold text-[#10b981]">
                      Practice →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mock Tests & Resources Row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#e5e7eb] bg-white p-6">
          <h2 className="font-display text-lg font-bold text-[#111827]">
            Timed Mock Tests
          </h2>
          <div className="mt-4 space-y-3">
            {mockTests.map((mt) => (
              <Link
                key={mt.id}
                href={`/mock-tests/${mt.id}`}
                className="flex items-center justify-between rounded-xl border border-[#e5e7eb] bg-[#f9fafb] p-4 hover:border-[#bae6fd] hover:bg-white transition"
              >
                <div>
                  <div className="font-semibold text-sm text-[#111827]">
                    {mt.title}
                  </div>
                  <div className="mt-1 text-xs text-[#6b7280]">
                    {mt.durationMinutes} mins • {mt._count?.questions ?? mt.totalMarks} questions
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-lg bg-[#25a6eb] px-3 py-1.5 text-xs font-semibold text-white">
                  <Play className="h-3.5 w-3.5" />
                  Start
                </span>
              </Link>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[#e5e7eb] bg-white p-6">
          <h2 className="font-display text-lg font-bold text-[#111827]">
            Study Notes &amp; Formula Sheets
          </h2>
          <div className="mt-4 space-y-3">
            {resources.map((res) => (
              <Link
                key={res.id}
                href={`/resources?exam=${exam.slug}`}
                className="block rounded-xl border border-[#e5e7eb] bg-[#f9fafb] p-4 hover:border-[#bae6fd] hover:bg-white transition"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#10b981]">
                    {res.type.replace("_", " ")}
                  </span>
                  <span className="text-xs text-[#6b7280]">
                    {res.readMinutes} min read
                  </span>
                </div>
                <div className="mt-1 font-semibold text-sm text-[#111827]">
                  {res.title}
                </div>
                <p className="mt-1 text-xs text-[#6b7280] line-clamp-1">
                  {res.summary}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
