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
    <html lang="en">
      <body className="bg-white text-[#0F172A] min-h-screen antialiased flex flex-col">
        <AuthProvider>
          <Navbar />
          <div className="flex-1">
            {children}
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
