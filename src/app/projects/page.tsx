'use client';

import { ThemeProvider } from '@/context/ThemeContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Projects from '@/components/Projects';

export default function ProjectsPage() {
  return (
    <ThemeProvider>
      <main className="min-h-screen bg-slate-900 transition-colors duration-300">
        <Navbar />
        <Projects />
        <Footer />
      </main>
    </ThemeProvider>
  );
}
