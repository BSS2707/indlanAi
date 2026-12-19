'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { 
  MessageSquare, 
  History, 
  Cpu, 
  Heart, 
  User, 
  Settings, 
  HelpCircle, 
  LogOut,
  Plus,
  Search,
  MoreVertical,
  Moon,
  Sun,
  Menu,
  PanelLeft,
  PanelLeftClose,
  Trash2
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { ChatSession, ChatMessage } from '@/types';
import { getSessions, getSessionDetails, deleteSession, streamChatResponse } from '@/lib/api';
import { MessageItem } from '@/components/MessageItem';
import { ChatInput } from '@/components/ChatInput';

export default function ChatPage() {
  const { user, loading, logoutUser } = useAuth();
  const router = useRouter();
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [selectedModel, setSelectedModel] = useState<string>('llama-3.3-70b-versatile');
  const [isStreaming, setIsStreaming] = useState<boolean>(false);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [abortController, setAbortController] = useState<AbortController | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Redirect to login if not authenticated, redirect admin to admin dashboard
  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    } else if (!loading && user && user.is_admin) {
      router.push('/admin');
    }
  }, [user, loading, router]);

  // Load chat sessions when user is authenticated
  useEffect(() => {
    if (user) {
      loadSessions();
    }
  }, [user]);

  const loadSessions = async () => {
    try {
      const data = await getSessions();
      setSessions(data);
    } catch {
      setSessions([]);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isStreaming]);

  const handleSelectSession = async (id: string) => {
    setCurrentSessionId(id);
    try {
      const details = await getSessionDetails(id);
      setMessages(details.messages || []);
      if (details.model_used) {
        setSelectedModel(details.model_used);
      }
    } catch {
      setMessages([]);
    }
  };

  const handleNewChat = () => {
    setCurrentSessionId(null);
    setMessages([]);
  };

  const handleDeleteSession = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await deleteSession(id);
      setSessions((prev) => prev.filter((s) => s.id !== id));
      if (currentSessionId === id) {
        handleNewChat();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSendMessage = async (prompt: string, model: string) => {
    const userMsg: ChatMessage = {
      role: 'user',
      content: prompt,
      created_at: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsStreaming(true);

    let assistantContent = '';
    
    setMessages((prev) => [
      ...prev,
      {
        role: 'assistant',
        content: '',
        created_at: new Date().toISOString(),
      },
    ]);

    const controller = new AbortController();
    setAbortController(controller);

    await streamChatResponse(
      prompt,
      model,
      currentSessionId,
      (chunk, metaSessionId) => {
        if (metaSessionId && !currentSessionId) {
          setCurrentSessionId(metaSessionId);
        }
        assistantContent += chunk;
        setMessages((prev) => {
          const newMsgs = [...prev];
          const lastIdx = newMsgs.length - 1;
          if (lastIdx >= 0 && newMsgs[lastIdx].role === 'assistant') {
            newMsgs[lastIdx] = {
              ...newMsgs[lastIdx],
              content: assistantContent,
            };
          }
          return newMsgs;
        });
      },
      () => {
        setIsStreaming(false);
        setAbortController(null);
        loadSessions();
      },
      (errorMsg) => {
        setIsStreaming(false);
        setAbortController(null);
        if (errorMsg !== 'Generation stopped by user') {
          setMessages((prev) => {
            const newMsgs = [...prev];
            const lastIdx = newMsgs.length - 1;
            if (lastIdx >= 0 && newMsgs[lastIdx].role === 'assistant') {
              newMsgs[lastIdx] = {
                ...newMsgs[lastIdx],
                content: `⚠️ ${errorMsg}`,
              };
            }
            return newMsgs;
          });
        }
      },
      controller.signal
    );
  };

  const handleStopGeneration = () => {
    if (abortController) {
      abortController.abort();
      setIsStreaming(false);
      setAbortController(null);
    }
  };

  const handleLogout = async () => {
    await logoutUser();
    router.push('/login');
  };

  // Show loading state while checking auth
  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center bg-[#0F172A]">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-400 text-sm font-medium">Loading IndLan AI...</p>
        </div>
      </div>
    );
  }

  // Don't render if not authenticated
  if (!user) {
    return null;
  }

  const navItems = [
    { id: 'chat', label: 'New Chat', icon: MessageSquare, action: handleNewChat },
    { id: 'history', label: 'History', icon: History, action: () => router.push('/history') },
    { id: 'models', label: 'AI Models', icon: Cpu, action: () => router.push('/models') },
    { id: 'donate', label: 'Donate', icon: Heart, action: () => router.push('/donate') },
    { id: 'settings', label: 'Settings', icon: Settings, action: () => router.push('/settings') },
  ];

  const filteredSessions = sessions.filter(session =>
    session.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className={`flex-1 flex w-full h-full overflow-hidden ${darkMode ? 'bg-[#0F172A] text-slate-100' : 'bg-slate-50 text-slate-900'} relative`}>
      
      {/* Mobile Drawer Overlay Backdrop */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-30 md:hidden backdrop-blur-sm transition-opacity"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      
      {/* Sidebar (Mobile Slide-over & Desktop Expandable) */}
      <aside 
        className={`
          fixed md:relative inset-y-0 left-0 z-40 h-full flex flex-col transition-all duration-300 ease-in-out
          ${darkMode ? 'bg-[#1E293B] border-slate-800' : 'bg-white border-slate-200'} border-r shadow-xl md:shadow-none
          ${sidebarOpen ? 'w-72 translate-x-0' : '-translate-x-full md:translate-x-0 md:w-16'}
        `}
      >
        {/* Sidebar Header & New Chat Button */}
        <div className="p-3 border-b border-slate-700/50 flex items-center justify-between">
          <button
            onClick={handleNewChat}
            className={`flex items-center space-x-3 w-full p-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium shadow-md transition-all ${!sidebarOpen && 'md:justify-center md:px-0'}`}
            title="Start New Chat"
          >
            <Plus className="w-5 h-5 flex-shrink-0" />
            {sidebarOpen && <span className="text-sm font-semibold truncate">New Chat</span>}
          </button>

          {sidebarOpen && (
            <button
              onClick={() => setSidebarOpen(false)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 md:hidden ml-2"
              title="Close Sidebar"
            >
              <PanelLeftClose className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Chat History Search */}
        {sidebarOpen && (
          <div className="p-3 pb-1">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search history..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full pl-9 pr-3 py-1.5 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/50 ${darkMode ? 'bg-slate-900/80 text-white placeholder-slate-500 border border-slate-700' : 'bg-slate-100 text-slate-900 border border-slate-300'}`}
              />
            </div>
          </div>
        )}

        {/* Chat Sessions History List */}
        <div className="flex-1 overflow-y-auto p-2 space-y-1 scrollbar-thin">
          {sidebarOpen && (
            <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider px-3 py-2">
              Recent Chats
            </p>
          )}

          {filteredSessions.length === 0 ? (
            sidebarOpen ? (
              <p className="text-xs text-slate-500 text-center py-6">No chat history yet</p>
            ) : null
          ) : (
            filteredSessions.map((session) => (
              <div
                key={session.id}
                onClick={() => {
                  handleSelectSession(session.id);
                  if (window.innerWidth < 768) setSidebarOpen(false);
                }}
                className={`group flex items-center justify-between p-2.5 rounded-xl cursor-pointer transition text-xs font-medium ${
                  currentSessionId === session.id
                    ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30'
                    : darkMode
                    ? 'hover:bg-slate-800/80 text-slate-300'
                    : 'hover:bg-slate-100 text-slate-700'
                } ${!sidebarOpen && 'md:justify-center'}`}
                title={session.title}
              >
                <div className="flex items-center space-x-2.5 min-w-0 flex-1">
                  <MessageSquare className="w-4 h-4 text-blue-400 flex-shrink-0" />
                  {sidebarOpen && (
                    <span className="truncate">{session.title}</span>
                  )}
                </div>

                {sidebarOpen && (
                  <button
                    onClick={(e) => handleDeleteSession(session.id, e)}
                    className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-500/20 text-slate-400 hover:text-red-400 rounded-lg transition"
                    title="Delete Chat"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            ))
          )}
        </div>

        {/* Sidebar Bottom Nav Actions */}
        <nav className="p-2 border-t border-slate-700/50 space-y-1">
          {navItems.slice(1).map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => {
                  item.action();
                  if (window.innerWidth < 768) setSidebarOpen(false);
                }}
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded-xl transition text-xs font-medium ${
                  darkMode ? 'hover:bg-slate-800 text-slate-300 hover:text-white' : 'hover:bg-slate-100 text-slate-700'
                } ${!sidebarOpen && 'md:justify-center md:px-0'}`}
                title={item.label}
              >
                <Icon className="w-4 h-4 flex-shrink-0 text-slate-400" />
                {sidebarOpen && <span>{item.label}</span>}
              </button>
            );
          })}
          
          <button
            onClick={handleLogout}
            className={`w-full flex items-center space-x-3 px-3 py-2 rounded-xl text-red-400 hover:bg-red-500/10 transition text-xs font-medium ${!sidebarOpen && 'md:justify-center md:px-0'}`}
            title="Sign Out"
          >
            <LogOut className="w-4 h-4 flex-shrink-0" />
            {sidebarOpen && <span>Sign Out</span>}
          </button>
        </nav>
      </aside>

      {/* Main Chat Work Area */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        
        {/* Chat Sub-Header */}
        <div className={`h-12 px-4 flex items-center justify-between border-b ${darkMode ? 'bg-[#0F172A] border-slate-800' : 'bg-white border-slate-200'} flex-shrink-0`}>
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition focus:outline-none"
              title="Toggle Sidebar History"
            >
              {sidebarOpen ? <PanelLeftClose className="w-5 h-5" /> : <PanelLeft className="w-5 h-5" />}
            </button>

            <span className={`text-sm font-semibold truncate ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              {currentSessionId
                ? sessions.find((s) => s.id === currentSessionId)?.title || 'Active Chat'
                : 'New Chat'}
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleNewChat}
              className="flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-blue-600/20 text-blue-400 hover:bg-blue-600/30 text-xs font-medium border border-blue-500/30 transition"
            >
              <Plus className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">New Chat</span>
            </button>

            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
              title="Toggle Theme"
            >
              {darkMode ? <Sun className="w-4.5 h-4.5 text-yellow-400" /> : <Moon className="w-4.5 h-4.5 text-slate-600" />}
            </button>
          </div>
        </div>

        {/* Chat Messages / Welcome Banner */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 scrollbar-thin">
          {messages.length === 0 ? (
            <div className="max-w-2xl mx-auto flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-500 p-1 shadow-2xl">
                <img
                  src="/logo.png"
                  alt="IndLan AI Logo"
                  className="w-full h-full rounded-xl object-cover"
                />
              </div>
              <div className="space-y-2">
                <h1 className={`text-2xl sm:text-4xl font-bold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`} style={{ fontFamily: 'Poppins, sans-serif' }}>
                  Welcome to IndLan AI
                </h1>
                <p className={`text-sm sm:text-base ${darkMode ? 'text-slate-400' : 'text-slate-600'} max-w-md mx-auto`}>
                  How can I help you today? Select a model below and start asking questions.
                </p>
              </div>
            </div>
          ) : (
            <div className="max-w-3xl mx-auto space-y-6 pb-4">
              {messages.map((msg, idx) => (
                <MessageItem key={idx} message={msg} darkMode={darkMode} />
              ))}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Bottom Chat Input Bar */}
        <div className="w-full flex-shrink-0 px-2 sm:px-4 pb-4 pt-1 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/90 to-transparent">
          <div className="max-w-3xl mx-auto">
            <ChatInput
              onSendMessage={handleSendMessage}
              isStreaming={isStreaming}
              selectedModel={selectedModel}
              onSelectModel={setSelectedModel}
              onStopGeneration={handleStopGeneration}
              darkMode={darkMode}
            />
          </div>
        </div>
      </div>

    </div>
  );
}
