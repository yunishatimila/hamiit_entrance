"use client";

import { useCallback, useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import {
  AdminQuestionItem,
  createAdminQuestion,
  deleteAdminQuestion,
  getAdminQuestions,
  getExams,
} from "@/lib/api";
import { ExamCategory } from "@/lib/types";

export default function AdminQuestionsPage() {
  const { token } = useAuth();
  const [exams, setExams] = useState<ExamCategory[]>([]);
  const [filterExam, setFilterExam] = useState("");
  const [questions, setQuestions] = useState<AdminQuestionItem[]>([]);
  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);
  const [examSlug, setExamSlug] = useState("ioe");
  const [subjectSlug, setSubjectSlug] = useState("mathematics");
  const [difficulty, setDifficulty] = useState<"EASY" | "MEDIUM" | "HARD">("MEDIUM");
  const [prompt, setPrompt] = useState("");
  const [optA, setOptA] = useState("");
  const [optB, setOptB] = useState("");
  const [optC, setOptC] = useState("");
  const [optD, setOptD] = useState("");
  const [correctIndex, setCorrectIndex] = useState(0);
  const [explanation, setExplanation] = useState("");
  const [saving, setSaving] = useState(false);

  const loadQuestions = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    try {
      const list = await getAdminQuestions(token, filterExam || undefined);
      setQuestions(list);
    } finally {
      setLoading(false);
    }
  }, [token, filterExam]);

  useEffect(() => {
    getExams().then(setExams);
  }, []);

  useEffect(() => {
    loadQuestions();
  }, [loadQuestions]);

  const activeExamObj = exams.find((e) => e.slug === examSlug);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setSaving(true);
    try {
      await createAdminQuestion(token, {
        examSlug,
        subjectSlug,
        difficulty,
        prompt,
        options: [optA, optB, optC, optD],
        correctIndex,
        explanation,
      });
      setPrompt("");
      setOptA("");
      setOptB("");
      setOptC("");
      setOptD("");
      setExplanation("");
      setShowForm(false);
      await loadQuestions();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!token) return;
    await deleteAdminQuestion(token, id);
    setQuestions((prev) => prev.filter((q) => q.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#e5e7eb] bg-white p-6">
        <div>
          <h1 className="font-display text-xl font-bold text-[#111827]">
            Question Bank
          </h1>
          <p className="text-xs text-[#6b7280]">
            Add, filter, and manage MCQs across CEE, IOE, IOST, CMAT &amp; Nursing.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <select
            value={filterExam}
            onChange={(e) => setFilterExam(e.target.value)}
            className="rounded-xl border border-[#e5e7eb] bg-white px-3 py-2 text-xs font-semibold text-[#374151]"
          >
            <option value="">All Exams</option>
            {exams.map((e) => (
              <option key={e.id} value={e.slug}>
                {e.name}
              </option>
            ))}
          </select>

          <button
            onClick={() => setShowForm((s) => !s)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#25a6eb] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1e8bc4] transition"
          >
            <Plus className="h-4 w-4" />
            {showForm ? "Close" : "Add Question"}
          </button>
        </div>
      </div>

      {showForm && (
        <form
          onSubmit={handleCreate}
          className="rounded-2xl border border-[#bae6fd] bg-white p-6 space-y-4"
        >
          <h2 className="font-display text-base font-bold text-[#111827]">
            New Entrance Question
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold text-[#374151] mb-1">
                Exam Track
              </label>
              <select
                value={examSlug}
                onChange={(e) => {
                  const nextSlug = e.target.value;
                  setExamSlug(nextSlug);
                  const found = exams.find((x) => x.slug === nextSlug);
                  if (found?.subjects[0]) setSubjectSlug(found.subjects[0].slug);
                }}
                className="w-full rounded-xl border border-[#e5e7eb] bg-white px-3 py-2 text-sm"
              >
                {exams.map((e) => (
                  <option key={e.id} value={e.slug}>
                    {e.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#374151] mb-1">
                Subject
              </label>
              <select
                value={subjectSlug}
                onChange={(e) => setSubjectSlug(e.target.value)}
                className="w-full rounded-xl border border-[#e5e7eb] bg-white px-3 py-2 text-sm"
              >
                {(activeExamObj?.subjects ?? []).map((s) => (
                  <option key={s.id} value={s.slug}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#374151] mb-1">
                Difficulty
              </label>
              <select
                value={difficulty}
                onChange={(e) =>
                  setDifficulty(e.target.value as "EASY" | "MEDIUM" | "HARD")
                }
                className="w-full rounded-xl border border-[#e5e7eb] bg-white px-3 py-2 text-sm"
              >
                <option value="EASY">EASY</option>
                <option value="MEDIUM">MEDIUM</option>
                <option value="HARD">HARD</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#374151] mb-1">
              Question Prompt
            </label>
            <textarea
              required
              rows={2}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Enter the question statement..."
              className="w-full rounded-xl border border-[#e5e7eb] px-3 py-2 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              { label: "Option A", val: optA, set: setOptA },
              { label: "Option B", val: optB, set: setOptB },
              { label: "Option C", val: optC, set: setOptC },
              { label: "Option D", val: optD, set: setOptD },
            ].map((o) => (
              <div key={o.label}>
                <label className="block text-xs font-semibold text-[#374151] mb-1">
                  {o.label}
                </label>
                <input
                  required
                  value={o.val}
                  onChange={(e) => o.set(e.target.value)}
                  className="w-full rounded-xl border border-[#e5e7eb] px-3 py-2 text-sm"
                />
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold text-[#374151] mb-1">
                Correct Option
              </label>
              <select
                value={correctIndex}
                onChange={(e) => setCorrectIndex(Number(e.target.value))}
                className="w-full rounded-xl border border-[#e5e7eb] bg-white px-3 py-2 text-sm"
              >
                <option value={0}>Option A</option>
                <option value={1}>Option B</option>
                <option value={2}>Option C</option>
                <option value={3}>Option D</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-[#374151] mb-1">
                Explanation
              </label>
              <input
                required
                value={explanation}
                onChange={(e) => setExplanation(e.target.value)}
                placeholder="Brief step-by-step solution..."
                className="w-full rounded-xl border border-[#e5e7eb] px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-[#10b981] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#059669] transition"
            >
              {saving ? "Saving..." : "Save to NeonDB"}
            </button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {loading ? (
          <div className="h-32 rounded-2xl skeleton-shimmer" />
        ) : (
          questions.map((q) => (
            <div
              key={q.id}
              className="flex items-start justify-between gap-4 rounded-2xl border border-[#e5e7eb] bg-white p-5"
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs">
                  <span
                    className="rounded-md px-2 py-0.5 font-bold"
                    style={{
                      backgroundColor: `${q.exam.accentColor}15`,
                      color: q.exam.accentColor,
                    }}
                  >
                    {q.exam.name}
                  </span>
                  <span className="font-medium text-[#4b5563]">
                    {q.subject.name}
                  </span>
                  <span className="text-[#9ca3af]">• {q.difficulty}</span>
                </div>
                <p className="text-sm font-semibold text-[#111827]">
                  {q.prompt}
                </p>
                <p className="text-xs text-[#10b981]">
                  Answer: {q.options[q.correctIndex]}
                </p>
              </div>
              <button
                onClick={() => handleDelete(q.id)}
                title="Delete question"
                className="rounded-lg p-2 text-[#9ca3af] hover:bg-[#fee2e2] hover:text-[#ef4444] transition"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
