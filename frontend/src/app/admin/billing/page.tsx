'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  DollarSign, 
  CreditCard, 
  TrendingUp,
  ArrowLeft,
  Filter,
  Download,
  RefreshCw
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { getTransactions, getDonations } from '@/lib/api';

export default function AdminBillingPage() {
  const { user } = useAuth();
  const router = useRouter();
  
  const [tab, setTab] = useState('transactions');
  const [transactions, setTransactions] = useState<any[]>([]);
  const [donations, setDonations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBillingData();
  }, []);

  const loadBillingData = async () => {
    setLoading(true);
    try {
      const [txData, donationData] = await Promise.all([
        getTransactions(),
        getDonations(),
      ]);
      setTransactions(txData);
      setDonations(donationData);
    } catch (error) {
      console.error('Failed to load billing data:', error);
      // Fallback data
      setTransactions([
        { id: 1, user: 'John Doe', type: 'Donation', amount: 100, status: 'completed', date: '2024-01-15' },
        { id: 2, user: 'Sarah Smith', type: 'Subscription', amount: 29, status: 'completed', date: '2024-01-14' },
      ]);
      setDonations([
        { id: 1, user: 'John Doe', amount: 100, message: 'Keep up the good work!', date: '2024-01-15' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const stats = [
    { label: 'Total Revenue', value: `$${transactions.reduce((sum, t) => sum + (t.amount > 0 ? t.amount : 0), 0).toLocaleString()}`, change: '+32%', icon: DollarSign, color: '#2563EB' },
    { label: 'Donations', value: `$${donations.reduce((sum, d) => sum + d.amount, 0).toLocaleString()}`, change: '+45%', icon: CreditCard, color: '#10B981' },
    { label: 'Refunds', value: `$${Math.abs(transactions.reduce((sum, t) => sum + (t.amount < 0 ? t.amount : 0), 0)).toLocaleString()}`, change: '-12%', icon: RefreshCw, color: '#EF4444' },
    { label: 'Pending', value: `$${transactions.filter(t => t.status === 'pending').reduce((sum, t) => sum + t.amount, 0).toLocaleString()}`, change: '+8%', icon: TrendingUp, color: '#FBBF24' },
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

  const handleRefund = (id: number) => {
    if (confirm('Process refund for this transaction?')) {
      console.log('Refund transaction:', id);
    }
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
              Billing & Payments
            </h1>
          </div>
          <div className="flex items-center space-x-3">
            <button className="flex items-center space-x-2 px-4 py-2 border border-gray-200 rounded-xl hover:bg-gray-50 transition">
              <Filter className="w-4 h-4 text-slate-600" />
              <span className="text-sm font-medium text-slate-600">Filters</span>
            </button>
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
                  <span className={`text-sm font-medium ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                    {stat.change}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-[#0F172A] mb-1">{stat.value}</h3>
                <p className="text-sm text-slate-500">{stat.label}</p>
              </div>
            );
          })}
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-xl">
          {['transactions', 'donations', 'refunds'].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition ${
                tab === t ? 'bg-white text-[#2563EB] shadow' : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        {/* Transactions Tab */}
        {tab === 'transactions' && (
          <div className="premium-card">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-4 px-4 text-sm font-medium text-slate-500">User</th>
                    <th className="text-left py-4 px-4 text-sm font-medium text-slate-500">Type</th>
                    <th className="text-left py-4 px-4 text-sm font-medium text-slate-500">Amount</th>
                    <th className="text-left py-4 px-4 text-sm font-medium text-slate-500">Status</th>
                    <th className="text-left py-4 px-4 text-sm font-medium text-slate-500">Date</th>
                    <th className="text-left py-4 px-4 text-sm font-medium text-slate-500">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((txn) => (
                    <tr key={txn.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-4 px-4 text-sm font-medium text-[#0F172A]">{txn.user}</td>
                      <td className="py-4 px-4 text-sm text-slate-600 capitalize">{txn.type}</td>
                      <td className={`py-4 px-4 text-sm font-medium ${txn.amount < 0 ? 'text-red-600' : 'text-green-600'}`}>
                        ${Math.abs(txn.amount)}
                      </td>
                      <td className="py-4 px-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          txn.status === 'completed' ? 'bg-green-100 text-green-700' :
                          txn.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {txn.status}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-sm text-slate-500">{txn.date}</td>
                      <td className="py-4 px-4">
                        {txn.type !== 'Refund' && txn.status === 'completed' && (
                          <button
                            onClick={() => handleRefund(txn.id)}
                            className="text-sm text-red-500 hover:text-red-600"
                          >
                            Refund
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Donations Tab */}
        {tab === 'donations' && (
          <div className="premium-card">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-4 px-4 text-sm font-medium text-slate-500">User</th>
                    <th className="text-left py-4 px-4 text-sm font-medium text-slate-500">Amount</th>
                    <th className="text-left py-4 px-4 text-sm font-medium text-slate-500">Message</th>
                    <th className="text-left py-4 px-4 text-sm font-medium text-slate-500">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {donations.map((donation) => (
                    <tr key={donation.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-4 px-4 text-sm font-medium text-[#0F172A]">{donation.user}</td>
                      <td className="py-4 px-4 text-sm font-medium text-green-600">${donation.amount}</td>
                      <td className="py-4 px-4 text-sm text-slate-600">{donation.message}</td>
                      <td className="py-4 px-4 text-sm text-slate-500">{donation.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Refunds Tab */}
        {tab === 'refunds' && (
          <div className="premium-card p-6">
            <div className="text-center py-8">
              <RefreshCw className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-[#0F172A] mb-2">No Refunds Processed</h3>
              <p className="text-slate-500">Refunds will appear here once processed</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
