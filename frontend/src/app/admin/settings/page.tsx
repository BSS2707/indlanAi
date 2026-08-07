'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Settings, 
  Shield, 
  Palette, 
  Key,
  Database,
  ArrowLeft,
  Save,
  Bell,
  Globe,
  Lock
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function AdminSettingsPage() {
  const { user, logoutUser } = useAuth();
  const router = useRouter();
  
  const [activeTab, setActiveTab] = useState('general');
  const [showSuccess, setShowSuccess] = useState(false);

  const tabs = [
    { id: 'general', label: 'General', icon: Settings },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'api', label: 'API Keys', icon: Key },
    { id: 'backup', label: 'Backup', icon: Database },
  ];

  const handleSave = () => {
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleLogout = () => {
    logoutUser();
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => router.push('/admin')}
              className="flex items-center space-x-2 text-slate-600 hover:text-[#2563EB] transition"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Back</span>
            </button>
            <h1 className="text-2xl font-bold text-[#0F172A]" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Settings
            </h1>
          </div>
          <button
            onClick={handleSave}
            className="flex items-center space-x-2 px-4 py-2 premium-button"
          >
            <Save className="w-4 h-4" />
            <span>Save Changes</span>
          </button>
        </div>
      </header>

      {/* Success Toast */}
      {showSuccess && (
        <div className="fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-xl shadow-lg animate-fade-in">
          Settings saved successfully
        </div>
      )}

      <main className="p-6">
        <div className="flex gap-6">
          {/* Sidebar */}
          <aside className="w-64 shrink-0">
            <nav className="premium-card p-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition mb-1 ${
                      activeTab === tab.id ? 'bg-[#EFF6FF] text-[#2563EB]' : 'hover:bg-gray-100 text-slate-700'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-sm font-medium">{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Content */}
          <div className="flex-1">
            {activeTab === 'general' && (
              <div className="premium-card p-6 space-y-6">
                <h3 className="text-lg font-semibold text-[#0F172A]" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  General Settings
                </h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-[#0F172A] mb-2">Site Name</label>
                    <input type="text" defaultValue="IndLan AI" className="w-full premium-input" />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-[#0F172A] mb-2">Site Description</label>
                    <textarea rows={3} defaultValue="A premium AI platform for intelligent conversations" className="w-full premium-input resize-none" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#0F172A] mb-2">Contact Email</label>
                    <input type="email" defaultValue="support@indlanai.com" className="w-full premium-input" />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div>
                      <p className="font-medium text-[#0F172A]">Maintenance Mode</p>
                      <p className="text-sm text-slate-500">Temporarily disable the site for maintenance</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-[#2563EB] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#2563EB]" />
                    </label>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'appearance' && (
              <div className="premium-card p-6 space-y-6">
                <h3 className="text-lg font-semibold text-[#0F172A]" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  Appearance Settings
                </h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-[#0F172A] mb-2">Theme</label>
                    <select className="w-full premium-input">
                      <option value="light">Light</option>
                      <option value="dark">Dark</option>
                      <option value="system">System Default</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#0F172A] mb-2">Primary Color</label>
                    <div className="flex space-x-3">
                      {['#2563EB', '#10B981', '#FBBF24', '#8B5CF6'].map((color) => (
                        <button
                          key={color}
                          className="w-10 h-10 rounded-xl border-2 border-gray-200 hover:border-gray-400 transition"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div>
                      <p className="font-medium text-[#0F172A]">Compact Mode</p>
                      <p className="text-sm text-slate-500">Use smaller UI elements</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-[#2563EB] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#2563EB]" />
                    </label>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="premium-card p-6 space-y-6">
                <h3 className="text-lg font-semibold text-[#0F172A]" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  Security Settings
                </h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-[#0F172A] mb-2">Current Password</label>
                    <input type="password" className="w-full premium-input" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#0F172A] mb-2">New Password</label>
                    <input type="password" className="w-full premium-input" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#0F172A] mb-2">Confirm New Password</label>
                    <input type="password" className="w-full premium-input" />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div>
                      <p className="font-medium text-[#0F172A]">Two-Factor Authentication</p>
                      <p className="text-sm text-slate-500">Add an extra layer of security</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-[#2563EB] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#2563EB]" />
                    </label>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div>
                      <p className="font-medium text-[#0F172A]">Session Timeout</p>
                      <p className="text-sm text-slate-500">Auto-logout after inactivity</p>
                    </div>
                    <select className="premium-input w-32">
                      <option value="15">15 min</option>
                      <option value="30">30 min</option>
                      <option value="60">1 hour</option>
                      <option value="never">Never</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'api' && (
              <div className="premium-card p-6 space-y-6">
                <h3 className="text-lg font-semibold text-[#0F172A]" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  API Keys
                </h3>
                
                <div className="space-y-4">
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-medium text-[#0F172A]">Production Key</p>
                      <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">Active</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <code className="flex-1 text-sm bg-white px-3 py-2 rounded-lg">sk_live_************************</code>
                      <button className="p-2 hover:bg-gray-200 rounded-lg transition">
                        <Globe className="w-4 h-4 text-slate-600" />
                      </button>
                    </div>
                  </div>

                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-medium text-[#0F172A]">Test Key</p>
                      <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">Active</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <code className="flex-1 text-sm bg-white px-3 py-2 rounded-lg">sk_test_************************</code>
                      <button className="p-2 hover:bg-gray-200 rounded-lg transition">
                        <Globe className="w-4 h-4 text-slate-600" />
                      </button>
                    </div>
                  </div>

                  <button className="flex items-center space-x-2 px-4 py-2 border border-gray-200 rounded-xl hover:bg-gray-50 transition">
                    <Key className="w-4 h-4 text-slate-600" />
                    <span className="text-sm font-medium text-slate-600">Generate New Key</span>
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'backup' && (
              <div className="premium-card p-6 space-y-6">
                <h3 className="text-lg font-semibold text-[#0F172A]" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  Backup & Restore
                </h3>
                
                <div className="space-y-4">
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-medium text-[#0F172A]">Last Backup</p>
                      <span className="text-sm text-slate-500">2024-01-15 10:30 AM</span>
                    </div>
                    <p className="text-sm text-slate-500 mb-4">Automatic daily backups are enabled</p>
                    <button className="flex items-center space-x-2 px-4 py-2 premium-button">
                      <Database className="w-4 h-4" />
                      <span className="text-sm">Create Manual Backup</span>
                    </button>
                  </div>

                  <div className="border-t border-gray-200 pt-4">
                    <p className="font-medium text-[#0F172A] mb-4">Restore from Backup</p>
                    <input type="file" accept=".json,.sql" className="w-full premium-input mb-4" />
                    <button className="flex items-center space-x-2 px-4 py-2 border border-gray-200 rounded-xl hover:bg-gray-50 transition">
                      <Database className="w-4 h-4 text-slate-600" />
                      <span className="text-sm font-medium text-slate-600">Restore Backup</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Danger Zone */}
        <div className="mt-6 premium-card p-6 border-red-200">
          <h3 className="text-lg font-semibold text-red-600 mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Danger Zone
          </h3>
          
          <div className="flex items-center justify-between p-4 bg-red-50 rounded-xl">
            <div>
              <p className="font-medium text-[#0F172A]">Sign Out</p>
              <p className="text-sm text-slate-500">Sign out of admin account</p>
            </div>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-500 text-white roundedxl hover:bg-red-600 transition"
            >
              Sign Out
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
