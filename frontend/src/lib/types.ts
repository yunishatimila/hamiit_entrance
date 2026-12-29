export interface SubjectItem {
  id: string;
  slug: string;
  name: string;
  description: string;
  weightage: number;
  _count?: { questions: number };
}

export interface ExamCategory {
  id: string;
  slug: string;
  name: string;
  fullName: string;
  tagline: string;
  description: string;
  accentColor: string;
  totalMarks: number;
  durationMinutes: number;
  negativeMarking: number;
  subjects: SubjectItem[];
  _count?: {
    questions: number;
    mockTests: number;
    resources: number;
  };
}

export interface QuestionItem {
  id: string;
  prompt: string;
  options: string[];
  correctIndex?: number;
  explanation?: string;
  difficulty: "EASY" | "MEDIUM" | "HARD";
  year?: number | null;
  subject?: { name: string; slug: string };
  exam?: { name: string; slug: string };
}

export interface MockTestItem {
  id: string;
  title: string;
  description: string;
  durationMinutes: number;
  totalMarks: number;
  difficulty: "EASY" | "MEDIUM" | "HARD";
  isFeatured: boolean;
  exam: {
    id: string;
    slug: string;
    name: string;
    fullName?: string;
    accentColor: string;
    negativeMarking: number;
  };
  _count?: { questions: number; attempts: number };
  questions?: QuestionItem[];
}

export interface MockTestResult {
  attemptId: string;
  mockTestId: string;
  examSlug: string;
  examName: string;
  score: number;
  totalMarks: number;
  correctCount: number;
  wrongCount: number;
  skippedCount: number;
  accuracy: number;
  negativeMarking: number;
  timeSpentSeconds: number;
  review: Array<{
    questionId: string;
    prompt: string;
    options: string[];
    subject: string;
    selectedIndex: number | null;
    correctIndex: number;
    isCorrect: boolean;
    isSkipped: boolean;
    explanation: string;
  }>;
}

export interface StudyResourceItem {
  id: string;
  title: string;
  summary: string;
  type: "NOTES" | "FORMULA_SHEET" | "PAST_PAPER" | "SYLLABUS";
  readMinutes: number;
  contentMarkdown: string;
  isFeatured: boolean;
  exam: { slug: string; name: string; accentColor: string };
  subject?: { name: string; slug: string } | null;
}

export interface PerformanceOverview {
  user: {
    name: string;
    targetExam: string | null;
    streakDays: number;
    totalXp: number;
  };
  summary: {
    totalAttempts: number;
    avgAccuracy: number;
    totalQuestionsSolved: number;
    totalTimeMinutes: number;
  };
  examBreakdown: Array<{
    slug: string;
    name: string;
    accentColor: string;
    attempts: number;
    averageAccuracy: number;
  }>;
  recentAttempts: Array<{
    id: string;
    mode: string;
    score: number;
    totalMarks: number;
    accuracy: number;
    timeSpentSeconds: number;
    completedAt: string;
    exam: { slug: string; name: string; accentColor: string };
    mockTest?: { title: string } | null;
  }>;
}
