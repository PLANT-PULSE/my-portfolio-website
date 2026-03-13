'use client';

import { ThemeProvider } from '@/context/ThemeContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Blog from '@/components/Blog';

export default function BlogPage() {
  return (
    <ThemeProvider>
      <main className="min-h-screen bg-slate-900 transition-colors duration-300">
        <Navbar />
        <Blog />
        <Footer />
      </main>
    </ThemeProvider>
  );
}
