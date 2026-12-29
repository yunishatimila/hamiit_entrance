"use client";

import { Suspense, useState } from "react";
import { usePathname } from "next/navigation";
import { PanelLeft, X } from "lucide-react";
import { StudentSidebar } from "@/components/StudentSidebar";

export function ViewerShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  // Admin has its own dedicated sidebar, and Auth is centered/minimal
  if (pathname.startsWith("/admin") || pathname.startsWith("/auth")) {
    return <main className="flex-1">{children}</main>;
  }

  return (
    <div className="flex-1 flex flex-col lg:flex-row mx-auto w-full max-w-[1440px]">
      {/* Mobile Sliding Drawer Trigger */}
      <div className="lg:hidden px-4 pt-3 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setMobileDrawerOpen(true)}
          className="inline-flex items-center gap-2 rounded-xl border border-[#e5e7eb] bg-white px-3.5 py-2 text-xs font-semibold text-[#111827] shadow-2xs hover:border-[#bae6fd] transition"
        >
          <PanelLeft className="h-4 w-4 text-[#25a6eb]" />
          Programs &amp; Syllabus
        </button>
      </div>

      {/* Mobile Slide-Over Drawer */}
      {mobileDrawerOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/30 backdrop-blur-xs"
            onClick={() => setMobileDrawerOpen(false)}
          />
          <div className="relative z-10 flex h-full max-w-[85vw] flex-col p-3 animate-reveal">
            <button
              type="button"
              aria-label="Close programs sidebar"
              onClick={() => setMobileDrawerOpen(false)}
              className="self-end mb-2 rounded-full bg-white p-2 text-[#4b5563] shadow-sm border border-[#e5e7eb]"
            >
              <X className="h-4 w-4" />
            </button>
            <Suspense fallback={null}>
              <StudentSidebar onItemNavigate={() => setMobileDrawerOpen(false)} />
            </Suspense>
          </div>
        </div>
      )}

      {/* Desktop Sticky Sliding Sidebar */}
      <aside className="hidden lg:block shrink-0 pl-4 xl:pl-6 py-6">
        <div className="sticky top-20">
          <Suspense fallback={null}>
            <StudentSidebar />
          </Suspense>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">{children}</main>
    </div>
  );
}
