'use client';

import { ThemeProvider } from '@/context/ThemeContext';
import {
  Navbar,
  Hero,
  About,
  Skills,
  Projects,
  Experience,
  Education,
  Blog,
  Contact,
  Footer,
} from '@/components';

export default function Home() {
  return (
    <ThemeProvider>
      <main className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Blog />
        <Contact />
        <Footer />
      </main>
    </ThemeProvider>
  );
}
