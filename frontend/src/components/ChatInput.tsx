'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Send, ChevronDown, Cpu, Sparkles, Square } from 'lucide-react';

interface ChatInputProps {
  onSendMessage: (text: string, model: string) => void;
  isStreaming: boolean;
  selectedModel: string;
  onSelectModel: (model: string) => void;
  onStopGeneration?: () => void;
  darkMode?: boolean;
}

const MODELS = [
  { id: 'llama-3.3-70b-versatile', label: 'Llama 3.3 70B Versatile', tag: 'Recommended' },
  { id: 'llama-3.1-8b-instant', label: 'Llama 3.1 8B Instant', tag: 'Fast' },
  { id: 'qwen/qwen3-32b', label: 'Qwen 3 32B', tag: 'Reasoning' },
];

export function ChatInput({
  onSendMessage,
  isStreaming,
  selectedModel,
  onSelectModel,
  darkMode = false,
  onStopGeneration,
}: ChatInputProps) {
  const [input, setInput] = useState('');
  const [showModelPicker, setShowModelPicker] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 180)}px`;
    }
  }, [input]);

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() || isStreaming) return;
    onSendMessage(input.trim(), selectedModel);
    setInput('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const activeModelObj = MODELS.find((m) => m.id === selectedModel) || MODELS[0];

  return (
    <div className="w-full max-w-4xl mx-auto px-4 pb-4 md:pb-6">
      <div className="relative glass-panel rounded-2xl p-2.5 border border-white/10 shadow-glass focus-within:border-cyan-500/50 transition-all">
        
        {/* Model Selector Bar */}
        <div className="flex items-center justify-between px-2 pb-2 border-b border-white/5 mb-2">
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowModelPicker(!showModelPicker)}
              className="flex items-center space-x-1.5 px-2.5 py-1 rounded-lg bg-slate-900/60 hover:bg-slate-800/80 border border-white/10 text-xs text-slate-300 transition"
            >
              <Cpu className="w-3.5 h-3.5 text-cyan-400" />
              <span className="font-medium text-white">{activeModelObj.label}</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>

            {showModelPicker && (
              <div className="absolute bottom-full left-0 mb-2 w-64 glass-panel rounded-xl border border-white/10 shadow-2xl p-1.5 z-50 animate-fade-in">
                <div className="text-[10px] font-semibold text-slate-400 px-2 py-1 uppercase tracking-wider">
                  Hardware-Optimized Models
                </div>
                {MODELS.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => {
                      onSelectModel(m.id);
                      setShowModelPicker(false);
                    }}
                    className={`w-full flex items-center justify-between p-2 rounded-lg text-xs text-left transition ${
                      selectedModel === m.id
                        ? 'bg-cyan-500/20 text-cyan-300 font-medium border border-cyan-500/30'
                        : 'text-slate-300 hover:bg-slate-800/60'
                    }`}
                  >
                    <span>{m.label}</span>
                    <span className="text-[9px] bg-slate-800 px-1.5 py-0.5 rounded text-slate-400 font-mono">
                      {m.tag}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center space-x-1 text-[11px] text-slate-400">
            <Sparkles className="w-3 h-3 text-cyan-400" />
            <span>Low-hardware Engine</span>
          </div>
        </div>

        {/* Text Area Input */}
        <form onSubmit={handleSubmit} className="flex items-end space-x-2">
          <textarea
            ref={textareaRef}
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask IndLan AI anything... (Press Enter to send, Shift+Enter for new line)"
            className={`flex-1 bg-transparent border-none text-sm placeholder-slate-500 focus:outline-none resize-none px-2 py-1 max-h-44 scrollbar-thin ${darkMode ? 'text-white' : 'text-black'}`}
          />

          <button
            type="submit"
            disabled={!input.trim() || isStreaming}
            className={`p-2.5 rounded-xl flex items-center justify-center transition-all ${
              input.trim() && !isStreaming
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-glow hover:opacity-95 cursor-pointer'
                : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-white/5'
            }`}
          >
            {isStreaming ? (
              <div className="w-4 h-4 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
          </button>

          {isStreaming && onStopGeneration && (
            <button
              type="button"
              onClick={onStopGeneration}
              className="p-2.5 rounded-xl flex items-center justify-center bg-red-500/20 text-red-400 hover:bg-red-500/30 transition border border-red-500/30"
              title="Stop generation"
            >
              <Square className="w-4 h-4" />
            </button>
          )}
        </form>
      </div>

      <p className="text-center text-[10px] text-slate-500 mt-2">
        IndLan AI Phase 1 • Optimized for Intel Core i5-3470 & Integrated Graphics
      </p>
    </div>
  );
}
