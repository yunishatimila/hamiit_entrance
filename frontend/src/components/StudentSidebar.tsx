"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  Activity,
  BarChart3,
  BookOpen,
  Calculator,
  Cpu,
  FileText,
  GraduationCap,
  HeartPulse,
  HelpCircle,
  Layers,
  ListChecks,
  Sparkles,
  Stethoscope,
  Timer,
  Trees,
} from "lucide-react";
import LiquidGlassExpandableSidebar, {
  type GlassNavGroup,
  type GlassNavItem,
} from "@/components/ui/liquid-glass-expandable-sidebar";
import { useAuth } from "@/context/AuthContext";

const PROGRAMS = [
  { slug: "cee", name: "CEE (Medical)", icon: <Stethoscope /> },
  { slug: "ioe", name: "IOE (Engineering)", icon: <Calculator /> },
  { slug: "iost", name: "IOST (BSc CSIT)", icon: <Cpu /> },
  { slug: "cmat", name: "CMAT (Management)", icon: <Activity /> },
  { slug: "nursing", name: "Nursing", icon: <HeartPulse /> },
];

const STUDENT_GROUPS: GlassNavGroup[] = [
  {
    label: "Entrance Programs",
    items: PROGRAMS.map((p) => ({
      id: `program-${p.slug}`,
      label: p.name,
      href: `/exams/${p.slug}`,
      icon: p.icon,
      children: [
        {
          id: `${p.slug}-syllabus`,
          label: "Syllabus",
          href: `/exams/${p.slug}`,
          icon: <ListChecks />,
        },
        {
          id: `${p.slug}-notes`,
          label: "Notes",
          href: `/resources?exam=${p.slug}&type=NOTES`,
          icon: <FileText />,
        },
        {
          id: `${p.slug}-mcqs`,
          label: "MCQs",
          href: `/exams/${p.slug}/practice`,
          icon: <HelpCircle />,
        },
        {
          id: `${p.slug}-resources`,
          label: "Resources",
          href: `/resources?exam=${p.slug}`,
          icon: <Layers />,
        },
      ],
    })),
  },
  {
    label: "Study Tools",
    items: [
      { id: "mock-tests", label: "Mock Tests", href: "/mock-tests", icon: <Timer /> },
      { id: "daily-quiz", label: "Daily Quiz", href: "/daily-quiz", icon: <Sparkles /> },
      { id: "focus", label: "Focus Forest", href: "/focus", icon: <Trees /> },
      { id: "resources-all", label: "All Resources", href: "/resources", icon: <BookOpen /> },
      { id: "performance", label: "Dashboard", href: "/performance", icon: <BarChart3 /> },
    ],
  },
];

function getActiveSidebarId(pathname: string, examParam: string | null, typeParam: string | null): string {
  if (pathname.startsWith("/exams/")) {
    const slug = pathname.split("/")[2];
    if (slug) return `program-${slug}`;
  }
  if (pathname.startsWith("/resources") && examParam) {
    return typeParam === "NOTES" ? `${examParam}-notes` : `${examParam}-resources`;
  }
  if (pathname.startsWith("/mock-tests")) return "mock-tests";
  if (pathname.startsWith("/daily-quiz")) return "daily-quiz";
  if (pathname.startsWith("/focus")) return "focus";
  if (pathname.startsWith("/resources")) return "resources-all";
  if (pathname.startsWith("/performance")) return "performance";
  return "";
}

export function StudentSidebar({
  onItemNavigate,
}: {
  onItemNavigate?: () => void;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user } = useAuth();

  const examParam = searchParams.get("exam");
  const typeParam = searchParams.get("type");
  const activeId = getActiveSidebarId(pathname, examParam, typeParam);

  const handleNavigate = (
    item: GlassNavItem,
    event: React.MouseEvent<HTMLAnchorElement>,
  ) => {
    event.preventDefault();
    router.push(item.href);
    onItemNavigate?.();
  };

  return (
    <LiquidGlassExpandableSidebar
      groups={STUDENT_GROUPS}
      activeId={activeId}
      brand="HamiIT Prep"
      brandDetail="Entrance Programs"
      brandIcon={
        <img
          src="/hamiit-logo.png"
          alt="HamiIT"
          className="h-6 w-6 rounded-md object-contain"
        />
      }
      accent="#25a6eb"
      theme="light"
      glass={{ blur: 10, opacity: 0.72, edge: 0.85, distortion: 14 }}
      defaultExpanded={true}
      account={
        user
          ? {
              id: "performance",
              name: user.name,
              detail: `${user.totalXp} XP • ${user.streakDays}d streak`,
              initials: user.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .slice(0, 2)
                .toUpperCase(),
              href: "/performance",
            }
          : {
              id: "auth",
              name: "Student Sign In",
              detail: "Save XP & progress",
              initials: "HI",
              href: "/auth",
            }
      }
      onNavigate={handleNavigate}
    />
  );
}
