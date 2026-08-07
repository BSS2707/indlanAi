'use client';

import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import { User, Copy, Check, Sparkles } from 'lucide-react';
import { ChatMessage } from '@/types';

interface MessageItemProps {
  message: ChatMessage;
  darkMode?: boolean;
}

export function MessageItem({ message, darkMode = false }: MessageItemProps) {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const isUser = message.role === 'user';

  const handleCopyCode = (codeText: string) => {
    navigator.clipboard.writeText(codeText);
    setCopiedCode(codeText);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div className={`flex w-full space-x-3 md:space-x-4 p-4 md:p-6 transition-all ${
      isUser ? 'bg-transparent' : 'glass-card border-y border-white/5'
    }`}>
      {/* Avatar */}
      <div className="shrink-0">
        {isUser ? (
          <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300">
            <User className="w-4 h-4" />
          </div>
        ) : (
          <img
            src="/logo.png"
            alt="IndLan AI"
            className="w-8 h-8 rounded-xl object-cover border border-cyan-500/30 shadow-glow"
          />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold tracking-wider text-slate-400">
            {isUser ? 'You' : 'IndLan AI'}
          </span>
          {message.created_at && (
            <span className="text-[10px] text-slate-500 font-mono">
              {new Date(message.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          )}
        </div>

        {/* Text / Markdown Render */}
        <div className={`prose prose-invert max-w-none text-sm leading-relaxed break-words ${darkMode ? 'text-white' : 'text-black'}`}>
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeHighlight]}
            components={{
              code({ node, inline, className, children, ...props }: any) {
                const match = /language-(\w+)/.exec(className || '');
                const codeString = String(children).replace(/\n$/, '');

                if (!inline && match) {
                  return (
                    <div className="relative group my-3 rounded-xl overflow-hidden border border-white/10 bg-[#0D1117]">
                      <div className="flex items-center justify-between px-4 py-1.5 bg-slate-900/80 border-b border-white/10 text-xs text-slate-400 font-mono">
                        <span>{match[1]}</span>
                        <button
                          onClick={() => handleCopyCode(codeString)}
                          className="flex items-center space-x-1 hover:text-white transition px-2 py-0.5 rounded bg-slate-800/60"
                        >
                          {copiedCode === codeString ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-400" />
                              <span className="text-emerald-400 text-[10px]">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              <span className="text-[10px]">Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                      <pre className="p-4 overflow-x-auto text-xs font-mono leading-relaxed">
                        <code className={className} {...props}>
                          {children}
                        </code>
                      </pre>
                    </div>
                  );
                }
                return (
                  <code className="bg-slate-800/80 text-cyan-300 px-1.5 py-0.5 rounded text-xs font-mono" {...props}>
                    {children}
                  </code>
                );
              },
            }}
          >
            {message.content}
          </ReactMarkdown>
        </div>
      </div>
    </div>
  );
}
