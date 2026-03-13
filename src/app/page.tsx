'use client';

import { ThemeProvider } from '@/context/ThemeContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';

export default function HomePage() {
  return (
    <ThemeProvider>
      <main className="min-h-screen bg-slate-900 transition-colors duration-300">
        <Navbar />
        <Hero />
        <Footer />
      </main>
    </ThemeProvider>
  );
}
