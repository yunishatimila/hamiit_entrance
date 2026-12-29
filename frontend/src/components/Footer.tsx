"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { GraduationCap } from "lucide-react";

export function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="border-t border-[#e5e7eb] bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#25a6eb] text-white">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <span className="font-display text-lg font-bold text-[#111827]">
                  Hami<span className="text-[#25a6eb]">IT</span> Entrance
                </span>
              </div>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#6b7280]">
              A calm, distraction-free entrance preparation companion for Nepal&apos;s
              aspiring medical, engineering, IT, management, and nursing students.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#111827]">
              Entrance Exams
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#6b7280]">
              <li><Link href="/exams/cee" className="hover:text-[#25a6eb] transition">CEE (Medical)</Link></li>
              <li><Link href="/exams/ioe" className="hover:text-[#25a6eb] transition">IOE (Engineering)</Link></li>
              <li><Link href="/exams/iost" className="hover:text-[#25a6eb] transition">IOST (BSc CSIT)</Link></li>
              <li><Link href="/exams/cmat" className="hover:text-[#25a6eb] transition">CMAT (Management)</Link></li>
              <li><Link href="/exams/nursing" className="hover:text-[#25a6eb] transition">Nursing Entrance</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#111827]">
              Study Tools
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#6b7280]">
              <li><Link href="/mock-tests" className="hover:text-[#25a6eb] transition">Timed Mock Tests</Link></li>
              <li><Link href="/focus" className="hover:text-[#25a6eb] transition">Focus Forest Timer</Link></li>
              <li><Link href="/resources" className="hover:text-[#25a6eb] transition">Notes &amp; Formula Sheets</Link></li>
              <li><Link href="/performance" className="hover:text-[#25a6eb] transition">Performance Tracker</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#f3f4f6] pt-6 text-xs text-[#9ca3af] sm:flex-row">
          <p>© 2026 HamiIT Entrance. Built for Nepali students.</p>
          <p>Study smart. Stay consistent.</p>
        </div>
      </div>
    </footer>
  );
}
