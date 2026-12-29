"use client";

import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import {
  BookOpen,
  FileQuestion,
  Globe,
  LayoutDashboard,
  LogOut,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import LiquidGlassExpandableSidebar, {
  type GlassNavGroup,
  type GlassNavItem,
} from "@/components/ui/liquid-glass-expandable-sidebar";

const ADMIN_GROUPS: GlassNavGroup[] = [
  {
    label: "Management",
    items: [
      {
        id: "overview",
        label: "Overview",
        href: "/admin",
        icon: <LayoutDashboard />,
      },
      {
        id: "questions",
        label: "Question Bank",
        href: "/admin/questions",
        icon: <FileQuestion />,
      },
      {
        id: "resources",
        label: "Study Resources",
        href: "/admin/resources",
        icon: <BookOpen />,
      },
      {
        id: "users",
        label: "Students & Roles",
        href: "/admin/users",
        icon: <Users />,
      },
    ],
  },
  {
    label: "Platform",
    items: [
      {
        id: "viewer-site",
        label: "Viewer Website",
        href: "/",
        icon: <Globe />,
      },
    ],
  },
];

function getActiveId(pathname: string) {
  if (pathname.startsWith("/admin/questions")) return "questions";
  if (pathname.startsWith("/admin/resources")) return "resources";
  if (pathname.startsWith("/admin/users")) return "users";
  return "overview";
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, token, isLoading, logout } = useAuth();

  if (isLoading) {
    return (
      <div className="mx-auto max-w-5xl px-6 py-16">
        <div className="h-40 rounded-3xl skeleton-shimmer" />
      </div>
    );
  }

  const isAuthorizedAdmin =
    Boolean(user) &&
    Boolean(token) &&
    token !== "demo-token" &&
    user?.role === "ADMIN" &&
    user?.email?.toLowerCase() === "admin@hamiit.com";

  if (!isAuthorizedAdmin || !user) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center justify-center px-4 py-20 text-center">
        <div className="w-full rounded-3xl border border-[#e5e7eb] bg-white p-8 shadow-sm space-y-4">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#111827] text-[#25a6eb]">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <h1 className="font-display text-2xl font-bold text-[#111827]">
            Restricted Area
          </h1>
          <p className="text-sm text-[#6b7280]">
            Only the authorized <strong>admin@hamiit.com</strong> account can
            access this section.
          </p>
          <div className="flex flex-col gap-2.5 pt-2">
            <Link
              href="/auth"
              className="rounded-xl bg-[#25a6eb] py-2.5 text-sm font-semibold text-white hover:bg-[#1e8bc4] transition"
            >
              Sign in
            </Link>
            <Link
              href="/"
              className="rounded-xl border border-[#e5e7eb] py-2.5 text-sm font-semibold text-[#374151] hover:bg-[#f9fafb] transition"
            >
              Return Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handleNavigate = (
    item: GlassNavItem,
    event: React.MouseEvent<HTMLAnchorElement>,
  ) => {
    event.preventDefault();
    router.push(item.href);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#e0f2fe]/60 via-[#f9fafb] to-[#d1fae5]/40">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 lg:flex-row lg:items-start lg:px-8">
        <div className="lg:sticky lg:top-6 shrink-0">
          <LiquidGlassExpandableSidebar
            groups={ADMIN_GROUPS}
            activeId={getActiveId(pathname)}
            brand="HamiIT Admin"
            brandDetail="Entrance CMS"
            brandIcon={<ShieldCheck className="text-[#25a6eb]" />}
            accent="#25a6eb"
            theme="light"
            glass={{ blur: 10, opacity: 0.55, edge: 0.85, distortion: 16 }}
            account={{
              id: "overview",
              name: user.name,
              detail: user.email,
              initials: user.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .slice(0, 2)
                .toUpperCase(),
              href: "/admin",
            }}
            onNavigate={handleNavigate}
          />
        </div>

        <div className="flex-1 min-w-0 space-y-6">
          <header className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#e5e7eb] bg-white/90 px-6 py-4 backdrop-blur-md">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#25a6eb]">
                Admin Workspace
              </span>
              <h2 className="font-display text-lg font-bold text-[#111827]">
                HamiIT Entrance Management
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href="/"
                className="rounded-xl border border-[#e5e7eb] bg-white px-3.5 py-2 text-xs font-semibold text-[#374151] hover:bg-[#f9fafb] transition"
              >
                View Student Site
              </Link>
              <button
                onClick={() => {
                  logout();
                  router.push("/auth");
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#f3f4f6] px-3.5 py-2 text-xs font-semibold text-[#374151] hover:bg-[#e5e7eb] transition"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign out
              </button>
            </div>
          </header>

          <div>{children}</div>
        </div>
      </div>
    </div>
  );
}
