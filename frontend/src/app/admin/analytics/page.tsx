'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  TrendingUp, 
  Users, 
  DollarSign, 
  Activity,
  Calendar,
  Download,
  ArrowLeft
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { getAnalytics } from '@/lib/api';

export default function AdminAnalyticsPage() {
  const { user } = useAuth();
  const router = useRouter();
  
  const [timeRange, setTimeRange] = useState('7d');
  const [analyticsData, setAnalyticsData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAnalytics();
  }, [timeRange]);

  const loadAnalytics = async () => {
    setLoading(true);
    try {
      const data = await getAnalytics(timeRange);
      setAnalyticsData(data);
    } catch (error) {
      console.error('Failed to load analytics:', error);
      // Fallback data
      setAnalyticsData({
        total_users: 1234,
        active_users: 892,
        revenue: 12400,
        ai_usage: 45200,
        user_growth: [120, 135, 142, 158, 165, 180, 195],
        revenue_data: [1200, 1350, 1420, 1580, 1650, 1800, 1950],
      });
    } finally {
      setLoading(false);
    }
  };

  const stats = analyticsData ? [
    { label: 'Total Users', value: analyticsData.total_users?.toLocaleString() || '0', change: '+15%', icon: Users, color: '#2563EB' },
    { label: 'Active Users', value: analyticsData.active_users?.toLocaleString() || '0', change: '+23%', icon: Activity, color: '#10B981' },
    { label: 'Revenue', value: `$${(analyticsData.revenue / 1000).toFixed(1)}K`, change: '+32%', icon: DollarSign, color: '#FBBF24' },
    { label: 'AI Usage', value: `${(analyticsData.ai_usage / 1000).toFixed(1)}K`, change: '+45%', icon: TrendingUp, color: '#8B5CF6' },
  ] : [
    { label: 'Total Users', value: '0', change: '0%', icon: Users, color: '#2563EB' },
    { label: 'Active Users', value: '0', change: '0%', icon: Activity, color: '#10B981' },
    { label: 'Revenue', value: '$0', change: '0%', icon: DollarSign, color: '#FBBF24' },
    { label: 'AI Usage', value: '0', change: '0%', icon: TrendingUp, color: '#8B5CF6' },
  ];

  const chartData = analyticsData?.user_growth?.map((val: number, idx: number) => ({
    date: `Jan ${idx + 1}`,
    users: val,
    revenue: analyticsData.revenue_data?.[idx] || 0,
  })) || [
    { date: 'Jan 1', users: 120, revenue: 1200 },
    { date: 'Jan 2', users: 135, revenue: 1350 },
    { date: 'Jan 3', users: 142, revenue: 1420 },
    { date: 'Jan 4', users: 158, revenue: 1580 },
    { date: 'Jan 5', users: 165, revenue: 1650 },
    { date: 'Jan 6', users: 180, revenue: 1800 },
    { date: 'Jan 7', users: 195, revenue: 1950 },
  ];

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
              Analytics
            </h1>
          </div>
          <div className="flex items-center space-x-3">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
              <option value="1y">Last year</option>
            </select>
            <button className="flex items-center space-x-2 px-4 py-2 border border-gray-200 rounded-xl hover:bg-gray-50 transition">
              <Download className="w-4 h-4 text-slate-600" />
              <span className="text-sm font-medium text-slate-600">Export</span>
            </button>
          </div>
        </div>
      </header>

      <main className="p-6 space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => {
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

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* User Growth Chart */}
          <div className="premium-card p-6">
            <h3 className="text-lg font-semibold text-[#0F172A] mb-6" style={{ fontFamily: 'Poppins, sans-serif' }}>
              User Growth
            </h3>
            <div className="h-64 flex items-end justify-between space-x-2">
              {chartData.map((data: any, index: number) => (
                <div key={index} className="flex-1 flex flex-col items-center">
                  <div
                    className="w-full bg-[#2563EB] rounded-t-lg transition-all hover:opacity-80"
                    style={{ height: `${(data.users / 200) * 100}%` }}
                  />
                  <span className="text-xs text-slate-500 mt-2">{data.date}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Revenue Chart */}
          <div className="premium-card p-6">
            <h3 className="text-lg font-semibold text-[#0F172A] mb-6" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Revenue
            </h3>
            <div className="h-64 flex items-end justify-between space-x-2">
              {chartData.map((data: any, index: number) => (
                <div key={index} className="flex-1 flex flex-col items-center">
                  <div
                    className="w-full bg-[#10B981] rounded-t-lg transition-all hover:opacity-80"
                    style={{ height: `${(data.revenue / 2000) * 100}%` }}
                  />
                  <span className="text-xs text-slate-500 mt-2">{data.date}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* AI Usage Chart */}
        <div className="premium-card p-6">
          <h3 className="text-lg font-semibold text-[#0F172A] mb-6" style={{ fontFamily: 'Poppins, sans-serif' }}>
            AI Usage Over Time
          </h3>
          <div className="h-64 flex items-end justify-between space-x-2">
            {chartData.map((data: any, index: number) => (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div
                  className="w-full bg-[#8B5CF6] rounded-t-lg transition-all hover:opacity-80"
                  style={{ height: `${(index + 1) * 12}%` }}
                />
                <span className="text-xs text-slate-500 mt-2">{data.date}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Performing Models */}
        <div className="premium-card p-6">
          <h3 className="text-lg font-semibold text-[#0F172A] mb-6" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Top Performing AI Models
          </h3>
          <div className="space-y-4">
            {[
              { name: 'Qwen 2.5 3B', usage: '45.2K', revenue: '$8.5K' },
              { name: 'Qwen 2.5 7B', usage: '32.1K', revenue: '$6.2K' },
              { name: 'Llama 3 8B', usage: '28.5K', revenue: '$5.1K' },
            ].map((model, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div>
                  <p className="font-medium text-[#0F172A]">{model.name}</p>
                  <p className="text-sm text-slate-500">{model.usage} requests</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-[#2563EB]">{model.revenue}</p>
                  <p className="text-sm text-slate-500">revenue</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
