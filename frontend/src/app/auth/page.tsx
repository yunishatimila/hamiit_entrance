"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { GraduationCap, Sparkles } from "lucide-react";
import { loginStudent, registerStudent } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

export default function AuthPage() {
  const router = useRouter();
  const { setSession } = useAuth();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [targetExam, setTargetExam] = useState("ioe");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res =
        mode === "login"
          ? await loginStudent(email, password)
          : await registerStudent({ name, email, password, targetExam });

      const role = res.user.role ?? "VIEWER";
      setSession(
        {
          id: res.user.id,
          email: res.user.email,
          name: res.user.name,
          role,
          targetExam: res.user.targetExam,
          streakDays: res.user.streakDays,
          totalXp: res.user.totalXp,
        },
        res.accessToken,
      );
      router.push(
        role === "ADMIN" && res.user.email.toLowerCase() === "admin@hamiit.com"
          ? "/admin"
          : "/performance",
      );
    } catch {
      setError("Invalid email or password. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  const handleDemoViewerLogin = async () => {
    setError(null);
    setLoading(true);
    try {
      const res = await loginStudent("aarav@hamiit.com", "student123");
      setSession(
        {
          id: res.user.id,
          email: res.user.email,
          name: res.user.name,
          role: "VIEWER",
          targetExam: res.user.targetExam,
          streakDays: res.user.streakDays,
          totalXp: res.user.totalXp,
        },
        res.accessToken,
      );
      router.push("/performance");
    } catch {
      setSession(
        {
          id: "demo-student",
          email: "aarav@hamiit.com",
          name: "Aarav Adhikari",
          role: "VIEWER",
          targetExam: "ioe",
          streakDays: 7,
          totalXp: 1450,
        },
        "demo-token",
      );
      router.push("/performance");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex max-w-md flex-col justify-center px-4 py-16 sm:px-6">
      <div className="rounded-3xl border border-[#e5e7eb] bg-white p-8 shadow-sm">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#25a6eb] text-white">
            <GraduationCap className="h-6 w-6" />
          </div>
          <h1 className="mt-4 font-display text-2xl font-bold text-[#111827]">
            {mode === "login" ? "Welcome back" : "Create your study account"}
          </h1>
          <p className="mt-1 text-xs text-[#6b7280]">
            Sign in to save your mock test scores, streaks, and study tasks.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-2 rounded-xl bg-[#f3f4f6] p-1 text-xs font-semibold">
          <button
            onClick={() => setMode("login")}
            className={`rounded-lg py-2 transition ${
              mode === "login"
                ? "bg-white text-[#111827] shadow-2xs"
                : "text-[#6b7280]"
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => setMode("register")}
            className={`rounded-lg py-2 transition ${
              mode === "register"
                ? "bg-white text-[#111827] shadow-2xs"
                : "text-[#6b7280]"
            }`}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {mode === "register" && (
            <>
              <div>
                <label className="block text-xs font-semibold text-[#374151] mb-1">
                  Full Name
                </label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Aarav Adhikari"
                  className="w-full rounded-xl border border-[#e5e7eb] px-3.5 py-2.5 text-sm focus:border-[#25a6eb] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#374151] mb-1">
                  Target Exam
                </label>
                <select
                  value={targetExam}
                  onChange={(e) => setTargetExam(e.target.value)}
                  className="w-full rounded-xl border border-[#e5e7eb] px-3.5 py-2.5 text-sm focus:border-[#25a6eb] focus:outline-none bg-white"
                >
                  <option value="cee">CEE (Medical)</option>
                  <option value="ioe">IOE (Engineering)</option>
                  <option value="iost">IOST (BSc CSIT)</option>
                  <option value="cmat">CMAT (Management)</option>
                  <option value="nursing">Nursing</option>
                </select>
              </div>
            </>
          )}

          <div>
            <label className="block text-xs font-semibold text-[#374151] mb-1">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="student@hamiit.com"
              className="w-full rounded-xl border border-[#e5e7eb] px-3.5 py-2.5 text-sm focus:border-[#25a6eb] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#374151] mb-1">
              Password
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl border border-[#e5e7eb] px-3.5 py-2.5 text-sm focus:border-[#25a6eb] focus:outline-none"
            />
          </div>

          {error && (
            <div className="rounded-xl bg-[#fee2e2] px-3.5 py-2.5 text-xs text-[#991b1b]">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#25a6eb] py-3 text-sm font-semibold text-white hover:bg-[#1e8bc4] transition"
          >
            {loading
              ? "Please wait..."
              : mode === "login"
                ? "Sign In"
                : "Create Account"}
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-[#f3f4f6]">
          <button
            type="button"
            disabled={loading}
            onClick={handleDemoViewerLogin}
            className="w-full flex items-center justify-center gap-2 rounded-xl border border-[#bae6fd] bg-[#d3edfb]/40 py-2.5 text-xs font-semibold text-[#1e8bc4] hover:bg-[#d3edfb]/70 transition"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Demo Student (aarav@hamiit.com)
          </button>
        </div>
      </div>
    </div>
  );
}
