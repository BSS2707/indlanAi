'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Heart, 
  ArrowLeft, 
  Copy, 
  CheckCircle, 
  IndianRupee,
  ExternalLink,
  Calendar,
  History
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function DonatePage() {
  const { user } = useAuth();
  const router = useRouter();
  
  const [selectedAmount, setSelectedAmount] = useState<string | null>(null);
  const [customAmount, setCustomAmount] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showPaymentHistory, setShowPaymentHistory] = useState(false);
  
  const UPI_ID = '9998106880@fam';
  const UPI_LINK = `upi://pay?pa=${UPI_ID}&pn=IndLanAI&cu=INR`;
  
  const donationAmounts = ['50', '100', '500'];
  
  const paymentHistory = [
    { id: 1, amount: 100, date: '2024-01-15', status: 'completed' },
    { id: 2, amount: 500, date: '2024-01-10', status: 'completed' },
    { id: 3, amount: 50, date: '2024-01-05', status: 'completed' },
  ];

  const handleAmountSelect = (amount: string) => {
    setSelectedAmount(amount);
    setCustomAmount('');
  };

  const handleCustomAmount = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCustomAmount(e.target.value);
    setSelectedAmount(null);
  };

  const handleCopyUPI = () => {
    navigator.clipboard.writeText(UPI_ID);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDonate = () => {
    const amount = selectedAmount || customAmount;
    if (amount && parseInt(amount) > 0) {
      // Open UPI app
      const finalUPI = UPI_LINK + `&am=${amount}`;
      window.open(finalUPI, '_blank');
      
      // Show success after simulated payment
      setTimeout(() => {
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 5000);
      }, 2000);
    }
  };

  const getFinalAmount = () => {
    return selectedAmount || customAmount || '0';
  };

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
            Support IndLanAI
          </h1>
          <div className="w-20"></div>
        </div>
      </header>

      {/* Success Modal */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 animate-fade-in">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-green-500" />
            </div>
            <h2 className="text-2xl font-bold text-[#0F172A] mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Thank You!
            </h2>
            <p className="text-slate-600 mb-6">
              Your donation of ₹{getFinalAmount()} has been received. Your support helps us build better AI tools for everyone.
            </p>
            <button
              onClick={() => setShowSuccess(false)}
              className="w-full premium-button py-3"
            >
              Continue
            </button>
          </div>
        </div>
      )}

      <main className="max-w-4xl mx-auto p-6 space-y-6">
        {/* Hero Section */}
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-[#2563EB]/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Heart className="w-8 h-8 text-[#2563EB]" />
          </div>
          <h2 className="text-3xl font-bold text-[#0F172A] mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Support the development of IndLanAI
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Help us build better AI tools for everyone. Your contribution directly supports development, server costs, and improvements to the platform.
          </p>
        </div>

        {/* Donation Cards */}
        <div className="premium-card p-6">
          <h3 className="text-lg font-semibold text-[#0F172A] mb-6" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Select Donation Amount
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {donationAmounts.map((amount) => (
              <button
                key={amount}
                onClick={() => handleAmountSelect(amount)}
                className={`p-6 rounded-xl border-2 transition ${
                  selectedAmount === amount
                    ? 'border-[#2563EB] bg-[#EFF6FF]'
                    : 'border-gray-200 hover:border-[#2563EB] hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-center space-x-2">
                  <IndianRupee className="w-5 h-5 text-[#2563EB]" />
                  <span className="text-2xl font-bold text-[#0F172A]">{amount}</span>
                </div>
              </button>
            ))}
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-[#0F172A] mb-2">
              Or enter custom amount
            </label>
            <div className="relative">
              <IndianRupee className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="number"
                value={customAmount}
                onChange={handleCustomAmount}
                placeholder="Enter amount"
                className="w-full premium-input pl-9"
                min="1"
              />
            </div>
          </div>

          <button
            onClick={handleDonate}
            disabled={!selectedAmount && !customAmount}
            className="w-full flex items-center justify-center space-x-2 premium-button py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Heart className="w-5 h-5" />
            <span>Donate ₹{getFinalAmount()}</span>
          </button>
        </div>

        {/* Payment Method */}
        <div className="premium-card p-6">
          <h3 className="text-lg font-semibold text-[#0F172A] mb-6" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Payment Method
          </h3>
          
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-sm font-medium text-[#0F172A]">UPI Payment</p>
              <p className="text-xs text-slate-500">Pay using any UPI app</p>
            </div>
            <div className="flex items-center space-x-2 text-[#2563EB]">
              <CheckCircle className="w-5 h-5" />
              <span className="text-sm font-medium">Recommended</span>
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm font-medium text-[#0F172A]">UPI ID</p>
                <p className="text-lg font-bold text-[#2563EB]">{UPI_ID}</p>
              </div>
              <button
                onClick={handleCopyUPI}
                className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-200 rounded-xl hover:bg-gray-100 transition"
              >
                {copied ? (
                  <>
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm font-medium">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-slate-600" />
                    <span className="text-sm font-medium">Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* QR Code */}
            <div className="flex justify-center mb-4">
              <div className="w-48 h-48 bg-white rounded-xl flex items-center justify-center border-2 border-gray-200 p-4">
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(UPI_LINK)}`}
                  alt="UPI QR Code"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            <button
              onClick={handleDonate}
              className="w-full flex items-center justify-center space-x-2 premium-button py-3"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Pay via UPI App</span>
            </button>
          </div>

          <p className="text-xs text-slate-500 text-center">
            Supported apps: Google Pay, PhonePe, Paytm, BHIM, and other UPI-enabled apps
          </p>
        </div>

        {/* Payment History */}
        <div className="premium-card p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-[#0F172A]" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Payment History
            </h3>
            <button
              onClick={() => setShowPaymentHistory(!showPaymentHistory)}
              className="flex items-center space-x-2 text-[#2563EB] hover:text-[#1D4ED8]"
            >
              <History className="w-4 h-4" />
              <span className="text-sm font-medium">
                {showPaymentHistory ? 'Hide' : 'Show'}
              </span>
            </button>
          </div>

          {showPaymentHistory ? (
            <div className="space-y-3">
              {paymentHistory.map((payment) => (
                <div key={payment.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <IndianRupee className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium text-[#0F172A]">₹{payment.amount}</p>
                      <p className="text-xs text-slate-500 flex items-center space-x-1">
                        <Calendar className="w-3 h-3" />
                        <span>{payment.date}</span>
                      </p>
                    </div>
                  </div>
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                    {payment.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-500 text-center py-4">
              Click "Show" to view your payment history
            </p>
          )}
        </div>

        {/* Thank You Message */}
        <div className="premium-card p-6 bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] text-white">
          <div className="text-center">
            <Heart className="w-12 h-12 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Thank you for your support!
            </h3>
            <p className="text-sm opacity-90">
              Every contribution helps us improve IndLanAI and bring AI tools to more people.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
