import axios from 'axios';

// Base API URL - Update this to your Django backend URL
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for adding auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for handling errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token');
      // Handle redirect to login if needed
    }
    return Promise.reject(error);
  }
);

// API endpoints
export const portfolioApi = {
  // Projects
  getProjects: () => api.get('/projects/'),
  getProject: (id: number) => api.get(`/projects/${id}/`),
  
  // Skills
  getSkills: () => api.get('/skills/'),
  
  // Experience
  getExperiences: () => api.get('/experiences/'),
  
  // Education
  getEducation: () => api.get('/education/'),
  
  // Blog
  getBlogPosts: () => api.get('/blog/'),
  getBlogPost: (slug: string) => api.get(`/blog/${slug}/`),
  
  // Contact
  submitContact: (data: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }) => api.post('/contact/', data),
  
  // Auth
  login: (credentials: { username: string; password: string }) => 
    api.post('/auth/login/', credentials),
  register: (userData: { username: string; email: string; password: string }) =>
    api.post('/auth/register/', userData),
  logout: () => api.post('/auth/logout/'),
};

export default api;
