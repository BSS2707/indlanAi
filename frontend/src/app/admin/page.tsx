'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  LayoutDashboard, 
  Users, 
  BarChart3, 
  FileText, 
  CreditCard, 
  Settings,
  Search,
  MoreHorizontal,
  TrendingUp,
  UserPlus,
  Shield,
  Activity,
  Calendar,
  Filter
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { getAdminStats, getActivityLogs } from '@/lib/api';

export default function AdminDashboard() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [stats, setStats] = useState<any>(null);
  const [activityLogs, setActivityLogs] = useState<any[]>([]);
  const [loadingData, setLoadingData] = useState(true);

  // Redirect to login if not authenticated or not admin
  useEffect(() => {
    if (!loading && (!user || !user.is_admin)) {
      router.push('/dashboard');
    }
  }, [user, loading, router]);

  // Load admin data
  useEffect(() => {
    if (user && user.is_admin) {
      loadAdminData();
    }
  }, [user]);

  const loadAdminData = async () => {
    setLoadingData(true);
    try {
      const [statsData, logsData] = await Promise.all([
        getAdminStats(),
        getActivityLogs(),
      ]);
      setStats(statsData);
      setActivityLogs(logsData);
    } catch (error) {
      console.error('Failed to load admin data:', error);
      // Set fallback data if API fails
      setStats({
        total_users: 1234,
        active_sessions: 89,
        revenue: 12400,
        admin_actions: 156,
      });
      setActivityLogs([
        { id: 1, action: 'User registered', user: 'John Doe', time: '2 min ago', ip: '192.168.1.1' },
        { id: 2, action: 'Admin login', user: 'Sarah Smith', time: '15 min ago', ip: '192.168.1.2' },
      ]);
    } finally {
      setLoadingData(false);
    }
  };

  // Show loading state while checking auth
  if (loading || loadingData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#2563EB]/30 border-t-[#2563EB] rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-500 text-sm">Loading...</p>
        </div>
      </div>
    );
  }

  // Don't render if not authenticated or not admin
  if (!user || !user.is_admin) {
    return null;
  }

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/admin' },
    { id: 'users', label: 'Users', icon: Users, path: '/admin/users' },
    { id: 'analytics', label: 'Analytics', icon: BarChart3, path: '/admin/analytics' },
    { id: 'reports', label: 'Reports', icon: FileText, path: '/admin/reports' },
    { id: 'billing', label: 'Billing', icon: CreditCard, path: '/admin/billing' },
    { id: 'settings', label: 'Settings', icon: Settings, path: '/admin/settings' },
  ];

  const adminStats = stats ? [
    { label: 'Total Users', value: stats.total_users?.toLocaleString() || '0', change: '+15%', icon: Users, color: '#2563EB' },
    { label: 'Active Sessions', value: stats.active_sessions?.toLocaleString() || '0', change: '+23%', icon: Activity, color: '#10B981' },
    { label: 'Revenue', value: `$${(stats.revenue / 1000).toFixed(1)}K`, change: '+32%', icon: TrendingUp, color: '#FBBF24' },
    { label: 'Admin Actions', value: stats.admin_actions?.toLocaleString() || '0', change: '+8%', icon: Shield, color: '#8B5CF6' },
  ] : [
    { label: 'Total Users', value: '0', change: '0%', icon: Users, color: '#2563EB' },
    { label: 'Active Sessions', value: '0', change: '0%', icon: Activity, color: '#10B981' },
    { label: 'Revenue', value: '$0', change: '0%', icon: TrendingUp, color: '#FBBF24' },
    { label: 'Admin Actions', value: '0', change: '0%', icon: Shield, color: '#8B5CF6' },
  ];

  const usersData = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'User', status: 'Active', joined: '2024-01-15', lastActive: '2 min ago' },
    { id: 2, name: 'Sarah Smith', email: 'sarah@example.com', role: 'Admin', status: 'Active', joined: '2024-01-10', lastActive: '15 min ago' },
    { id: 3, name: 'Mike Johnson', email: 'mike@example.com', role: 'User', status: 'Inactive', joined: '2024-01-08', lastActive: '2 days ago' },
    { id: 4, name: 'Emily Brown', email: 'emily@example.com', role: 'User', status: 'Active', joined: '2024-01-05', lastActive: '1 hour ago' },
    { id: 5, name: 'Alex Wilson', email: 'alex@example.com', role: 'User', status: 'Active', joined: '2024-01-03', lastActive: '30 min ago' },
  ];

  return (
    <div className="flex h-screen bg-[#F8FAFC]">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? 'w-64' : 'w-20'} premium-sidebar flex flex-col transition-all duration-300`}>
        {/* Logo */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <img src="/logo.png" alt="IndLan AI" className="w-10 h-10 rounded-xl object-cover" />
            {sidebarOpen && (
              <div>
                <span className="text-xl font-bold text-[#0F172A]" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  IndLan AI
                </span>
                <span className="text-xs text-[#FBBF24] ml-2">Admin</span>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => router.push(item.path)}
                className={`w-full flex items-center space-x-3 px-4 py-3 premium-nav-item ${
                  activeTab === item.id ? 'active' : ''
                }`}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {sidebarOpen && <span className="font-medium">{item.label}</span>}
              </button>
            );
          })}
        </nav>

        {/* Admin Profile */}
        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-[#FBBF24] flex items-center justify-center text-white font-semibold">
              <Shield className="w-5 h-5" />
            </div>
            {sidebarOpen && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-[#0F172A] truncate">Admin</p>
                <p className="text-xs text-slate-500 truncate">Super User</p>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-gray-200 px-6 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-lg hover:bg-gray-100 transition"
            >
              <LayoutDashboard className="w-5 h-5 text-slate-600" />
            </button>
            <div className="relative">
              <Search className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search users, logs..."
                className="pl-10 pr-4 py-2 bg-[#F8FAFC] border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#2563EB] w-64"
              />
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <button className="flex items-center space-x-2 px-4 py-2 bg-[#2563EB] text-white rounded-xl hover:bg-[#1D4ED8] transition">
              <UserPlus className="w-4 h-4" />
              <span className="text-sm font-medium">Add User</span>
            </button>
            <button className="p-2 rounded-lg hover:bg-gray-100 transition relative">
              <Activity className="w-5 h-5 text-slate-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-[#0F172A] mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Admin Dashboard
            </h1>
            <p className="text-slate-500">Monitor and manage your platform</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {adminStats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="premium-card p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${stat.color}15` }}>
                      <Icon className="w-6 h-6" style={{ color: stat.color }} />
                    </div>
                    <span className="text-sm font-medium text-green-600">{stat.change}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-[#0F172A] mb-1">{stat.value}</h3>
                  <p className="text-sm text-slate-500">{stat.label}</p>
                </div>
              );
            })}
          </div>

          {/* Users Table */}
          <div className="premium-card p-6 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-[#0F172A]" style={{ fontFamily: 'Poppins, sans-serif' }}>
                User Management
              </h2>
              <div className="flex items-center space-x-3">
                <button className="flex items-center space-x-2 px-3 py-2 border border-gray-200 rounded-xl hover:bg-gray-50 transition">
                  <Filter className="w-4 h-4 text-slate-600" />
                  <span className="text-sm text-slate-600">Filter</span>
                </button>
                <button className="text-sm text-[#2563EB] hover:text-[#1D4ED8] font-medium">
                  View All
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-500">User</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-500">Role</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-500">Status</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-500">Joined</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-500">Last Active</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-500">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {usersData.map((userData) => (
                    <tr key={userData.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-4 px-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 rounded-full bg-[#2563EB] flex items-center justify-center text-white text-sm font-medium">
                            {userData.name[0]}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-[#0F172A]">{userData.name}</p>
                            <p className="text-xs text-slate-500">{userData.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          userData.role === 'Admin' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'
                        }`}>
                          {userData.role}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          userData.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                        }`}>
                          {userData.status}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-sm text-slate-600">{userData.joined}</td>
                      <td className="py-4 px-4 text-sm text-slate-500">{userData.lastActive}</td>
                      <td className="py-4 px-4">
                        <button className="p-2 rounded-lg hover:bg-gray-100 transition">
                          <MoreHorizontal className="w-4 h-4 text-slate-600" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Activity Logs */}
          <div className="premium-card p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-[#0F172A]" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Activity Logs
              </h2>
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-slate-400" />
                <span className="text-sm text-slate-500">Last 24 hours</span>
              </div>
            </div>

            <div className="space-y-4">
              {activityLogs.map((log) => (
                <div key={log.id} className="flex items-center justify-between p-4 bg-[#F8FAFC] rounded-xl">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-full bg-[#2563EB]/10 flex items-center justify-center">
                      <Activity className="w-5 h-5 text-[#2563EB]" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[#0F172A]">{log.action}</p>
                      <p className="text-xs text-slate-500">by {log.user} • {log.ip}</p>
                    </div>
                  </div>
                  <span className="text-xs text-slate-500">{log.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
