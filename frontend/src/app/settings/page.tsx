'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Settings as SettingsIcon, 
  Cpu, 
  Sliders, 
  Globe, 
  Save, 
  ArrowLeft,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { getSettings, updateSettings } from '@/lib/api';

export default function SettingsPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  
  const [defaultModel, setDefaultModel] = useState('llama-3.3-70b-versatile');
  const [temperature, setTemperature] = useState(0.7);
  const [topP, setTopP] = useState(0.9);
  const [language, setLanguage] = useState('en');
  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  useEffect(() => {
    if (user) {
      loadSettings();
    }
  }, [user]);

  const loadSettings = async () => {
    try {
      const settings = await getSettings();
      setDefaultModel(settings.default_model || 'llama-3.3-70b-versatile');
      setTemperature(settings.temperature || 0.7);
      setTopP(settings.top_p || 0.9);
      setLanguage(settings.language || 'en');
    } catch (error) {
      console.error('Failed to load settings:', error);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      await updateSettings({
        default_model: defaultModel,
        temperature,
        top_p: topP,
        language,
      });
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (error: any) {
      setErrorMessage(error.message || 'Failed to save settings');
      setShowError(true);
      setTimeout(() => setShowError(false), 3000);
    } finally {
      setIsLoading(false);
    }
  };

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

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <button
            onClick={() => router.back()}
            className="flex items-center space-x-2 text-slate-600 hover:text-[#2563EB] transition"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back</span>
          </button>
          <h1 className="text-xl font-bold text-[#0F172A]" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Settings
          </h1>
          <div className="w-20"></div>
        </div>
      </header>

      {/* Success Toast */}
      {showSuccess && (
        <div className="fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-xl shadow-lg flex items-center space-x-2 z-50 animate-fade-in">
          <CheckCircle className="w-5 h-5" />
          <span>Settings saved successfully</span>
        </div>
      )}

      {/* Error Toast */}
      {showError && (
        <div className="fixed top-4 right-4 bg-red-500 text-white px-6 py-3 rounded-xl shadow-lg flex items-center space-x-2 z-50 animate-fade-in">
          <AlertCircle className="w-5 h-5" />
          <span>{errorMessage}</span>
        </div>
      )}

      <main className="max-w-4xl mx-auto p-6 space-y-6">
        {/* Model Settings */}
        <div className="premium-card p-6">
          <h2 className="text-lg font-semibold text-[#0F172A] mb-6 flex items-center space-x-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
            <Cpu className="w-5 h-5 text-[#2563EB]" />
            <span>AI Model Settings</span>
          </h2>
          
          <form onSubmit={handleSave} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-[#0F172A] mb-2">
                Default Model
              </label>
              <select
                value={defaultModel}
                onChange={(e) => setDefaultModel(e.target.value)}
                className="w-full premium-input"
              >
                <option value="llama-3.3-70b-versatile">Llama 3.3 70B Versatile (Recommended)</option>
                <option value="llama-3.1-8b-instant">Llama 3.1 8B Instant</option>
                <option value="qwen/qwen3-32b">Qwen 3 32B</option>
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-[#0F172A] mb-2">
                  Temperature: {temperature}
                </label>
                <input
                  type="range"
                  min="0"
                  max="2"
                  step="0.1"
                  value={temperature}
                  onChange={(e) => setTemperature(parseFloat(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#2563EB]"
                />
                <p className="text-xs text-slate-500 mt-1">Higher = more creative, Lower = more focused</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#0F172A] mb-2">
                  Top P: {topP}
                </label>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={topP}
                  onChange={(e) => setTopP(parseFloat(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#2563EB]"
                />
                <p className="text-xs text-slate-500 mt-1">Controls response diversity</p>
              </div>
            </div>
          </form>
        </div>

        {/* Language Settings */}
        <div className="premium-card p-6">
          <h2 className="text-lg font-semibold text-[#0F172A] mb-6 flex items-center space-x-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
            <Globe className="w-5 h-5 text-[#2563EB]" />
            <span>Language Settings</span>
          </h2>
          
          <div>
            <label className="block text-sm font-medium text-[#0F172A] mb-2">
              Response Language
            </label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full premium-input"
            >
              <option value="en">English</option>
              <option value="hi">Hindi (हिन्दी)</option>
              <option value="bn">Bengali (বাংলা)</option>
              <option value="te">Telugu (తెలుగు)</option>
              <option value="mr">Marathi (मराठी)</option>
              <option value="ta">Tamil (தமிழ்)</option>
              <option value="gu">Gujarati (ગુજરાતી)</option>
              <option value="kn">Kannada (ಕನ್ನಡ)</option>
              <option value="ml">Malayalam (മലയാളം)</option>
              <option value="pa">Punjabi (ਪੰਜਾਬੀ)</option>
              <option value="or">Odia (ଓଡ଼ିଆ)</option>
              <option value="as">Assamese (অসমীয়া)</option>
              <option value="ur">Urdu (اردو)</option>
              <option value="sd">Sindhi (سنڌي)</option>
              <option value="ne">Nepali (नेपाली)</option>
              <option value="ks">Kashmiri (کٲشُر)</option>
              <option value="kok">Konkani (कोंकणी)</option>
              <option value="mai">Maithili (मैथिली)</option>
              <option value="sa">Sanskrit (संस्कृतम्)</option>
              <option value="doi">Dogri (डोगरी)</option>
              <option value="mni">Manipuri (মৈতৈলোন্)</option>
              <option value="bho">Bhojpuri (भोजपुरी)</option>
            </select>
            <p className="text-xs text-slate-500 mt-1">AI will respond in the selected language</p>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex items-center justify-end space-x-4">
          <button
            type="button"
            onClick={() => router.back()}
            className="px-6 py-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={isLoading}
            className="flex items-center space-x-2 px-6 py-3 premium-button"
          >
            <Save className="w-4 h-4" />
            <span>{isLoading ? 'Saving...' : 'Save Settings'}</span>
          </button>
        </div>
      </main>
    </div>
  );
}
