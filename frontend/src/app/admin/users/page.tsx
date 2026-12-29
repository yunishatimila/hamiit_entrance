"use client";

import { useEffect, useState } from "react";
import { Flame, ShieldCheck, User } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { AdminUserItem, getAdminUsers } from "@/lib/api";

export default function AdminUsersPage() {
  const { token } = useAuth();
  const [users, setUsers] = useState<AdminUserItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) return;
    getAdminUsers(token)
      .then(setUsers)
      .finally(() => setLoading(false));
  }, [token]);

  return (
    <div className="rounded-2xl border border-[#e5e7eb] bg-white p-6 space-y-5">
      <div>
        <h1 className="font-display text-xl font-bold text-[#111827]">
          Students &amp; Admins
        </h1>
        <p className="text-xs text-[#6b7280]">
          Accounts stored in NeonDB with role-based access (`VIEWER` vs `ADMIN`).
        </p>
      </div>

      {loading ? (
        <div className="h-32 rounded-2xl skeleton-shimmer" />
      ) : (
        <div className="space-y-3">
          {users.map((u) => (
            <div
              key={u.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#f3f4f6] bg-[#f9fafb] p-4"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-[#e5e7eb]">
                  {u.role === "ADMIN" ? (
                    <ShieldCheck className="h-5 w-5 text-[#25a6eb]" />
                  ) : (
                    <User className="h-5 w-5 text-[#6b7280]" />
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-[#111827]">
                      {u.name}
                    </span>
                    <span
                      className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${
                        u.role === "ADMIN"
                          ? "bg-[#111827] text-white"
                          : "bg-[#d3edfb] text-[#1e8bc4]"
                      }`}
                    >
                      {u.role}
                    </span>
                  </div>
                  <div className="text-xs text-[#6b7280]">{u.email}</div>
                </div>
              </div>

              <div className="flex items-center gap-4 text-xs text-[#4b5563]">
                {u.targetExam && (
                  <span className="uppercase font-semibold text-[#25a6eb]">
                    {u.targetExam}
                  </span>
                )}
                <span className="inline-flex items-center gap-1">
                  <Flame className="h-3.5 w-3.5 text-[#10b981]" />
                  {u.streakDays}d
                </span>
                <span className="font-semibold text-[#111827]">
                  {u.totalXp} XP
                </span>
                <span>{u._count.attempts} tests</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
