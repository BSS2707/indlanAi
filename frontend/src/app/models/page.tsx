'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Cpu, 
  Zap, 
  CheckCircle, 
  ArrowLeft,
  TrendingUp,
  Clock,
  DollarSign
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function ModelsPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  
  const [selectedModel, setSelectedModel] = useState('qwen2.5:3b');

  const models = [
    {
      id: 'qwen2.5:3b',
      name: 'Qwen 2.5 3B',
      description: 'Lightweight and efficient model for everyday tasks',
      size: '1.8 GB',
      parameters: '3B',
      speed: 'Fast',
      accuracy: 'Good',
      useCase: 'General purpose, quick responses',
      pricing: 'Free',
      status: 'available'
    },
    {
      id: 'qwen2.5:7b',
      name: 'Qwen 2.5 7B',
      description: 'Balanced model for complex tasks and reasoning',
      size: '4.2 GB',
      parameters: '7B',
      speed: 'Medium',
      accuracy: 'High',
      useCase: 'Complex reasoning, coding, analysis',
      pricing: 'Free',
      status: 'available'
    },
    {
      id: 'llama3:8b',
      name: 'Llama 3 8B',
      description: 'High-performance model for advanced applications',
      size: '4.7 GB',
      parameters: '8B',
      speed: 'Medium',
      accuracy: 'Very High',
      useCase: 'Advanced tasks, research, content creation',
      pricing: 'Free',
      status: 'available'
    },
  ];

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

  const handleSelectModel = (modelId: string) => {
    setSelectedModel(modelId);
    router.push(`/?model=${modelId}`);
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
            AI Models
          </h1>
          <div className="w-20"></div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-6 space-y-6">
        {/* Info Banner */}
        <div className="premium-card p-6 bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] text-white">
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center shrink-0">
              <Cpu className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Choose the Right Model
              </h3>
              <p className="text-sm opacity-90">
                Select an AI model based on your needs. Smaller models are faster, while larger models provide more accurate and detailed responses.
              </p>
            </div>
          </div>
        </div>

        {/* Models Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {models.map((model) => (
            <div
              key={model.id}
              className={`premium-card p-6 cursor-pointer transition ${
                selectedModel === model.id ? 'ring-2 ring-[#2563EB]' : 'hover:shadow-md'
              }`}
              onClick={() => handleSelectModel(model.id)}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-[#2563EB]/10 rounded-xl flex items-center justify-center">
                  <Cpu className="w-6 h-6 text-[#2563EB]" />
                </div>
                {selectedModel === model.id && (
                  <CheckCircle className="w-5 h-5 text-[#2563EB]" />
                )}
              </div>

              <h3 className="text-lg font-semibold text-[#0F172A] mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
                {model.name}
              </h3>
              
              <p className="text-sm text-slate-600 mb-4">{model.description}</p>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">Parameters</span>
                  <span className="font-medium text-[#0F172A]">{model.parameters}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">Size</span>
                  <span className="font-medium text-[#0F172A]">{model.size}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">Speed</span>
                  <span className="font-medium text-[#0F172A] flex items-center space-x-1">
                    <Zap className="w-3 h-3 text-yellow-500" />
                    <span>{model.speed}</span>
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">Accuracy</span>
                  <span className="font-medium text-[#0F172A]">{model.accuracy}</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-100">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">Pricing</span>
                  <span className="font-semibold text-green-600">{model.pricing}</span>
                </div>
              </div>

              <button
                className={`w-full mt-4 py-2 rounded-xl font-medium transition ${
                  selectedModel === model.id
                    ? 'bg-[#2563EB] text-white'
                    : 'bg-gray-100 text-[#0F172A] hover:bg-gray-200'
                }`}
              >
                {selectedModel === model.id ? 'Selected' : 'Select Model'}
              </button>
            </div>
          ))}
        </div>

        {/* Comparison Table */}
        <div className="premium-card p-6">
          <h3 className="text-lg font-semibold text-[#0F172A] mb-6" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Model Comparison
          </h3>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-medium text-slate-500">Feature</th>
                  <th className="text-center py-3 px-4 text-sm font-medium text-slate-500">Qwen 2.5 3B</th>
                  <th className="text-center py-3 px-4 text-sm font-medium text-slate-500">Qwen 2.5 7B</th>
                  <th className="text-center py-3 px-4 text-sm font-medium text-slate-500">Llama 3 8B</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="py-3 px-4 text-sm text-slate-600">Speed</td>
                  <td className="py-3 px-4 text-center text-sm"><TrendingUp className="w-4 h-4 text-green-500 mx-auto" /></td>
                  <td className="py-3 px-4 text-center text-sm"><Clock className="w-4 h-4 text-yellow-500 mx-auto" /></td>
                  <td className="py-3 px-4 text-center text-sm"><Clock className="w-4 h-4 text-yellow-500 mx-auto" /></td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-3 px-4 text-sm text-slate-600">Accuracy</td>
                  <td className="py-3 px-4 text-center text-sm text-slate-500">Good</td>
                  <td className="py-3 px-4 text-center text-sm text-slate-500">High</td>
                  <td className="py-3 px-4 text-center text-sm text-slate-500">Very High</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-3 px-4 text-sm text-slate-600">Memory Usage</td>
                  <td className="py-3 px-4 text-center text-sm text-slate-500">Low</td>
                  <td className="py-3 px-4 text-center text-sm text-slate-500">Medium</td>
                  <td className="py-3 px-4 text-center text-sm text-slate-500">Medium</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-sm text-slate-600">Best For</td>
                  <td className="py-3 px-4 text-center text-sm text-slate-500">Quick tasks</td>
                  <td className="py-3 px-4 text-center text-sm text-slate-500">Complex tasks</td>
                  <td className="py-3 px-4 text-center text-sm text-slate-500">Advanced tasks</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Tips */}
        <div className="premium-card p-6">
          <h3 className="text-lg font-semibold text-[#0F172A] mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Tips for Choosing a Model
          </h3>
          
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 rounded-full bg-[#2563EB]/10 flex items-center justify-center shrink-0 mt-0.5">
                <span className="text-xs font-semibold text-[#2563EB]">1</span>
              </div>
              <div>
                <p className="font-medium text-[#0F172A]">For quick responses</p>
                <p className="text-sm text-slate-500">Use Qwen 2.5 3B for fast, everyday conversations</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 rounded-full bg-[#2563EB]/10 flex items-center justify-center shrink-0 mt-0.5">
                <span className="text-xs font-semibold text-[#2563EB]">2</span>
              </div>
              <div>
                <p className="font-medium text-[#0F172A]">For complex tasks</p>
                <p className="text-sm text-slate-500">Use Qwen 2.5 7B for coding, analysis, and reasoning</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 rounded-full bg-[#2563EB]/10 flex items-center justify-center shrink-0 mt-0.5">
                <span className="text-xs font-semibold text-[#2563EB]">3</span>
              </div>
              <div>
                <p className="font-medium text-[#0F172A]">For advanced applications</p>
                <p className="text-sm text-slate-500">Use Llama 3 8B for research and content creation</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
