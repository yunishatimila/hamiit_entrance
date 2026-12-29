export type ExamSlug = "ioe" | "cee" | "iost" | "cmat" | "nursing";

const EXAM_BADGE_CLASSES: Record<string, string> = {
  ioe: "bg-[#f0f9ff] text-[#1e8bc4] border border-[#bae6fd]",
  cee: "bg-[#f0f9ff] text-[#1e8bc4] border border-[#bae6fd]",
  iost: "bg-[#f0f9ff] text-[#1e8bc4] border border-[#bae6fd]",
  cmat: "bg-[#f0f9ff] text-[#1e8bc4] border border-[#bae6fd]",
  nursing: "bg-[#f0f9ff] text-[#1e8bc4] border border-[#bae6fd]",
};

export function getExamBadgeClass(slug?: string | null): string {
  const key = (slug ?? "").toLowerCase();
  return EXAM_BADGE_CLASSES[key] ?? "bg-[#f0f9ff] text-[#1e8bc4] border border-[#bae6fd]";
}

export function getExamBarColor(_slug?: string | null): string {
  return "#25a6eb";
}

export function getDifficultyBadgeClass(difficulty?: string | null): string {
  switch ((difficulty ?? "").toUpperCase()) {
    case "HARD":
      return "bg-[#e5e7eb]/80 text-[#111827] border border-[#d1d5db]";
    case "EASY":
    case "MEDIUM":
    default:
      return "bg-[#f3f4f6] text-[#4b5563] border border-[#e5e7eb]";
  }
}

export function formatDifficultyLabel(difficulty?: string | null): string {
  const d = (difficulty ?? "MEDIUM").toLowerCase();
  return d.charAt(0).toUpperCase() + d.slice(1);
}
