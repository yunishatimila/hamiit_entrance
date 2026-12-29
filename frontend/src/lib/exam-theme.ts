export type ExamSlug = "ioe" | "cee" | "iost" | "cmat" | "nursing";

export function getExamBadgeClass(_slug?: string | null): string {
  return "bg-[#E8F8F5] text-[#157F71] border border-[#1FC2A8]/25";
}

export function getExamBarColor(_slug?: string | null): string {
  return "#2B95F6";
}

export function getDifficultyBadgeClass(difficulty?: string | null): string {
  switch ((difficulty ?? "").toUpperCase()) {
    case "HARD":
      return "bg-[#F8FAFC] text-[#0F172A] border border-[#CBD5E1]";
    case "EASY":
    case "MEDIUM":
    default:
      return "bg-[#F8FAFC] text-[#475569] border border-[#E2E8F0]";
  }
}

export function formatDifficultyLabel(difficulty?: string | null): string {
  const d = (difficulty ?? "MEDIUM").toLowerCase();
  return d.charAt(0).toUpperCase() + d.slice(1);
}
