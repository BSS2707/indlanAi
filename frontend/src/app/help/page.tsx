'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  HelpCircle, 
  MessageSquare, 
  Mail, 
  Book, 
  Search,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  ArrowLeft,
  ExternalLink,
  Heart,
  Menu,
  History,
  Cpu,
  User
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function HelpPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const faqs = [
    {
      id: 1,
      question: 'How do I start a new chat?',
      answer: 'Click on "New Chat" in the sidebar or use the chat input at the bottom of the screen to start a new conversation with the AI.'
    },
    {
      id: 2,
      question: 'Can I switch between AI models?',
      answer: 'Yes! You can select different AI models from the dropdown in the chat header or visit the Models page to compare and choose the best model for your needs.'
    },
    {
      id: 3,
      question: 'How do I access my chat history?',
      answer: 'Your chat history is automatically saved. You can access it from the "Chat History" section in the sidebar or visit the History page to view and manage your past conversations.'
    },
    {
      id: 4,
      question: 'Is my data secure?',
      answer: 'Yes, we take data security seriously. Your conversations are encrypted and stored securely. We do not share your data with third parties without your consent.'
    },
    {
      id: 5,
      question: 'How can I support IndLanAI?',
      answer: 'You can support us by making a donation through the Donate page. Your contributions help us improve the platform and add new features.'
    },
    {
      id: 6,
      question: 'What should I do if I encounter a bug?',
      answer: 'If you encounter any issues, please contact our support team through the contact form below or email us at support@indlanai.com. We\'ll help you resolve the issue as soon as possible.'
    },
  ];

  const filteredFaqs = faqs.filter(faq =>
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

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

  if (!user) {
    return null;
  }

  const toggleFaq = (id: number) => {
    setExpandedFaq(expandedFaq === id ? null : id);
  };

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
              Help & Support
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
                className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition"
              >
                <History className="w-5 h-5 text-slate-600" />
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
                className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg bg-[#EFF6FF] text-[#2563EB]"
              >
                <HelpCircle className="w-5 h-5" />
                <span className="font-medium">Help</span>
              </button>
            </nav>
          </div>
        </>
      )}

      <main className="max-w-4xl mx-auto p-6 space-y-6">
        {/* Search */}
        <div className="premium-card p-4">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search for help..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-gray-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            />
          </div>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            onClick={() => router.push('/')}
            className="premium-card p-6 text-left hover:shadow-md transition"
          >
            <div className="w-12 h-12 bg-[#2563EB]/10 rounded-xl flex items-center justify-center mb-4">
              <MessageSquare className="w-6 h-6 text-[#2563EB]" />
            </div>
            <h3 className="font-semibold text-[#0F172A] mb-1">Start Chatting</h3>
            <p className="text-sm text-slate-500">Begin a new conversation</p>
          </button>

          <button
            onClick={() => router.push('/models')}
            className="premium-card p-6 text-left hover:shadow-md transition"
          >
            <div className="w-12 h-12 bg-[#10B981]/10 rounded-xl flex items-center justify-center mb-4">
              <Book className="w-6 h-6 text-[#10B981]" />
            </div>
            <h3 className="font-semibold text-[#0F172A] mb-1">Learn About Models</h3>
            <p className="text-sm text-slate-500">Compare AI models</p>
          </button>

          <button
            onClick={() => router.push('/donate')}
            className="premium-card p-6 text-left hover:shadow-md transition"
          >
            <div className="w-12 h-12 bg-[#FBBF24]/10 rounded-xl flex items-center justify-center mb-4">
              <Heart className="w-6 h-6 text-[#FBBF24]" />
            </div>
            <h3 className="font-semibold text-[#0F172A] mb-1">Support Us</h3>
            <p className="text-sm text-slate-500">Make a donation</p>
          </button>
        </div>

        {/* FAQ Section */}
        <div className="premium-card p-6">
          <h3 className="text-lg font-semibold text-[#0F172A] mb-6" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Frequently Asked Questions
          </h3>
          
          <div className="space-y-3">
            {filteredFaqs.map((faq) => (
              <div key={faq.id} className="border border-gray-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 transition"
                >
                  <span className="font-medium text-[#0F172A]">{faq.question}</span>
                  {expandedFaq === faq.id ? (
                    <ChevronUp className="w-5 h-5 text-slate-400" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400" />
                  )}
                </button>
                {expandedFaq === faq.id && (
                  <div className="p-4 bg-gray-50 border-t border-gray-200">
                    <p className="text-sm text-slate-600">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Contact Support */}
        <div className="premium-card p-6">
          <h3 className="text-lg font-semibold text-[#0F172A] mb-6" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Contact Support
          </h3>
          
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#0F172A] mb-2">Subject</label>
              <input type="text" className="w-full premium-input" placeholder="How can we help?" />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-[#0F172A] mb-2">Message</label>
              <textarea rows={4} className="w-full premium-input resize-none" placeholder="Describe your issue or question..." />
            </div>
            
            <button type="submit" className="premium-button px-6 py-3">
              Send Message
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="flex items-center space-x-3 text-sm text-slate-600">
              <Mail className="w-4 h-4" />
              <span>Or email us directly at </span>
              <a href="mailto:support@indlanai.com" className="text-[#2563EB] hover:underline">
                support@indlanai.com
              </a>
            </div>
          </div>
        </div>

        {/* Resources */}
        <div className="premium-card p-6">
          <h3 className="text-lg font-semibold text-[#0F172A] mb-6" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Additional Resources
          </h3>
          
          <div className="space-y-3">
            <a
              href="https://www.bhavyasolanki.online"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition"
            >
              <div className="flex items-center space-x-3">
                <ExternalLink className="w-4 h-4 text-slate-400" />
                <span className="font-medium text-[#0F172A]">Developer Portfolio</span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </a>

            <a
              href="#"
              className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition"
            >
              <div className="flex items-center space-x-3">
                <Book className="w-4 h-4 text-slate-400" />
                <span className="font-medium text-[#0F172A]">Documentation</span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </a>

            <a
              href="#"
              className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition"
            >
              <div className="flex items-center space-x-3">
                <MessageSquare className="w-4 h-4 text-slate-400" />
                <span className="font-medium text-[#0F172A]">Community Forum</span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
