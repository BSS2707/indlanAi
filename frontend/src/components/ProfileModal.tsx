'use client';

import React from 'react';
import { X, User as UserIcon, Shield, Cpu, HardDrive, Sparkles, Building, Code, Globe } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ProfileModal({ isOpen, onClose }: ProfileModalProps) {
  const { user } = useAuth();

  if (!isOpen || !user) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-md glass-panel rounded-2xl border border-white/10 shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-white/10 shrink-0">
          <div className="flex items-center space-x-2">
            <UserIcon className="w-5 h-5 text-cyan-400" />
            <h2 className="font-semibold text-white text-base">User Profile</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-4 overflow-y-auto flex-1">
          
          {/* User Card */}
          <div className="flex items-center space-x-4 p-4 rounded-xl bg-slate-900/60 border border-white/5">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-lg shadow-glow">
              {user.username.charAt(0).toUpperCase()}
            </div>
            <div>
              <h3 className="font-bold text-white text-base">{user.username}</h3>
              <p className="text-xs text-slate-400">{user.email}</p>
              <span className="inline-block mt-1 text-[10px] bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded-full font-mono">
                Verified Account
              </span>
            </div>
          </div>

          {/* System Telemetry */}
          <div className="space-y-2">
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Hardware Profile
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="p-3 rounded-xl bg-slate-900/40 border border-white/5 flex items-center space-x-2">
                <Cpu className="w-4 h-4 text-cyan-400" />
                <div className="text-[11px]">
                  <p className="text-slate-400">Processor</p>
                  <p className="font-medium text-white">Intel i5-3470</p>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/40 border border-white/5 flex items-center space-x-2">
                <HardDrive className="w-4 h-4 text-cyan-400" />
                <div className="text-[11px]">
                  <p className="text-slate-400">RAM Limit</p>
                  <p className="font-medium text-white">10 GB</p>
                </div>
              </div>
            </div>
          </div>

          {/* Project Credits */}
          <div className="p-4 rounded-xl bg-gradient-to-br from-cyan-950/30 to-slate-900/50 border border-cyan-500/20 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-cyan-400 text-xs font-semibold">
                <Sparkles className="w-4 h-4" />
                <span>IndLan AI Platform</span>
              </div>
              <a
                href="https://www.bhavyasolanki.online"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1 font-mono hover:underline"
              >
                <span>www.bhavyasolanki.online</span>
                <Globe className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="text-xs space-y-1 text-slate-300 pt-1 border-t border-white/5">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1 text-slate-400"><Code className="w-3.5 h-3.5" /> Creator</span>
                <span className="font-medium text-white">Bhavya S Solanki</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1 text-slate-400"><Building className="w-3.5 h-3.5" /> Company</span>
                <span className="font-medium text-white">IndLan Technologies</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-white/10 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 text-xs text-slate-300 hover:text-white transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
