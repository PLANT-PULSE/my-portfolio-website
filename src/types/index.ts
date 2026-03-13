// Type definitions for the portfolio website

export interface Project {
  id: number;
  title: string;
  description: string;
  summary: string;
  techStack: string[];
  category: string;
  liveDemo?: string;
  githubLink?: string;
  image?: string;
}

export interface Skill {
  id: number;
  name: string;
  category: 'backend' | 'databases' | 'tools' | 'other';
  level?: number; // 0-100 for skill bars
}

export interface Experience {
  id: number;
  company: string;
  role: string;
  duration: string;
  description: string;
  techStack: string[];
  location?: string;
}

export interface Education {
  id: number;
  institution: string;
  degree: string;
  field: string;
  duration: string;
  description?: string;
}

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  category: string;
  readTime: string;
  slug: string;
}

export interface ContactMessage {
  id?: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt?: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}
