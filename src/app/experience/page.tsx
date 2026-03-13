'use client';

import { ThemeProvider } from '@/context/ThemeContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Experience from '@/components/Experience';

export default function ExperiencePage() {
  return (
    <ThemeProvider>
      <main className="min-h-screen bg-slate-900 transition-colors duration-300">
        <Navbar />
        <Experience />
        <Footer />
      </main>
    </ThemeProvider>
  );
}
