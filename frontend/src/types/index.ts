export interface User {
  id: number | string;
  username: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  is_admin?: boolean;
  created_at: string;
}

export interface ChatMessage {
  id?: number;
  session_id?: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  created_at?: string;
}

export interface ChatSession {
  id: string;
  title: string;
  model_used: string;
  created_at: string;
  updated_at: string;
  messages?: ChatMessage[];
}

export interface UserSettings {
  id: number;
  user_id: number;
  default_model: string;
  system_prompt: string;
  temperature: number;
  top_p: number;
  language: string;
}

export interface ModelOption {
  id: string;
  name: string;
  description: string;
  tag: 'primary' | 'secondary' | 'optional';
}
