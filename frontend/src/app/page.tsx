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
  Send,
  Square,
  Copy,
  ThumbsUp,
  ThumbsDown,
  Paperclip,
  Moon,
  Sun,
  ChevronDown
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
  const [selectedModel, setSelectedModel] = useState<string>('qwen2.5:3b');
  const [isStreaming, setIsStreaming] = useState<boolean>(false);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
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

  const handleLogout = () => {
    logoutUser();
    router.push('/login');
  };

  // Show loading state while checking auth
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#2563EB]/30 border-t-[#2563EB] rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-500 text-sm">Loading...</p>
        </div>
      </div>
    );
  }

  // Don't render if not authenticated
  if (!user) {
    return null;
  }

  const navItems = [
    { id: 'chat', label: 'Chat', icon: MessageSquare, path: '/' },
    { id: 'history', label: 'Chat History', icon: History, path: '/history' },
    { id: 'models', label: 'AI Models', icon: Cpu, path: '/models' },
    { id: 'donate', label: 'Donate', icon: Heart, path: '/donate' },
    { id: 'profile', label: 'Profile', icon: User, path: '/profile' },
    { id: 'settings', label: 'Settings', icon: Settings, path: '/settings' },
    { id: 'help', label: 'Help', icon: HelpCircle, path: '/help' },
  ];

  const filteredSessions = sessions.filter(session =>
    session.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className={`flex h-screen ${darkMode ? 'bg-[#0F172A]' : 'bg-white'} relative`}>
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? 'w-72' : 'w-16'} ${darkMode ? 'bg-[#1E293B] border-gray-700' : 'bg-white border-gray-200'} border-r flex flex-col transition-all duration-300 fixed md:relative z-50 h-full`}>
        {/* Logo */}
        <div className="p-4 border-b border-gray-200">
          <button
            onClick={handleNewChat}
            className="flex items-center space-x-3 w-full p-3 rounded-xl hover:bg-gray-100 transition"
          >
            <img src="/logo.png" alt="IndLan AI" className="w-8 h-8 rounded-lg object-cover" />
            {sidebarOpen && (
              <span className="font-semibold text-[#0F172A]" style={{ fontFamily: 'Poppins, sans-serif' }}>
                New Chat
              </span>
            )}
          </button>
        </div>

        {/* Search */}
        {sidebarOpen && (
          <div className="p-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search chats..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-gray-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              />
            </div>
          </div>
        )}

        {/* Chat History */}
        <nav className="flex-1 overflow-y-auto p-3 scrollbar-thin">
          {filteredSessions.length === 0 ? (
            <p className="text-xs text-slate-500 text-center py-4">No chat history</p>
          ) : (
            filteredSessions.map((session) => (
              <div
                key={session.id}
                onClick={() => handleSelectSession(session.id)}
                className={`group flex items-center justify-between p-3 rounded-lg mb-1 cursor-pointer transition ${
                  currentSessionId === session.id
                    ? 'bg-[#EFF6FF] text-[#2563EB]'
                    : 'hover:bg-gray-100 text-slate-700'
                }`}
              >
                <div className="flex items-center space-x-2 flex-1 min-w-0">
                  <MessageSquare className="w-4 h-4 flex-shrink-0" />
                  {sidebarOpen && (
                    <span className="text-sm truncate">{session.title}</span>
                  )}
                </div>
                <button
                  onClick={(e) => handleDeleteSession(session.id, e)}
                  className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-100 rounded transition"
                >
                  <MoreVertical className="w-4 h-4 text-slate-400 hover:text-red-500" />
                </button>
              </div>
            ))
          )}
        </nav>

        {/* Navigation */}
        <nav className="p-3 border-t border-gray-200 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => router.push(item.path)}
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition ${
                  item.id === 'chat' ? 'bg-[#EFF6FF] text-[#2563EB]' : 'hover:bg-gray-100 text-slate-700'
                }`}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                {sidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
              </button>
            );
          })}
          
          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-red-50 text-red-600 transition"
          >
            <LogOut className="w-4 h-4 flex-shrink-0" />
            {sidebarOpen && <span className="text-sm font-medium">Sign Out</span>}
          </button>
        </nav>

        {/* User Profile */}
        <div className="p-3 border-t border-gray-200">
          <button
            onClick={() => router.push('/profile')}
            className="w-full flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-100 transition"
          >
            <div className="w-9 h-9 rounded-full bg-[#2563EB] flex items-center justify-center text-white text-sm font-semibold flex-shrink-0">
              {user?.username?.[0]?.toUpperCase() || 'U'}
            </div>
            {sidebarOpen && (
              <div className="flex-1 min-w-0 text-left">
                <p className="text-sm font-medium text-[#0F172A] truncate">{user?.username || 'User'}</p>
                <p className="text-xs text-slate-500 truncate">View Profile</p>
              </div>
            )}
          </button>
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className={`h-14 ${darkMode ? 'bg-[#1E293B] border-gray-700' : 'bg-white border-gray-200'} border-b px-4 flex items-center justify-between`}>
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-lg hover:bg-gray-100 transition md:hidden"
            >
              <MessageSquare className="w-5 h-5 text-slate-600" />
            </button>
            <div className="flex items-center space-x-2">
              <span className="font-semibold text-[#0F172A]">
                {currentSessionId
                  ? sessions.find((s) => s.id === currentSessionId)?.title || 'Chat'
                  : 'New Chat'}
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg hover:bg-gray-100 transition"
            >
              {darkMode ? <Sun className="w-5 h-5 text-slate-600" /> : <Moon className="w-5 h-5 text-slate-600" />}
            </button>
            <div className="relative">
              <button
                onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                className="p-2 rounded-lg hover:bg-gray-100 transition"
              >
                <User className="w-5 h-5 text-slate-600" />
              </button>
              {showProfileDropdown && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-200 py-2 z-50">
                  <button
                    onClick={() => { router.push('/profile'); setShowProfileDropdown(false); }}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 flex items-center space-x-2"
                  >
                    <User className="w-4 h-4" />
                    <span>My Profile</span>
                  </button>
                  <button
                    onClick={() => { router.push('/settings'); setShowProfileDropdown(false); }}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 flex items-center space-x-2"
                  >
                    <Settings className="w-4 h-4" />
                    <span>Settings</span>
                  </button>
                  <button
                    onClick={() => { setDarkMode(!darkMode); setShowProfileDropdown(false); }}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 flex items-center space-x-2"
                  >
                    {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                    <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
                  </button>
                  <hr className="my-2" />
                  <button
                    onClick={() => { handleLogout(); setShowProfileDropdown(false); }}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-red-50 text-red-600 flex items-center space-x-2"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4">
          {messages.length === 0 ? (
            <div className="max-w-3xl mx-auto flex flex-col items-center justify-center h-full text-center space-y-8">
              <img
                src="/logo.png"
                alt="IndLan AI"
                className="w-24 h-24 rounded-2xl object-cover"
              />
              <div>
                <h1 className="text-3xl font-bold text-[#0F172A] mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  Welcome to IndLan AI
                </h1>
                <p className="text-slate-500">How can I help you today?</p>
              </div>
            </div>
          ) : (
            <div className="max-w-3xl mx-auto space-y-6">
              {messages.map((msg, idx) => (
                <MessageItem key={idx} message={msg} darkMode={darkMode} />
              ))}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Input */}
        <div className="p-4 border-t border-gray-200">
          <ChatInput
            onSendMessage={handleSendMessage}
            isStreaming={isStreaming}
            selectedModel={selectedModel}
            onSelectModel={setSelectedModel}
            onStopGeneration={handleStopGeneration}
            darkMode={darkMode}
          />
        </div>
      </main>
    </div>
  );
}
