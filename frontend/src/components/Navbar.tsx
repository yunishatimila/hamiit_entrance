"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  Activity,
  BookOpen,
  Calculator,
  ChevronDown,
  ChevronRight,
  Cpu,
  FileText,
  Flame,
  GraduationCap,
  HeartPulse,
  HelpCircle,
  Layers,
  LayoutDashboard,
  ListChecks,
  LogOut,
  Menu,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Timer,
  Trees,
  User,
  X,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const PROGRAMS = [
  {
    slug: "cee",
    name: "CEE",
    subtitle: "Medical & Allied Health",
    color: "#10b981",
    icon: Stethoscope,
  },
  {
    slug: "ioe",
    name: "IOE",
    subtitle: "Engineering (TU)",
    color: "#25a6eb",
    icon: Calculator,
  },
  {
    slug: "iost",
    name: "IOST",
    subtitle: "BSc CSIT & Science",
    color: "#6366f1",
    icon: Cpu,
  },
  {
    slug: "cmat",
    name: "CMAT",
    subtitle: "BBA, BIM & Management",
    color: "#f59e0b",
    icon: Activity,
  },
  {
    slug: "nursing",
    name: "Nursing",
    subtitle: "BSc & PCL Nursing",
    color: "#ec4899",
    icon: HeartPulse,
  },
];

function getProgramLinks(slug: string) {
  return [
    {
      label: "Syllabus",
      desc: "Unit weightage & topics",
      href: `/exams/${slug}`,
      icon: ListChecks,
    },
    {
      label: "Notes",
      desc: "Rapid revision notes",
      href: `/resources?exam=${slug}&type=NOTES`,
      icon: FileText,
    },
    {
      label: "Resources",
      desc: "Formula sheets & flashcards",
      href: `/resources?exam=${slug}`,
      icon: Layers,
    },
    {
      label: "MCQs",
      desc: "Practice questions & solutions",
      href: `/exams/${slug}/practice`,
      icon: HelpCircle,
    },
    {
      label: "Mock Test",
      desc: "Timed exam simulation",
      href: `/mock-tests?exam=${slug}`,
      icon: Timer,
    },
  ];
}

const NAV_LINKS = [
  { href: "/mock-tests", label: "Mock Tests", icon: Timer },
  { href: "/resources", label: "Resources", icon: BookOpen },
  { href: "/focus", label: "Focus", icon: Trees },
  { href: "/performance", label: "Dashboard", icon: LayoutDashboard },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [programsOpen, setProgramsOpen] = useState(false);
  const [mobileProgramsOpen, setMobileProgramsOpen] = useState(false);
  const [activeProgramSlug, setActiveProgramSlug] = useState("ioe");
  const [mobileExpandedProg, setMobileExpandedProg] = useState<string | null>("ioe");
  const menuRef = useRef<HTMLDivElement>(null);
  const { user, logout } = useAuth();

  useEffect(() => {
    setProgramsOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setProgramsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  if (pathname.startsWith("/admin")) {
    return null;
  }

  const activeProgram =
    PROGRAMS.find((p) => p.slug === activeProgramSlug) ?? PROGRAMS[0];

  return (
    <header className="sticky top-0 z-50 border-b border-[#e5e7eb] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group focus:outline-none"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#25a6eb] text-white shadow-sm transition-transform duration-200 group-hover:scale-105 group-hover:bg-[#1e8bc4]">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display text-lg font-bold tracking-tight text-[#111827]">
              Hami<span className="text-[#25a6eb]">IT</span>
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#6b7280]">
              Entrance Prep
            </span>
          </div>
        </Link>

        {/* Desktop Quizlet-style Top Menubar */}
        <nav className="hidden md:flex items-center gap-1">
          {/* Programs Dropdown */}
          <div
            ref={menuRef}
            className="relative"
            onMouseEnter={() => setProgramsOpen(true)}
            onMouseLeave={() => setProgramsOpen(false)}
          >
            <button
              type="button"
              onClick={() => setProgramsOpen((o) => !o)}
              aria-expanded={programsOpen}
              className={`flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition-all duration-150 ${
                programsOpen || pathname.startsWith("/exams")
                  ? "bg-[#d3edfb]/70 text-[#1e8bc4]"
                  : "text-[#374151] hover:bg-[#f3f4f6] hover:text-[#111827]"
              }`}
            >
              <span>Programs</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  programsOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {programsOpen && (
              <div className="absolute left-0 top-full pt-2 z-50">
                <div className="w-[540px] rounded-2xl border border-[#e5e7eb] bg-white p-3 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.14)] grid grid-cols-12 gap-2 animate-reveal">
                  {/* Left Pane: Programs */}
                  <div className="col-span-5 border-r border-[#f3f4f6] pr-2 space-y-1">
                    <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#9ca3af]">
                      Entrance Programs
                    </div>
                    {PROGRAMS.map((prog) => {
                      const Icon = prog.icon;
                      const isActive = prog.slug === activeProgram.slug;
                      return (
                        <Link
                          key={prog.slug}
                          href={`/exams/${prog.slug}`}
                          onMouseEnter={() => setActiveProgramSlug(prog.slug)}
                          onClick={() => setProgramsOpen(false)}
                          className={`flex items-center justify-between rounded-xl px-2.5 py-2 transition ${
                            isActive
                              ? "bg-[#d3edfb]/55 text-[#111827]"
                              : "text-[#4b5563] hover:bg-[#f9fafb]"
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <span
                              className="flex h-7 w-7 items-center justify-center rounded-lg"
                              style={{
                                backgroundColor: `${prog.color}18`,
                                color: prog.color,
                              }}
                            >
                              <Icon className="h-4 w-4" />
                            </span>
                            <div>
                              <div className="text-xs font-bold text-[#111827]">
                                {prog.name}
                              </div>
                              <div className="text-[10px] text-[#6b7280]">
                                {prog.subtitle}
                              </div>
                            </div>
                          </div>
                          <ChevronRight className="h-3.5 w-3.5 text-[#9ca3af]" />
                        </Link>
                      );
                    })}
                  </div>

                  {/* Right Pane: Program Sections */}
                  <div className="col-span-7 pl-2 flex flex-col justify-between">
                    <div>
                      <div className="px-2.5 py-1 flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#25a6eb]">
                          {activeProgram.name} Track
                        </span>
                        <Link
                          href={`/exams/${activeProgram.slug}`}
                          onClick={() => setProgramsOpen(false)}
                          className="text-[11px] font-semibold text-[#6b7280] hover:text-[#25a6eb]"
                        >
                          Overview →
                        </Link>
                      </div>
                      <div className="mt-1 space-y-1">
                        {getProgramLinks(activeProgram.slug).map((item) => {
                          const SubIcon = item.icon;
                          return (
                            <Link
                              key={item.label}
                              href={item.href}
                              onClick={() => setProgramsOpen(false)}
                              className="flex items-center gap-3 rounded-xl px-3 py-2 hover:bg-[#f3f4f6]/80 transition group"
                            >
                              <SubIcon className="h-4 w-4 text-[#25a6eb] group-hover:scale-110 transition-transform" />
                              <div>
                                <div className="text-xs font-semibold text-[#111827]">
                                  {item.label}
                                </div>
                                <div className="text-[11px] text-[#6b7280]">
                                  {item.desc}
                                </div>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {NAV_LINKS.map((item) => {
            const Icon = item.icon;
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-150 ${
                  active
                    ? "bg-[#d3edfb]/70 text-[#1e8bc4]"
                    : "text-[#4b5563] hover:bg-[#f3f4f6] hover:text-[#111827]"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-2.5">
              <div className="flex items-center gap-1.5 rounded-full bg-[#d1fae5] px-3 py-1 text-xs font-semibold text-[#065f46]">
                <Flame className="h-3.5 w-3.5 text-[#10b981]" />
                <span>{user.streakDays}d streak</span>
              </div>
              <Link
                href="/performance"
                className="flex items-center gap-2 rounded-full border border-[#e5e7eb] bg-white px-3 py-1.5 text-sm font-medium text-[#111827] hover:border-[#bae6fd] hover:bg-[#f9fafb] transition"
              >
                <User className="h-4 w-4 text-[#25a6eb]" />
                <span>{user.name.split(" ")[0]}</span>
              </Link>
              <button
                onClick={logout}
                title="Sign out"
                className="rounded-lg p-2 text-[#6b7280] hover:bg-[#f3f4f6] hover:text-[#111827] transition"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/auth"
                className="rounded-lg px-3.5 py-2 text-sm font-medium text-[#4b5563] hover:bg-[#f3f4f6] hover:text-[#111827] transition"
              >
                Sign in
              </Link>
              <Link
                href="/mock-tests"
                className="rounded-xl bg-[#25a6eb] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#1e8bc4] active:scale-[0.98] transition-all"
              >
                Start Free Mock
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="md:hidden rounded-lg p-2 text-[#4b5563] hover:bg-[#f3f4f6] transition"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#e5e7eb] bg-white px-4 py-4 space-y-2 max-h-[80vh] overflow-y-auto">
          {/* Mobile Programs Accordion */}
          <div className="rounded-xl border border-[#e5e7eb] bg-[#f9fafb]">
            <button
              type="button"
              onClick={() => setMobileProgramsOpen((v) => !v)}
              className="flex w-full items-center justify-between px-3.5 py-2.5 text-sm font-semibold text-[#111827]"
            >
              <span>Programs (CEE, IOE, IOST, CMAT, Nursing)</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  mobileProgramsOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {mobileProgramsOpen && (
              <div className="px-2 pb-2 space-y-1">
                {PROGRAMS.map((prog) => {
                  const open = mobileExpandedProg === prog.slug;
                  return (
                    <div
                      key={prog.slug}
                      className="rounded-lg bg-white border border-[#f3f4f6]"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setMobileExpandedProg(open ? null : prog.slug)
                        }
                        className="flex w-full items-center justify-between px-3 py-2 text-xs font-bold text-[#111827]"
                      >
                        <span>
                          {prog.name} — {prog.subtitle}
                        </span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform ${
                            open ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {open && (
                        <div className="grid grid-cols-2 gap-1 px-2 pb-2">
                          {getProgramLinks(prog.slug).map((item) => (
                            <Link
                              key={item.label}
                              href={item.href}
                              onClick={() => setMobileOpen(false)}
                              className="rounded-lg bg-[#f9fafb] px-2.5 py-1.5 text-xs font-medium text-[#374151] hover:text-[#25a6eb]"
                            >
                              {item.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {NAV_LINKS.map((item) => {
            const Icon = item.icon;
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                  active
                    ? "bg-[#d3edfb]/70 text-[#1e8bc4]"
                    : "text-[#4b5563] hover:bg-[#f3f4f6]"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}

          <div className="pt-3 border-t border-[#f3f4f6] flex items-center justify-between gap-2">
            {user ? (
              <>
                <span className="text-sm font-medium text-[#111827]">
                  Hi, {user.name.split(" ")[0]}
                </span>
                <button
                  onClick={() => {
                    logout();
                    setMobileOpen(false);
                  }}
                  className="rounded-lg bg-[#f3f4f6] px-3 py-1.5 text-xs font-semibold text-[#374151]"
                >
                  Sign out
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/auth"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 rounded-xl border border-[#e5e7eb] py-2 text-center text-sm font-medium text-[#374151]"
                >
                  Sign in
                </Link>
                <Link
                  href="/mock-tests"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 rounded-xl bg-[#25a6eb] py-2 text-center text-sm font-semibold text-white"
                >
                  Start Mock
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
