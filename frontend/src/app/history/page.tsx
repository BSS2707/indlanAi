'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  MessageSquare, 
  Search, 
  Trash2, 
  Edit, 
  Pin,
  Calendar,
  ArrowLeft,
  Menu,
  History,
  Cpu,
  Heart,
  User,
  HelpCircle
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { ChatSession } from '@/types';
import { getSessions, deleteSession } from '@/lib/api';

export default function HistoryPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loadingSessions, setLoadingSessions] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  useEffect(() => {
    loadSessions();
  }, [user]);

  const loadSessions = async () => {
    setLoadingSessions(true);
    try {
      const data = await getSessions();
      setSessions(data);
    } catch {
      setSessions([]);
    } finally {
      setLoadingSessions(false);
    }
  };

  const handleDeleteSession = async (id: string) => {
    if (confirm('Delete this chat?')) {
      try {
        await deleteSession(id);
        setSessions((prev) => prev.filter((s) => s.id !== id));
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleOpenSession = (id: string) => {
    router.push(`/?session=${id}`);
  };

  const filteredSessions = sessions.filter(session =>
    session.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading || loadingSessions) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#2563EB]/30 border-t-[#2563EB] rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-500 text-sm">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg hover:bg-gray-100 transition md:hidden"
            >
              <Menu className="w-5 h-5 text-slate-600" />
            </button>
            <button
              onClick={() => router.back()}
              className="flex items-center space-x-2 text-slate-600 hover:text-[#2563EB] transition hidden md:flex"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Back</span>
            </button>
            <h1 className="text-xl font-bold text-[#0F172A]" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Chat History
            </h1>
          </div>
          <div className="w-20"></div>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200 z-50 md:hidden flex flex-col">
            <div className="p-4 border-b border-gray-200">
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center space-x-2 text-slate-600"
              >
                <ArrowLeft className="w-5 h-5" />
                <span className="font-medium">Close</span>
              </button>
            </div>
            <nav className="flex-1 p-4 space-y-2">
              <button
                onClick={() => { router.push('/'); setMobileMenuOpen(false); }}
                className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition"
              >
                <MessageSquare className="w-5 h-5 text-slate-600" />
                <span className="font-medium">Chat</span>
              </button>
              <button
                onClick={() => { router.push('/history'); setMobileMenuOpen(false); }}
                className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg bg-[#EFF6FF] text-[#2563EB]"
              >
                <History className="w-5 h-5" />
                <span className="font-medium">History</span>
              </button>
              <button
                onClick={() => { router.push('/models'); setMobileMenuOpen(false); }}
                className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition"
              >
                <Cpu className="w-5 h-5 text-slate-600" />
                <span className="font-medium">Models</span>
              </button>
              <button
                onClick={() => { router.push('/donate'); setMobileMenuOpen(false); }}
                className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition"
              >
                <Heart className="w-5 h-5 text-slate-600" />
                <span className="font-medium">Donate</span>
              </button>
              <button
                onClick={() => { router.push('/profile'); setMobileMenuOpen(false); }}
                className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition"
              >
                <User className="w-5 h-5 text-slate-600" />
                <span className="font-medium">Profile</span>
              </button>
              <button
                onClick={() => { router.push('/help'); setMobileMenuOpen(false); }}
                className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition"
              >
                <HelpCircle className="w-5 h-5 text-slate-600" />
                <span className="font-medium">Help</span>
              </button>
            </nav>
          </div>
        </>
      )}

      <main className="max-w-4xl mx-auto p-6">
        {/* Search */}
        <div className="premium-card p-4 mb-6">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search chats..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-gray-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            />
          </div>
        </div>

        {/* Sessions List */}
        {filteredSessions.length === 0 ? (
          <div className="premium-card p-12 text-center">
            <MessageSquare className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-[#0F172A] mb-2">No chat history</h3>
            <p className="text-slate-500 mb-6">Start a new conversation to see it here</p>
            <button
              onClick={() => router.push('/')}
              className="premium-button px-6 py-3"
            >
              Start New Chat
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredSessions.map((session) => (
              <div
                key={session.id}
                onClick={() => handleOpenSession(session.id)}
                className="premium-card p-4 cursor-pointer hover:shadow-md transition group"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    <div className="w-10 h-10 rounded-lg bg-[#2563EB]/10 flex items-center justify-center shrink-0">
                      <MessageSquare className="w-5 h-5 text-[#2563EB]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-[#0F172A] truncate mb-1">{session.title}</h3>
                      <div className="flex items-center space-x-3 text-xs text-slate-500">
                        <span className="flex items-center space-x-1">
                          <Calendar className="w-3 h-3" />
                          <span>{new Date(session.created_at).toLocaleDateString()}</span>
                        </span>
                        <span>•</span>
                        <span>{session.messages?.length || 0} messages</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition">
                    <button
                      onClick={(e) => { e.stopPropagation(); }}
                      className="p-2 rounded-lg hover:bg-gray-100 transition"
                      title="Pin"
                    >
                      <Pin className="w-4 h-4 text-slate-600" />
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); }}
                      className="p-2 rounded-lg hover:bg-gray-100 transition"
                      title="Rename"
                    >
                      <Edit className="w-4 h-4 text-slate-600" />
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); handleDeleteSession(session.id); }}
                      className="p-2 rounded-lg hover:bg-red-50 transition"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4 text-red-500" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
