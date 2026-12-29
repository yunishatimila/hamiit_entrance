import {
  FALLBACK_EXAMS,
  FALLBACK_MOCK_TESTS,
  FALLBACK_PERFORMANCE,
  FALLBACK_QUESTIONS,
  FALLBACK_RESOURCES,
} from "./fallback-data";
import {
  ExamCategory,
  MockTestItem,
  MockTestResult,
  PerformanceOverview,
  QuestionItem,
  StudyResourceItem,
} from "./types";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ||
  "http://localhost:4000/api";

async function fetchApi<T>(
  path: string,
  options?: RequestInit & { token?: string | null },
): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (options?.token) {
    headers["Authorization"] = `Bearer ${options.token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: { ...headers, ...(options?.headers as Record<string, string>) },
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`API error ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export async function getExams(): Promise<ExamCategory[]> {
  try {
    return await fetchApi<ExamCategory[]>("/exams");
  } catch {
    return FALLBACK_EXAMS;
  }
}

export async function getExamBySlug(slug: string): Promise<ExamCategory | null> {
  try {
    return await fetchApi<ExamCategory>(`/exams/${slug}`);
  } catch {
    return FALLBACK_EXAMS.find((e) => e.slug === slug.toLowerCase()) ?? null;
  }
}

export async function getPracticeQuestions(
  slug: string,
  subject?: string,
): Promise<{ exam: ExamCategory; questions: QuestionItem[] }> {
  try {
    const qs = subject ? `?subject=${encodeURIComponent(subject)}` : "";
    return await fetchApi<{ exam: ExamCategory; questions: QuestionItem[] }>(
      `/exams/${slug}/questions${qs}`,
    );
  } catch {
    const exam =
      FALLBACK_EXAMS.find((e) => e.slug === slug.toLowerCase()) ??
      FALLBACK_EXAMS[0];
    let questions = FALLBACK_QUESTIONS[exam.slug] ?? [];
    if (subject) {
      questions = questions.filter((q) => q.subject?.slug === subject);
    }
    return { exam, questions };
  }
}

export async function getDailyQuiz(): Promise<{
  title: string;
  questions: QuestionItem[];
}> {
  try {
    return await fetchApi<{ title: string; questions: QuestionItem[] }>(
      "/exams/daily-quiz",
    );
  } catch {
    const mixed = [
      FALLBACK_QUESTIONS.cee[0],
      FALLBACK_QUESTIONS.ioe[0],
      FALLBACK_QUESTIONS.iost[1],
      FALLBACK_QUESTIONS.cmat[1],
      FALLBACK_QUESTIONS.nursing[0],
    ];
    return {
      title: "Daily 5-Minute Entrance Sprint",
      questions: mixed,
    };
  }
}

export async function getMockTests(examSlug?: string): Promise<MockTestItem[]> {
  try {
    const qs = examSlug ? `?exam=${encodeURIComponent(examSlug)}` : "";
    return await fetchApi<MockTestItem[]>(`/mock-tests${qs}`);
  } catch {
    if (!examSlug) return FALLBACK_MOCK_TESTS;
    return FALLBACK_MOCK_TESTS.filter(
      (m) => m.exam.slug === examSlug.toLowerCase(),
    );
  }
}

export async function getMockTestById(id: string): Promise<MockTestItem | null> {
  try {
    return await fetchApi<MockTestItem>(`/mock-tests/${id}`);
  } catch {
    return FALLBACK_MOCK_TESTS.find((m) => m.id === id) ?? null;
  }
}

export async function submitMockTest(
  id: string,
  payload: {
    answers: Array<{ questionId: string; selectedIndex: number | null }>;
    timeSpentSeconds: number;
  },
  token?: string | null,
): Promise<MockTestResult> {
  try {
    return await fetchApi<MockTestResult>(`/mock-tests/${id}/submit`, {
      method: "POST",
      body: JSON.stringify(payload),
      token,
    });
  } catch {
    // Local fallback grading when offline / demo mode
    const test =
      FALLBACK_MOCK_TESTS.find((m) => m.id === id) ?? FALLBACK_MOCK_TESTS[0];
    const questions = test.questions ?? [];
    const ansMap = new Map(
      payload.answers.map((a) => [a.questionId, a.selectedIndex]),
    );

    let correctCount = 0;
    let wrongCount = 0;
    let skippedCount = 0;

    const review = questions.map((q) => {
      const selectedIndex = ansMap.get(q.id) ?? null;
      const correctIndex = q.correctIndex ?? 0;
      const isSkipped = selectedIndex === null || selectedIndex === undefined;
      const isCorrect = !isSkipped && selectedIndex === correctIndex;
      if (isSkipped) skippedCount++;
      else if (isCorrect) correctCount++;
      else wrongCount++;

      return {
        questionId: q.id,
        prompt: q.prompt,
        options: q.options,
        subject: q.subject?.name ?? "General",
        selectedIndex,
        correctIndex,
        isCorrect,
        isSkipped,
        explanation: q.explanation ?? "Review the core concept for this question.",
      };
    });

    const rawScore = correctCount - wrongCount * test.exam.negativeMarking;
    const score = Math.max(0, Number(rawScore.toFixed(2)));
    const accuracy =
      questions.length > 0
        ? Number(((correctCount / questions.length) * 100).toFixed(1))
        : 0;

    return {
      attemptId: `local-${Date.now()}`,
      mockTestId: test.id,
      examSlug: test.exam.slug,
      examName: test.exam.name,
      score,
      totalMarks: questions.length,
      correctCount,
      wrongCount,
      skippedCount,
      accuracy,
      negativeMarking: test.exam.negativeMarking,
      timeSpentSeconds: payload.timeSpentSeconds,
      review,
    };
  }
}

export async function getResources(params?: {
  exam?: string;
  type?: string;
  q?: string;
}): Promise<StudyResourceItem[]> {
  try {
    const search = new URLSearchParams();
    if (params?.exam) search.set("exam", params.exam);
    if (params?.type) search.set("type", params.type);
    if (params?.q) search.set("q", params.q);
    const qs = search.toString() ? `?${search.toString()}` : "";
    return await fetchApi<StudyResourceItem[]>(`/resources${qs}`);
  } catch {
    return FALLBACK_RESOURCES.filter((r) => {
      if (params?.exam && r.exam.slug !== params.exam) return false;
      if (params?.type && r.type !== params.type) return false;
      if (
        params?.q &&
        !`${r.title} ${r.summary}`
          .toLowerCase()
          .includes(params.q.toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }
}

export async function getPerformanceOverview(
  token?: string | null,
): Promise<PerformanceOverview> {
  try {
    return await fetchApi<PerformanceOverview>("/performance/overview", {
      token,
    });
  } catch {
    return FALLBACK_PERFORMANCE;
  }
}

export async function loginStudent(email: string, password: string) {
  return fetchApi<{
    accessToken: string;
    user: PerformanceOverview["user"] & {
      id: string;
      email: string;
      role: "VIEWER" | "ADMIN";
    };
  }>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export async function registerStudent(payload: {
  name: string;
  email: string;
  password: string;
  targetExam: string;
}) {
  return fetchApi<{
    accessToken: string;
    user: PerformanceOverview["user"] & {
      id: string;
      email: string;
      role: "VIEWER" | "ADMIN";
    };
  }>("/auth/register", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export interface AdminStatsResponse {
  counts: {
    viewers: number;
    admins: number;
    exams: number;
    questions: number;
    mockTests: number;
    resources: number;
    attempts: number;
  };
  recentAttempts: Array<{
    id: string;
    score: number;
    totalMarks: number;
    accuracy: number;
    completedAt: string;
    user?: { name: string; email: string } | null;
    exam: { name: string; slug: string; accentColor: string };
    mockTest?: { title: string } | null;
  }>;
}

export interface AdminUserItem {
  id: string;
  email: string;
  name: string;
  role: "VIEWER" | "ADMIN";
  targetExam: string | null;
  streakDays: number;
  totalXp: number;
  createdAt: string;
  _count: { attempts: number };
}

export interface AdminQuestionItem {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  difficulty: "EASY" | "MEDIUM" | "HARD";
  year?: number | null;
  exam: { slug: string; name: string; accentColor: string };
  subject: { slug: string; name: string };
}

export async function getAdminStats(token: string) {
  return fetchApi<AdminStatsResponse>("/admin/stats", { token });
}

export async function getAdminUsers(token: string) {
  return fetchApi<AdminUserItem[]>("/admin/users", { token });
}

export async function getAdminQuestions(token: string, exam?: string) {
  const qs = exam ? `?exam=${encodeURIComponent(exam)}` : "";
  return fetchApi<AdminQuestionItem[]>(`/admin/questions${qs}`, { token });
}

export async function createAdminQuestion(
  token: string,
  payload: {
    examSlug: string;
    subjectSlug: string;
    difficulty: "EASY" | "MEDIUM" | "HARD";
    prompt: string;
    options: string[];
    correctIndex: number;
    explanation: string;
    year?: number;
  },
) {
  return fetchApi<AdminQuestionItem>("/admin/questions", {
    method: "POST",
    body: JSON.stringify(payload),
    token,
  });
}

export async function deleteAdminQuestion(token: string, id: string) {
  return fetchApi<{ deleted: boolean }>(`/admin/questions/${id}`, {
    method: "DELETE",
    token,
  });
}

export async function createAdminResource(
  token: string,
  payload: {
    examSlug: string;
    subjectSlug?: string;
    title: string;
    summary: string;
    type: "NOTES" | "FORMULA_SHEET" | "PAST_PAPER" | "SYLLABUS";
    readMinutes: number;
    contentMarkdown: string;
    isFeatured?: boolean;
  },
) {
  return fetchApi<StudyResourceItem>("/admin/resources", {
    method: "POST",
    body: JSON.stringify(payload),
    token,
  });
}

export async function deleteAdminResource(token: string, id: string) {
  return fetchApi<{ deleted: boolean }>(`/admin/resources/${id}`, {
    method: "DELETE",
    token,
  });
}
