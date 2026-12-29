import { getExams } from "@/lib/api";
import { ExamCard } from "@/components/ExamCard";
import { GraduationCap } from "lucide-react";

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
      </div>
    </div>
  );
}
