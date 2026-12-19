'use client';

import React, { useState, useEffect } from 'react';
import { X, Save, Sliders, CheckCircle2, XCircle, RefreshCw } from 'lucide-react';
import { UserSettings } from '@/types';
import { getSettings, updateSettings, getModelStatus } from '@/lib/api';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SettingsModal({ isOpen, onClose }: SettingsModalProps) {
  const [settings, setSettings] = useState<Partial<UserSettings>>({
    default_model: 'llama-3.3-70b-versatile',
    system_prompt: 'You are IndLan AI, a helpful, precise, and lightweight AI assistant created by Bhavya S Solanki at IndLan Technologies.',
    temperature: 0.7,
  });
  const [modelStatus, setModelStatus] = useState<{ ai_online: boolean; models: string[] }>({
    ai_online: false,
    models: [],
  });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      loadSettingsAndStatus();
    }
  }, [isOpen]);

  async function loadSettingsAndStatus() {
    try {
      const data = await getSettings();
      setSettings(data);
    } catch {
      // Guest or offline
    }
    const status = await getModelStatus();
    setModelStatus(status);
  }

  const handleSave = async () => {
    setSaving(true);
    setMessage(null);
    try {
      await updateSettings(settings);
      setMessage('Settings saved successfully!');
      setTimeout(() => {
        setMessage(null);
        onClose();
      }, 1200);
    } catch (err: any) {
      setMessage(err.message || 'Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-lg glass-panel rounded-2xl border border-white/10 shadow-2xl overflow-hidden">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <div className="flex items-center space-x-2">
            <Sliders className="w-5 h-5 text-cyan-400" />
            <h2 className="font-semibold text-white text-base">System Settings</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 space-y-4 max-h-[75vh] overflow-y-auto">
          
          {/* AI Service Health Banner */}
          <div className="p-3 rounded-xl bg-slate-900/60 border border-white/5 flex items-center justify-between">
            <div className="flex items-center space-x-2.5 text-xs">
              {modelStatus.ai_online ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              ) : (
                <XCircle className="w-4 h-4 text-amber-400 shrink-0" />
              )}
              <div>
                <p className="font-medium text-white">
                  AI Service: {modelStatus.ai_online ? 'Online' : 'Offline / Unreachable'}
                </p>
                <p className="text-[10px] text-slate-400">API Connected</p>
              </div>
            </div>
            <button
              onClick={loadSettingsAndStatus}
              className="p-1.5 text-slate-400 hover:text-cyan-400 rounded-lg hover:bg-slate-800 transition"
              title="Refresh status"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Default Model */}
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Default AI Model
            </label>
            <select
              value={settings.default_model || 'llama-3.3-70b-versatile'}
              onChange={(e) => setSettings({ ...settings, default_model: e.target.value })}
              className="w-full glass-input rounded-xl px-3 py-2 text-xs bg-slate-900"
            >
              <option value="llama-3.3-70b-versatile">Llama 3.3 70B Versatile</option>
              <option value="llama-3.1-8b-instant">Llama 3.1 8B Instant</option>
              <option value="qwen/qwen3-32b">Qwen 3 32B</option>
            </select>
          </div>

          {/* Temperature Slider */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs font-medium text-slate-300">Temperature (Creativity)</label>
              <span className="text-xs font-mono text-cyan-400">{settings.temperature ?? 0.7}</span>
            </div>
            <input
              type="range"
              min="0.0"
              max="1.0"
              step="0.1"
              value={settings.temperature ?? 0.7}
              onChange={(e) => setSettings({ ...settings, temperature: parseFloat(e.target.value) })}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          {/* System Prompt */}
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              System Instruction Prompt
            </label>
            <textarea
              rows={4}
              value={settings.system_prompt || ''}
              onChange={(e) => setSettings({ ...settings, system_prompt: e.target.value })}
              className="w-full glass-input rounded-xl p-3 text-xs resize-none"
              placeholder="Enter system prompt for AI..."
            />
          </div>

          {message && (
            <div className="p-2.5 rounded-xl text-xs text-center bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-medium">
              {message}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-white/10 flex justify-end space-x-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs text-slate-400 hover:text-white transition"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-medium hover:opacity-90 transition shadow-glow"
          >
            <Save className="w-3.5 h-3.5" />
            <span>{saving ? 'Saving...' : 'Save Settings'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
