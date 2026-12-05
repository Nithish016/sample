const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

export type ApiUser = { id: string; name: string; email: string; role: 'STUDENT' | 'ADMIN' };
export type AuthResponse = { user: ApiUser; token: string };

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
    user: { id: string; name: string; email: string; gamification: { xp: number; coins: number; hearts: number; maxHearts: number; streakDays: number; level: number } | null };
    stats: { completedLessons: number; quizAttempts: number; activeCourses: number };
  }>('/dashboard'),
  me: () => request<{ user: ApiUser }>('/auth/me'),
};

export function saveAuthSession(token: string) {
  sessionStorage.setItem('pragya_access_token', token);
}

export function clearAuthSession() {
  sessionStorage.removeItem('pragya_access_token');
}
