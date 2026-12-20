import { ChatSession, ChatMessage, UserSettings, User } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || (
  process.env.NODE_ENV === 'development' ? 'http://localhost:8000' : ''
);

export function getAuthToken(): string | null {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('indlan_token');
  }
  return null;
}

export function setAuthToken(token: string) {
  if (typeof window !== 'undefined') {
    localStorage.setItem('indlan_token', token);
  }
}

export function removeAuthToken() {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('indlan_token');
  }
}

async function fetchWithAuth(url: string, options: RequestInit = {}) {
  const token = getAuthToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  const response = await fetch(`${API_BASE_URL}${url}`, {
    ...options,
    headers,
  });

  if (response.status === 401) {
    removeAuthToken();
  }

  return response;
}

export async function login(email: string, password: string) {
  const res = await fetch(`${API_BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.detail || 'Login failed');
  }
  const data = await res.json();
  setAuthToken(data.access_token);
  return data;
}

export async function register(username: string, email: string, password: string) {
  const res = await fetch(`${API_BASE_URL}/api/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, email, password }),
  });
  if (!res.ok) {
    const error = await res.json().catch(() => ({ detail: `Registration failed: ${res.status}` }));
    console.error('Registration error:', error);
    throw new Error(error.detail || `Registration failed: ${res.status}`);
  }
  const data = await res.json();
  setAuthToken(data.access_token);
  return data;
}

export async function getMe(): Promise<User> {
  const res = await fetchWithAuth('/api/auth/me');
  if (!res.ok) throw new Error('Unauthorized');
  return res.json();
}

export async function getSessions(): Promise<ChatSession[]> {
  const res = await fetchWithAuth('/api/chat/sessions');
  if (!res.ok) throw new Error('Failed to load chat history');
  return res.json();
}

export async function getSessionDetails(id: string): Promise<ChatSession> {
  const res = await fetchWithAuth(`/api/chat/sessions/${id}`);
  if (!res.ok) throw new Error('Failed to load conversation');
  return res.json();
}

export async function deleteSession(id: string): Promise<void> {
  const res = await fetchWithAuth(`/api/chat/sessions/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete chat session');
}

export async function getSettings(): Promise<UserSettings> {
  const res = await fetchWithAuth('/api/settings');
  if (!res.ok) throw new Error('Failed to fetch user settings');
  return res.json();
}

export async function updateSettings(settings: Partial<UserSettings>): Promise<UserSettings> {
  const res = await fetchWithAuth('/api/settings', {
    method: 'PUT',
    body: JSON.stringify(settings),
  });
  if (!res.ok) throw new Error('Failed to update settings');
  return res.json();
}

export async function getModelStatus() {
  const res = await fetch(`${API_BASE_URL}/api/settings/models`);
  if (!res.ok) return {
      ai_online: false,
      models: [],
      recommended: ['qwen/qwen3.8-27b', 'openai/gpt-oss-20b'],
    };
  return res.json();
}

export async function streamChatResponse(
  prompt: string,
  model: string,
  sessionId: string | null,
  onChunk: (chunk: string, metaSessionId?: string) => void,
  onComplete: () => void,
  onError: (err: string) => void,
  signal?: AbortSignal
) {
  const token = getAuthToken();
  try {
    const response = await fetch(`${API_BASE_URL}/api/chat/stream`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({
        prompt,
        model,
        session_id: sessionId,
      }),
      signal,
    });

    if (!response.ok) {
      const errJson = await response.json().catch(() => ({}));
      onError(errJson.detail || `Server error: ${response.status}`);
      return;
    }

    const reader = response.body?.getReader();
    if (!reader) {
      onError('Stream reader initialization failed');
      return;
    }

    const decoder = new TextDecoder('utf-8');
    let isFirstChunk = true;
    let currentSessionId = sessionId;

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      let text = decoder.decode(value, { stream: true });

      if (isFirstChunk && text.startsWith('[SESSION_ID:')) {
        const match = text.match(/\[SESSION_ID:(.*?)\]\n/);
        if (match) {
          currentSessionId = match[1];
          text = text.replace(/\[SESSION_ID:(.*?)\]\n/, '');
        }
        isFirstChunk = false;
      }

      if (text) {
        onChunk(text, currentSessionId || undefined);
      }
    }

    onComplete();
  } catch (error: any) {
    if (error.name === 'AbortError') {
      onError('Generation stopped by user');
    } else {
      onError(error.message || 'Stream connection error');
    }
  }
}

// Admin API functions
export async function getAdminStats() {
  const res = await fetchWithAuth('/api/admin/stats');
  if (!res.ok) throw new Error('Failed to fetch admin stats');
  return res.json();
}

export async function getAllUsers() {
  const res = await fetchWithAuth('/api/admin/users');
  if (!res.ok) throw new Error('Failed to fetch users');
  return res.json();
}

export async function createUser(userData: any) {
  const res = await fetchWithAuth('/api/admin/users', {
    method: 'POST',
    body: JSON.stringify(userData),
  });
  if (!res.ok) throw new Error('Failed to create user');
  return res.json();
}

export async function updateUser(userId: number, userData: any) {
  const res = await fetchWithAuth(`/api/admin/users/${userId}`, {
    method: 'PUT',
    body: JSON.stringify(userData),
  });
  if (!res.ok) throw new Error('Failed to update user');
  return res.json();
}

export async function deleteUser(userId: number) {
  const res = await fetchWithAuth(`/api/admin/users/${userId}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Failed to delete user');
}

export async function suspendUser(userId: number) {
  const res = await fetchWithAuth(`/api/admin/users/${userId}/suspend`, {
    method: 'POST',
  });
  if (!res.ok) throw new Error('Failed to suspend user');
  return res.json();
}

export async function activateUser(userId: number) {
  const res = await fetchWithAuth(`/api/admin/users/${userId}/activate`, {
    method: 'POST',
  });
  if (!res.ok) throw new Error('Failed to activate user');
  return res.json();
}

export async function resetUserPassword(userId: number) {
  const res = await fetchWithAuth(`/api/admin/users/${userId}/reset-password`, {
    method: 'POST',
  });
  if (!res.ok) throw new Error('Failed to reset password');
  return res.json();
}

export async function getAnalytics(timeRange: string = '7d') {
  const res = await fetchWithAuth(`/api/admin/analytics?range=${timeRange}`);
  if (!res.ok) throw new Error('Failed to fetch analytics');
  return res.json();
}

export async function getTransactions() {
  const res = await fetchWithAuth('/api/admin/transactions');
  if (!res.ok) throw new Error('Failed to fetch transactions');
  return res.json();
}

export async function getDonations() {
  const res = await fetchWithAuth('/api/admin/donations');
  if (!res.ok) throw new Error('Failed to fetch donations');
  return res.json();
}

export async function getActivityLogs() {
  const res = await fetchWithAuth('/api/admin/activity-logs');
  if (!res.ok) throw new Error('Failed to fetch activity logs');
  return res.json();
}

export async function generateReport(type: string, format: string, dateRange: string) {
  const res = await fetchWithAuth(`/api/admin/reports?type=${type}&format=${format}&range=${dateRange}`, {
    method: 'POST',
  });
  if (!res.ok) throw new Error('Failed to generate report');
  return res.json();
}

export async function executeIndLan(code: string): Promise<{ stdout: string; ok: boolean; error?: string }> {
  const res = await fetchWithAuth('/api/chat/execute', {
    method: 'POST',
    body: JSON.stringify({ code }),
  });
  if (!res.ok) {
    const error = await res.json().catch(() => ({ detail: `Execution failed: ${res.status}` }));
    throw new Error(error.detail || 'IndLan execution failed');
  }
  return res.json();
}
