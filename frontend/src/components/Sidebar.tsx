'use client';

import React from 'react';
import { Plus, MessageSquare, Trash2, Settings, User as UserIcon, LogOut, Cpu, Sparkles, Globe } from 'lucide-react';
import { ChatSession } from '@/types';
import { useAuth } from '@/context/AuthContext';

interface SidebarProps {
  sessions: ChatSession[];
  currentSessionId: string | null;
  onSelectSession: (id: string) => void;
  onNewChat: () => void;
  onDeleteSession: (id: string, e: React.MouseEvent) => void;
  onOpenSettings: () => void;
  onOpenProfile: () => void;
  onOpenAuth: () => void;
  isOpen: boolean;
  onToggle: () => void;
}

export function Sidebar({
  sessions,
  currentSessionId,
  onSelectSession,
  onNewChat,
  onDeleteSession,
  onOpenSettings,
  onOpenProfile,
  onOpenAuth,
  isOpen,
}: SidebarProps) {
  const { user, logoutUser } = useAuth();

  return (
    <aside
      className={`fixed md:static inset-y-0 left-0 z-40 w-72 glass-panel border-r border-white/10 flex flex-col transition-transform duration-300 ${
        isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
      }`}
    >
      {/* Brand Header */}
      <div className="p-4 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <img
            src="/logo.png"
            alt="IndLan AI Logo"
            className="w-10 h-10 rounded-xl object-cover border border-cyan-500/40 shadow-glow"
          />
          <div>
            <h1 className="font-bold text-base text-white tracking-wide flex items-center gap-1.5">
              IndLan AI
              <span className="text-[9px] bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 px-1.5 py-0.5 rounded-full font-mono">
                v1.0
              </span>
            </h1>
            <a
              href="https://www.bhavyasolanki.online"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] text-cyan-400 hover:text-cyan-300 hover:underline flex items-center gap-1"
            >
              <span>bhavyasolanki.online</span>
              <Globe className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Action Button: New Chat */}
      <div className="p-3">
        <button
          onClick={onNewChat}
          className="w-full flex items-center justify-center space-x-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-cyan-500/20 to-blue-600/20 hover:from-cyan-500/30 hover:to-blue-600/30 border border-cyan-500/40 text-cyan-300 hover:text-cyan-200 font-medium text-sm transition-all duration-200 shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>New Conversation</span>
        </button>
      </div>

      {/* Chat History List */}
      <div className="flex-1 overflow-y-auto px-3 py-2 space-y-1">
        <div className="text-[11px] font-semibold text-slate-400 px-3 uppercase tracking-wider mb-2">
          Chat History
        </div>
        {sessions.length === 0 ? (
          <div className="text-center py-8 text-xs text-slate-500">
            No previous chats found.
          </div>
        ) : (
          sessions.map((session) => {
            const isActive = session.id === currentSessionId;
            return (
              <div
                key={session.id}
                onClick={() => onSelectSession(session.id)}
                className={`group flex items-center justify-between px-3 py-2.5 rounded-xl cursor-pointer text-xs transition-all ${
                  isActive
                    ? 'bg-cyan-500/15 border border-cyan-500/30 text-white font-medium shadow-sm'
                    : 'text-slate-300 hover:bg-slate-800/50 hover:text-white border border-transparent'
                }`}
              >
                <div className="flex items-center space-x-2.5 min-w-0">
                  <MessageSquare className={`w-4 h-4 shrink-0 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
                  <span className="truncate">{session.title || 'Conversation'}</span>
                </div>
                <button
                  onClick={(e) => onDeleteSession(session.id, e)}
                  className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-red-400 transition-opacity rounded"
                  title="Delete chat"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })
        )}
      </div>

      {/* Hardware Optimization Info */}
      <div className="px-3 py-2.5 mx-3 mb-2 rounded-xl bg-slate-900/60 border border-white/5 text-[11px] text-slate-400 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Cpu className="w-3.5 h-3.5 text-cyan-400" />
          <span>Core i5-3470 (Lightweight)</span>
        </div>
        <span className="text-[10px] text-emerald-400 font-mono">10GB RAM</span>
      </div>

      {/* Footer / User Options */}
      <div className="p-3 border-t border-white/10 space-y-1">
        {user ? (
          <div className="flex items-center justify-between p-2 rounded-xl bg-slate-900/40 border border-white/5">
            <button
              onClick={onOpenProfile}
              className="flex items-center space-x-2.5 min-w-0 text-left hover:opacity-80 transition"
            >
              <div className="w-8 h-8 rounded-full bg-cyan-500/20 text-cyan-300 font-bold text-xs flex items-center justify-center border border-cyan-500/40">
                {user.username.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-white truncate">{user.username}</p>
                <p className="text-[10px] text-slate-400 truncate">{user.email}</p>
              </div>
            </button>
            <div className="flex items-center space-x-1">
              <button
                onClick={onOpenSettings}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
                title="Settings"
              >
                <Settings className="w-4 h-4" />
              </button>
              <button
                onClick={logoutUser}
                className="p-1.5 text-slate-400 hover:text-red-400 rounded-lg hover:bg-slate-800 transition"
                title="Logout"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between gap-2">
            <button
              onClick={onOpenAuth}
              className="flex-1 py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-cyan-300 text-xs font-medium text-center transition"
            >
              Sign In / Register
            </button>
            <button
              onClick={onOpenSettings}
              className="p-2 text-slate-400 hover:text-white rounded-xl bg-slate-900/40 border border-white/5 hover:bg-slate-800 transition"
              title="Settings"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}
