export type ExamSlug = "ioe" | "cee" | "iost" | "cmat" | "nursing";

const EXAM_BADGE_CLASSES: Record<string, string> = {
  ioe: "bg-sky-50 text-sky-700 border border-sky-200",
  cee: "bg-emerald-50 text-emerald-700 border border-emerald-200",
  iost: "bg-violet-50 text-violet-700 border border-violet-200",
  cmat: "bg-amber-50 text-amber-700 border border-amber-200",
  nursing: "bg-rose-50 text-rose-700 border border-rose-200",
};

const EXAM_BAR_COLORS: Record<string, string> = {
  ioe: "#0284c7",
  cee: "#059669",
  iost: "#7c3aed",
  cmat: "#d97706",
  nursing: "#e11d48",
};

export function getExamBadgeClass(slug?: string | null): string {
  const key = (slug ?? "").toLowerCase();
  return EXAM_BADGE_CLASSES[key] ?? "bg-sky-50 text-sky-700 border border-sky-200";
}

export function getExamBarColor(slug?: string | null): string {
  const key = (slug ?? "").toLowerCase();
  return EXAM_BAR_COLORS[key] ?? "#25a6eb";
}

export function getDifficultyBadgeClass(difficulty?: string | null): string {
  switch ((difficulty ?? "").toUpperCase()) {
    case "EASY":
      return "bg-emerald-50/70 text-emerald-700 border border-emerald-200/80";
    case "HARD":
      return "bg-rose-50/70 text-rose-700 border border-rose-200/80";
    case "MEDIUM":
    default:
      return "bg-slate-100 text-slate-700 border border-slate-200";
  }
}

export function formatDifficultyLabel(difficulty?: string | null): string {
  const d = (difficulty ?? "MEDIUM").toLowerCase();
  return d.charAt(0).toUpperCase() + d.slice(1);
}
