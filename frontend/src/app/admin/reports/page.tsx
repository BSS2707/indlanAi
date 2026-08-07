'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  FileText, 
  Download, 
  Calendar,
  ArrowLeft,
  Filter
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function AdminReportsPage() {
  const { user } = useAuth();
  const router = useRouter();
  
  const [reportType, setReportType] = useState('users');
  const [dateRange, setDateRange] = useState('30d');

  const reports = [
    { id: 1, name: 'User Growth Report', type: 'users', date: '2024-01-15', size: '2.4 MB' },
    { id: 2, name: 'Revenue Report', type: 'revenue', date: '2024-01-10', size: '1.8 MB' },
    { id: 3, name: 'AI Usage Report', type: 'usage', date: '2024-01-05', size: '3.2 MB' },
    { id: 4, name: 'Monthly Summary', type: 'summary', date: '2024-01-01', size: '1.5 MB' },
  ];

  const handleExport = (format: string) => {
    console.log(`Exporting report as ${format}`);
  };

  const handleDownloadReport = (reportId: number) => {
    console.log(`Downloading report ${reportId}`);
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
              Reports
            </h1>
          </div>
          <div className="flex items-center space-x-3">
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
              <option value="1y">Last year</option>
            </select>
            <button className="flex items-center space-x-2 px-4 py-2 border border-gray-200 rounded-xl hover:bg-gray-50 transition">
              <Filter className="w-4 h-4 text-slate-600" />
              <span className="text-sm font-medium text-slate-600">Filters</span>
            </button>
          </div>
        </div>
      </header>

      <main className="p-6 space-y-6">
        {/* Generate Report */}
        <div className="premium-card p-6">
          <h3 className="text-lg font-semibold text-[#0F172A] mb-6" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Generate New Report
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-[#0F172A] mb-2">Report Type</label>
              <select
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
                className="w-full premium-input"
              >
                <option value="users">User Growth</option>
                <option value="revenue">Revenue</option>
                <option value="usage">AI Usage</option>
                <option value="summary">Monthly Summary</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#0F172A] mb-2">Date Range</label>
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="w-full premium-input"
              >
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
                <option value="1y">Last year</option>
              </select>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => handleExport('csv')}
              className="flex items-center space-x-2 px-4 py-2 border border-gray-200 rounded-xl hover:bg-gray-50 transition"
            >
              <Download className="w-4 h-4 text-slate-600" />
              <span className="text-sm font-medium text-slate-600">Export CSV</span>
            </button>
            <button
              onClick={() => handleExport('pdf')}
              className="flex items-center space-x-2 px-4 py-2 border border-gray-200 rounded-xl hover:bg-gray-50 transition"
            >
              <Download className="w-4 h-4 text-slate-600" />
              <span className="text-sm font-medium text-slate-600">Export PDF</span>
            </button>
            <button
              onClick={() => handleExport('excel')}
              className="flex items-center space-x-2 px-4 py-2 border border-gray-200 rounded-xl hover:bg-gray-50 transition"
            >
              <Download className="w-4 h-4 text-slate-600" />
              <span className="text-sm font-medium text-slate-600">Export Excel</span>
            </button>
          </div>
        </div>

        {/* Recent Reports */}
        <div className="premium-card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-[#0F172A]" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Recent Reports
            </h3>
            <button className="text-sm text-[#2563EB] hover:text-[#1D4ED8] font-medium">
              View All
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-4 px-4 text-sm font-medium text-slate-500">Report Name</th>
                  <th className="text-left py-4 px-4 text-sm font-medium text-slate-500">Type</th>
                  <th className="text-left py-4 px-4 text-sm font-medium text-slate-500">Date</th>
                  <th className="text-left py-4 px-4 text-sm font-medium text-slate-500">Size</th>
                  <th className="text-left py-4 px-4 text-sm font-medium text-slate-500">Actions</th>
                </tr>
              </thead>
              <tbody>
                {reports.map((report) => (
                  <tr key={report.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-lg bg-[#2563EB]/10 flex items-center justify-center">
                          <FileText className="w-5 h-5 text-[#2563EB]" />
                        </div>
                        <span className="text-sm font-medium text-[#0F172A]">{report.name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-sm text-slate-600 capitalize">{report.type}</td>
                    <td className="py-4 px-4 text-sm text-slate-600">{report.date}</td>
                    <td className="py-4 px-4 text-sm text-slate-500">{report.size}</td>
                    <td className="py-4 px-4">
                      <button
                        onClick={() => handleDownloadReport(report.id)}
                        className="flex items-center space-x-2 px-3 py-2 bg-[#2563EB] text-white rounded-lg hover:bg-[#1D4ED8] transition"
                      >
                        <Download className="w-4 h-4" />
                        <span className="text-sm">Download</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Scheduled Reports */}
        <div className="premium-card p-6">
          <h3 className="text-lg font-semibold text-[#0F172A] mb-6" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Scheduled Reports
          </h3>
          
          <div className="space-y-4">
            {[
              { name: 'Weekly User Report', frequency: 'Every Monday', nextRun: '2024-01-22' },
              { name: 'Monthly Revenue Report', frequency: '1st of every month', nextRun: '2024-02-01' },
            ].map((scheduled, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-lg bg-[#FBBF24]/10 flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-[#FBBF24]" />
                  </div>
                  <div>
                    <p className="font-medium text-[#0F172A]">{scheduled.name}</p>
                    <p className="text-sm text-slate-500">{scheduled.frequency}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-[#0F172A]">Next: {scheduled.nextRun}</p>
                  <button className="text-sm text-red-500 hover:text-red-600">Disable</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
