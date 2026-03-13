import { Project, Skill, Experience, Education, BlogPost } from '@/types';

// Portfolio Data
export const personalInfo = {
  name: 'Afful Prince',
  title: 'Backend-focused Software Engineer',
  subtitle: 'ML-Focused Software Engineer',
  bio: 'Backend-focused Software Engineer with experience designing and developing scalable web systems that power real-world business operations. Skilled in building secure backend architectures, RESTful APIs, and database-driven applications using Python, Django, Flask, and PostgreSQL.',
  email: 'affulprince@example.com',
  location: 'Ghana',
  avatar: '/avatar.jpg',
  socialLinks: {
    linkedin: 'https://linkedin.com/in/affulprince',
    github: 'https://github.com/affulprince',
    whatsapp: 'https://wa.me/233500000000',
  },
};

// Skills Data
export const skills: Skill[] = [
  // Backend
  { id: 1, name: 'Python', category: 'backend', level: 95 },
  { id: 2, name: 'Django', category: 'backend', level: 90 },
  { id: 3, name: 'Flask', category: 'backend', level: 85 },
  { id: 4, name: 'REST APIs', category: 'backend', level: 92 },
  { id: 5, name: 'FastAPI', category: 'backend', level: 80 },
  
  // Databases
  { id: 6, name: 'PostgreSQL', category: 'databases', level: 88 },
  { id: 7, name: 'MySQL', category: 'databases', level: 82 },
  { id: 8, name: 'Supabase', category: 'databases', level: 85 },
  { id: 9, name: 'SQLite', category: 'databases', level: 90 },
  
  // Tools
  { id: 10, name: 'Git', category: 'tools', level: 90 },
  { id: 11, name: 'Linux', category: 'tools', level: 85 },
  { id: 12, name: 'Docker', category: 'tools', level: 80 },
  { id: 13, name: 'AWS', category: 'tools', level: 75 },
  
  // Other
  { id: 14, name: 'AI/ML', category: 'other', level: 78 },
  { id: 15, name: 'Cloud Computing', category: 'other', level: 80 },
  { id: 16, name: 'Cybersecurity', category: 'other', level: 72 },
];

// Projects Data - Updated with real URLs
export const projects: Project[] = [
  {
    id: 1,
    title: 'Lumina eCommerce',
    description: 'Full-featured e-commerce platform with products, orders, payments, admin analytics, and real-time order tracking.',
    summary: 'Modern e-commerce platform',
    techStack: ['Django', 'PostgreSQL', 'Payment Gateway', 'React'],
    category: 'E-commerce',
    liveDemo: 'https://lumina-ecommerce-oouf.vercel.app/',
    githubLink: 'https://github.com/PLANT-PULSE/lumina-ecommerce',
  },
  {
    id: 2,
    title: 'Hotel Booking Management System',
    description: 'Real-time room availability, double-booking prevention, secure payments, REST APIs, admin dashboard, and notifications.',
    summary: 'Real-time hotel booking system',
    techStack: ['Django', 'PostgreSQL', 'Paystack API', 'REST API', 'JavaScript'],
    category: 'E-commerce',
    liveDemo: 'https://hotel-mgt-sys.vercel.app/',
    githubLink: 'https://github.com/PLANT-PULSE/Hotel-mgt-sys',
  },
  {
    id: 3,
    title: 'Point of Sale (POS) System',
    description: 'Scalable sales system with inventory tracking, transaction processing, secure authentication, and reporting dashboards.',
    summary: 'Sales & inventory management',
    techStack: ['Django', 'PostgreSQL', 'Bootstrap', 'REST API'],
    category: 'Business',
    liveDemo: 'https://pos-sys-97th.vercel.app/',
    githubLink: 'https://github.com/PLANT-PULSE/POS-sys',
  },
  {
    id: 4,
    title: 'Messaging Board & Customer Communication System',
    description: 'Automate SMS/WhatsApp messages, AI responses, and admin monitoring dashboard for customer communication.',
    summary: 'Automated messaging platform',
    techStack: ['Django', 'Twilio', 'WhatsApp API', 'AI/ML', 'PostgreSQL'],
    category: 'Communication',
    liveDemo: 'https://sms-sigma-cyan.vercel.app/',
    githubLink: 'https://github.com/PLANT-PULSE/sms',
  },
  {
    id: 5,
    title: 'School Management System',
    description: 'Comprehensive system to manage student records, attendance, grades, class schedules, and school fees.',
    summary: 'Complete student management',
    techStack: ['Django', 'MySQL', 'JavaScript', 'Bootstrap'],
    category: 'Education',
    liveDemo: '#',
    githubLink: 'https://github.com/PLANT-PULSE/sch-parents-portal/tree/master/b_MMT9ROZqdzK-1772858035078',
  },
  {
    id: 6,
    title: 'Compassion Connect (OmniSell)',
    description: 'Backend-powered platform for community engagement, mentorship, events, secure authentication, and analytics.',
    summary: 'E-commerce & community platform',
    techStack: ['Django', 'Supabase', 'PostgreSQL', 'REST API'],
    category: 'Social',
    liveDemo: 'https://compassion-connect.netlify.app/',
    githubLink: 'https://github.com/PLANT-PULSE/compassion-connect',
  },
];

// Experience Data
export const experiences: Experience[] = [
  {
    id: 1,
    company: 'Speantag Bakery',
    role: 'Backend Developer',
    duration: '2023 - Present',
    description: 'Developed backend systems for automated customer communication, SMS/WhatsApp notifications, and CRM integration.',
    techStack: ['Django', 'Python', 'Twilio', 'PostgreSQL', 'REST API'],
    location: 'Ghana',
  },
  {
    id: 2,
    company: 'Freelance',
    role: 'Full Stack Developer',
    duration: '2022 - Present',
    description: 'Built various web applications for clients including e-commerce platforms, school management systems, and POS systems.',
    techStack: ['Django', 'Flask', 'React', 'PostgreSQL', 'Docker'],
    location: 'Remote',
  },
];

// Education Data
export const education: Education[] = [
  {
    id: 1,
    institution: 'Takoradi Technical University',
    degree: 'B.Tech',
    field: 'Information Technology (Networking)',
    duration: '2024 - 2027',
    description: 'Focusing on network infrastructure, cybersecurity, and IT management.',
  },
];

// Blog Posts Data
export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: 'Building Scalable REST APIs with Django REST Framework',
    excerpt: 'Learn how to design and build production-ready REST APIs using Django REST Framework with best practices.',
    content: 'Full article content here...',
    date: '2024-01-15',
    category: 'Backend Development',
    readTime: '8 min read',
    slug: 'building-scalable-rest-apis-django',
  },
  {
    id: 2,
    title: 'Django vs Supabase: Which Backend Solution to Choose?',
    excerpt: 'A comprehensive comparison between Django and Supabase for modern web applications.',
    content: 'Full article content here...',
    date: '2024-02-20',
    category: 'Backend Development',
    readTime: '10 min read',
    slug: 'django-vs-supabase-comparison',
  },
  {
    id: 3,
    title: 'Implementing AI Responses in Customer Communication Systems',
    excerpt: 'How to integrate AI-powered responses into your customer communication platforms.',
    content: 'Full article content here...',
    date: '2024-03-10',
    category: 'AI/ML',
    readTime: '12 min read',
    slug: 'ai-responses-customer-communication',
  },
  {
    id: 4,
    title: 'Best Practices for Secure Payment Integration in Django',
    excerpt: 'A guide to implementing secure payment gateways in your Django applications.',
    content: 'Full article content here...',
    date: '2024-04-05',
    category: 'Security',
    readTime: '15 min read',
    slug: 'secure-payment-integration-django',
  },
];
