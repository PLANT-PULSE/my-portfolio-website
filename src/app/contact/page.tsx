'use client';

import { ThemeProvider } from '@/context/ThemeContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Contact from '@/components/Contact';

export default function ContactPage() {
  return (
    <ThemeProvider>
      <main className="min-h-screen bg-slate-900 transition-colors duration-300">
        <Navbar />
        <Contact />
        <Footer />
      </main>
    </ThemeProvider>
  );
}
