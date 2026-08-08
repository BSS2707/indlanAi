import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { Navbar } from '@/components/Navbar';
import '@/lib/firebase';

export const metadata: Metadata = {
  title: 'IndLan AI - Lightweight AI Platform',
  description: 'ChatGPT-like lightweight AI platform created by Bhavya S Solanki at IndLan Technologies, optimized for Core i5-3470 & 10GB RAM.',
  keywords: ['IndLan AI', 'Bhavya S Solanki', 'IndLan Technologies', 'Ollama', 'Lightweight AI', 'Qwen2.5'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body className="bg-[#0F172A] text-slate-100 h-full min-h-screen antialiased flex flex-col overflow-x-hidden">
        <AuthProvider>
          <Navbar />
          <main className="flex-1 flex flex-col min-h-0 overflow-y-auto overflow-x-hidden relative">
            {children}
          </main>
        </AuthProvider>
      </body>
    </html>
  );
}
