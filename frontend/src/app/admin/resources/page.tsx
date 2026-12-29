"use client";

import { useCallback, useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import {
  createAdminResource,
  deleteAdminResource,
  getExams,
  getResources,
} from "@/lib/api";
import { ExamCategory, StudyResourceItem } from "@/lib/types";

export default function AdminResourcesPage() {
  const { token } = useAuth();
  const [exams, setExams] = useState<ExamCategory[]>([]);
  const [resources, setResources] = useState<StudyResourceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const [examSlug, setExamSlug] = useState("ioe");
  const [type, setType] = useState<"NOTES" | "FORMULA_SHEET" | "PAST_PAPER" | "SYLLABUS">("NOTES");
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [readMinutes, setReadMinutes] = useState(6);
  const [contentMarkdown, setContentMarkdown] = useState("");
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const list = await getResources();
      setResources(list);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    getExams().then(setExams);
    load();
  }, [load]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setSaving(true);
    try {
      await createAdminResource(token, {
        examSlug,
        type,
        title,
        summary,
        readMinutes,
        contentMarkdown,
        isFeatured: true,
      });
      setTitle("");
      setSummary("");
      setContentMarkdown("");
      setShowForm(false);
      await load();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!token) return;
    await deleteAdminResource(token, id);
    setResources((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#e5e7eb] bg-white p-6">
        <div>
          <h1 className="font-display text-xl font-bold text-[#111827]">
            Study Resources
          </h1>
          <p className="text-xs text-[#6b7280]">
            Publish revision notes, formula sheets, and syllabi for students.
          </p>
        </div>
        <button
          onClick={() => setShowForm((s) => !s)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#25a6eb] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1e8bc4] transition"
        >
          <Plus className="h-4 w-4" />
          {showForm ? "Close" : "Publish Resource"}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleCreate}
          className="rounded-2xl border border-[#bae6fd] bg-white p-6 space-y-4"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold text-[#374151] mb-1">
                Exam Track
              </label>
              <select
                value={examSlug}
                onChange={(e) => setExamSlug(e.target.value)}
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
                Type
              </label>
              <select
                value={type}
                onChange={(e) =>
                  setType(
                    e.target.value as
                      | "NOTES"
                      | "FORMULA_SHEET"
                      | "PAST_PAPER"
                      | "SYLLABUS",
                  )
                }
                className="w-full rounded-xl border border-[#e5e7eb] bg-white px-3 py-2 text-sm"
              >
                <option value="NOTES">NOTES</option>
                <option value="FORMULA_SHEET">FORMULA_SHEET</option>
                <option value="PAST_PAPER">PAST_PAPER</option>
                <option value="SYLLABUS">SYLLABUS</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#374151] mb-1">
                Read Time (mins)
              </label>
              <input
                type="number"
                min={1}
                value={readMinutes}
                onChange={(e) => setReadMinutes(Number(e.target.value))}
                className="w-full rounded-xl border border-[#e5e7eb] px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#374151] mb-1">
              Title
            </label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-xl border border-[#e5e7eb] px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#374151] mb-1">
              Summary
            </label>
            <input
              required
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="w-full rounded-xl border border-[#e5e7eb] px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#374151] mb-1">
              Content
            </label>
            <textarea
              required
              rows={4}
              value={contentMarkdown}
              onChange={(e) => setContentMarkdown(e.target.value)}
              className="w-full rounded-xl border border-[#e5e7eb] px-3 py-2 text-sm"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-[#10b981] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#059669]"
            >
              {saving ? "Publishing..." : "Publish to NeonDB"}
            </button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {loading ? (
          <div className="h-32 rounded-2xl skeleton-shimmer" />
        ) : (
          resources.map((res) => (
            <div
              key={res.id}
              className="flex items-start justify-between gap-4 rounded-2xl border border-[#e5e7eb] bg-white p-5"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs">
                  <span
                    className="rounded-md px-2 py-0.5 font-bold"
                    style={{
                      backgroundColor: `${res.exam.accentColor}15`,
                      color: res.exam.accentColor,
                    }}
                  >
                    {res.exam.name}
                  </span>
                  <span className="text-[#6b7280]">
                    {res.type.replace("_", " ")} • {res.readMinutes}m
                  </span>
                </div>
                <h3 className="text-sm font-bold text-[#111827]">
                  {res.title}
                </h3>
                <p className="text-xs text-[#6b7280]">{res.summary}</p>
              </div>
              <button
                onClick={() => handleDelete(res.id)}
                title="Delete resource"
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
