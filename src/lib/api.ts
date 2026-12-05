const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

export type ApiUser = { id: string; name: string; email: string; role: 'STUDENT' | 'ADMIN' };
export type AuthResponse = { user: ApiUser; token: string };
export type ApiCourse = { id: string; slug: string; title: string; kingdom: string; description: string; difficulty: string; lessons: Array<{ id: string; title: string; description: string | null; type: string; order: number; xpReward: number; videoUrl: string | null }> };

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = sessionStorage.getItem('pragya_access_token');
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(payload.error || `Request failed (${response.status})`);
  return payload as T;
}

export const api = {
  register: (input: { name: string; email: string; password: string }) =>
    request<AuthResponse>('/auth/register', { method: 'POST', body: JSON.stringify(input) }),
  login: (input: { email: string; password: string }) =>
    request<AuthResponse>('/auth/login', { method: 'POST', body: JSON.stringify(input) }),
  dashboard: () => request<{
    user: ApiUser & { gamification: { xp: number; coins: number; hearts: number; maxHearts: number; streakDays: number; level: number } | null };
    stats: { completedLessons: number; quizAttempts: number; activeCourses: number };
  }>('/dashboard'),
  me: () => request<{ user: ApiUser }>('/auth/me'),
  courses: () => request<{ courses: Array<{ id: string; slug: string; title: string; kingdom: string; description: string; difficulty: string; _count: { lessons: number } }> }>('/courses'),
  course: (id: string) => request<{ course: ApiCourse }>(`/courses/${id}`),
  enroll: (id: string) => request<{ enrollment: { id: string; courseId: string } }>(`/courses/${id}/enroll`, { method: 'POST' }),
  completeLesson: (id: string) => request<{ alreadyCompleted: boolean; xpAwarded: number }>(`/lessons/${id}/complete`, { method: 'POST' }),
  quizzes: () => request<{ quizzes: Array<{ id: string; title: string; description: string; xpReward: number; _count: { questions: number } }> }>('/quizzes'),
  quiz: (id: string) => request<{ quiz: { id: string; title: string; description: string; xpReward: number; questions: Array<{ id: string; prompt: string; choices: string[]; order: number }> } }>(`/quizzes/${id}`),
  submitQuiz: (id: string, answers: Record<string, number>) => request<{ score: number; total: number; xpEarned: number; review: Array<{ questionId: string; selectedAnswer: number | null; correct: boolean; correctAnswer: number; explanation: string }> }>(`/quizzes/${id}/attempts`, { method: 'POST', body: JSON.stringify({ answers }) }),
  chat: (message: string) => request<{ reply: string }>('/ai/chat', { method: 'POST', body: JSON.stringify({ message }) }),
  leaderboard: () => request<{ leaderboard: Array<{ rank: number; xp: number; level: number; user: { id: string; name: string } }> }>('/leaderboard'),
};

export function saveAuthSession(token: string) {
  sessionStorage.setItem('pragya_access_token', token);
}

export function clearAuthSession() {
  sessionStorage.removeItem('pragya_access_token');
}
