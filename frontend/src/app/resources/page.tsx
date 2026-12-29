"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { BookOpen, Clock, Layers, Search, X } from "lucide-react";
import { getResources } from "@/lib/api";
import { StudyResourceItem } from "@/lib/types";
import { CardSkeleton } from "@/components/Skeletons";
import { QuizletFlashcards } from "@/components/QuizletFlashcards";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { getExamBadgeClass } from "@/lib/exam-theme";

const EXAMS = [
  { slug: "", label: "All" },
  { slug: "cee", label: "CEE" },
  { slug: "ioe", label: "IOE" },
  { slug: "iost", label: "IOST" },
  { slug: "cmat", label: "CMAT" },
  { slug: "nursing", label: "Nursing" },
];

function ResourcesContent() {
  const searchParams = useSearchParams();
  const initialExam = searchParams.get("exam") ?? "";
  const initialType = searchParams.get("type") ?? "";

  const [exam, setExam] = useState(initialExam);
  const [resourceType, setResourceType] = useState(initialType);
  const [tab, setTab] = useState<"notes" | "flashcards">("notes");
  const [query, setQuery] = useState("");
  const [resources, setResources] = useState<StudyResourceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeResource, setActiveResource] =
    useState<StudyResourceItem | null>(null);

  useEffect(() => {
    setExam(searchParams.get("exam") ?? "");
    setResourceType(searchParams.get("type") ?? "");
  }, [searchParams]);

  useEffect(() => {
    setLoading(true);
    getResources({
      exam: exam || undefined,
      type: resourceType || undefined,
      q: query || undefined,
    })
      .then(setResources)
      .finally(() => setLoading(false));
  }, [exam, resourceType, query]);

  return (
    <div className="mx-auto w-[90%] max-w-[1440px] py-12 ">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#d3edfb]/70 px-3 py-1 text-xs font-semibold text-[#1e8bc4]">
            <BookOpen className="h-3.5 w-3.5 text-[#25a6eb]" />
            Curated Study Material
          </div>
          <h1 className="mt-3 font-display text-3xl font-bold text-[#111827] sm:text-4xl">
            Study Resources &amp; Formula Sheets
          </h1>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#6b7280]">
            Concise revision notes, high-yield formula sheets, and exam-day
            checklists tailored for Nepal&apos;s entrance exams.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9ca3af]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search notes or formulas..."
            className="w-full rounded-xl border border-[#e5e7eb] bg-white pl-10 pr-4 py-2.5 text-sm text-[#111827] placeholder:text-[#9ca3af] focus:border-[#25a6eb] focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {EXAMS.map((item) => (
            <button
              key={item.slug || "all"}
              onClick={() => setExam(item.slug)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                exam === item.slug
                  ? "bg-[#25a6eb] text-white"
                  : "bg-white border border-[#e5e7eb] text-[#4b5563] hover:bg-[#f3f4f6]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="inline-flex rounded-xl border border-[#e5e7eb] bg-white p-1 text-xs font-semibold">
          <button
            onClick={() => setTab("notes")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 transition ${
              tab === "notes"
                ? "bg-[#111827] text-white"
                : "text-[#6b7280] hover:text-[#111827]"
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            Notes &amp; Sheets
          </button>
          <button
            onClick={() => setTab("flashcards")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 transition ${
              tab === "flashcards"
                ? "bg-[#25a6eb] text-white"
                : "text-[#6b7280] hover:text-[#111827]"
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            Flashcards
          </button>
        </div>
      </div>

      {tab === "flashcards" ? (
        <div className="mt-8">
          <QuizletFlashcards examFilter={exam || undefined} />
        </div>
      ) : loading ? (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      ) : resources.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-[#e5e7eb] bg-white p-12 text-center text-sm text-[#6b7280]">
          No study resources matched your filter.
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {resources.map((res) => (
            <button
              key={res.id}
              onClick={() => setActiveResource(res)}
              className="text-left group flex flex-col justify-between rounded-2xl border border-[#e5e7eb] bg-white p-6 shadow-2xs transition-all hover:-translate-y-1 hover:border-[#bae6fd] hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-lg px-2.5 py-1 text-xs font-bold ${getExamBadgeClass(
                      res.exam.slug,
                    )}`}
                  >
                    {res.exam.name}
                  </span>
                  <span className="rounded-lg bg-[#f3f4f6] px-2.5 py-1 text-[11px] font-medium text-[#4b5563]">
                    {res.type.replace("_", " ")}
                  </span>
                </div>
                <h2 className="mt-4 font-display text-lg font-bold text-[#111827] group-hover:text-[#25a6eb] transition-colors">
                  {res.title}
                </h2>
                <p className="mt-2 text-sm text-[#6b7280] line-clamp-2">
                  {res.summary}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#f3f4f6] flex items-center justify-between text-xs text-[#6b7280]">
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-[#10b981]" />
                  {res.readMinutes} min read
                </span>
                <span className="font-semibold text-[#25a6eb]">
                  Read Note →
                </span>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Clean Reader Modal */}
      {activeResource && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/40 p-4 backdrop-blur-xs">
          <div className="w-full max-w-2xl rounded-3xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 sm:p-8 shadow-2xl max-h-[85vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span
                  className={`inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-semibold ${getExamBadgeClass(
                    activeResource.exam.slug,
                  )}`}
                >
                  {activeResource.exam.name} •{" "}
                  {activeResource.type.replace("_", " ")}
                </span>
                <h2 className="mt-3 font-display text-2xl font-bold text-[#0F172A]">
                  {activeResource.title}
                </h2>
              </div>
              <button
                onClick={() => setActiveResource(null)}
                className="rounded-lg p-2 text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#0F172A] transition"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-3 text-sm text-[#475569]">
              {activeResource.summary}
            </p>

            <div className="mt-6 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:p-6">
              <MarkdownRenderer content={activeResource.contentMarkdown} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ResourcesPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-12"><CardSkeleton /></div>}>
      <ResourcesContent />
    </Suspense>
  );
}
