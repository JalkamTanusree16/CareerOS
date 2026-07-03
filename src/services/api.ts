import axios from 'axios';

const BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('career_os_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ─── Auth ────────────────────────────────────────────────
export const authAPI = {
  register: (data: { name: string; email: string; password: string }) =>
    api.post('/auth/register', data),
  login: (data: { email: string; password: string }) =>
    api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
};

// ─── Users ───────────────────────────────────────────────
export const usersAPI = {
  getAll: () => api.get('/users'),
  getById: (id: number) => api.get(`/users/${id}`),
  update: (id: number, data: object) => api.put(`/users/${id}`, data),
  delete: (id: number) => api.delete(`/users/${id}`),
  readAllNotifications: () => api.put('/users/me/notifications/read-all'),
  readNotification: (id: number) => api.put(`/users/me/notifications/${id}/read`),
  addActivity: (data: { action: string; detail?: string; icon?: string }) =>
    api.post('/users/me/activities', data),
};

// ─── Candidates ──────────────────────────────────────────
export const candidatesAPI = {
  getAll: (params?: { search?: string; location?: string; skills?: string }) =>
    api.get('/candidates', { params }),
  create: (data: object) => api.post('/candidates', data),
  update: (id: number, data: object) => api.put(`/candidates/${id}`, data),
  delete: (id: number) => api.delete(`/candidates/${id}`),
};

// ─── Rankings & Leaderboard ──────────────────────────────
export const rankingsAPI = {
  getAll: () => api.get('/rankings'),
  create: (data: object) => api.post('/rankings', data),
  getLeaderboard: (params?: {
    sort?: string; page?: number; limit?: number;
    location?: string; role?: string; search?: string;
  }) => api.get('/leaderboard', { params }),
};

// ─── Jobs ────────────────────────────────────────────────
export const jobsAPI = {
  getAll: (params?: { role?: string; location?: string; style?: string; min_match?: number }) =>
    api.get('/jobs', { params }),
  create: (data: object) => api.post('/jobs', data),
  update: (id: number, data: object) => api.put(`/jobs/${id}`, data),
  delete: (id: number) => api.delete(`/jobs/${id}`),
};

// ─── Internships ─────────────────────────────────────────
export const internshipsAPI = {
  getAll: (params?: { domain?: string; remote?: boolean; paid?: boolean }) =>
    api.get('/internships', { params }),
};

// ─── Applications ────────────────────────────────────────
export const applicationsAPI = {
  getAll: () => api.get('/applications'),
  create: (job_id: number) => api.post('/applications', { job_id }),
};

// ─── Dashboard ───────────────────────────────────────────
export const dashboardAPI = {
  get: () => api.get('/dashboard'),
};

// ─── Analytics ───────────────────────────────────────────
export const analyticsAPI = {
  get: () => api.get('/analytics'),
};

// ─── Projects ────────────────────────────────────────────
export const projectsAPI = {
  getAll: () => api.get('/projects'),
};

// ─── Roadmap ─────────────────────────────────────────────
export const roadmapAPI = {
  get: () => api.get('/roadmap'),
};

// ─── Landing ─────────────────────────────────────────────
export const landingAPI = {
  getTestimonials: () => api.get('/landing/testimonials'),
  getFeatures: () => api.get('/landing/features'),
};

// ─── Skills ──────────────────────────────────────────────
export const skillsAPI = {
  getGap: (params: { role: string; current_skills: string }) => api.get('/skills/gap', { params }),
  getHeatmap: () => api.get('/skills/heatmap'),
};

// ─── Predictions ─────────────────────────────────────────
export const predictionsAPI = {
  career: (data: { skills: string; cgpa: string; certifications: string; projects: string; interests: string; domain: string }) =>
    api.post('/predict-career', data),
  salary: (data: { skills: string; experience: string; location: string; certs: string }) =>
    api.post('/predict-salary', data),
};

// ─── Resume ──────────────────────────────────────────────
export const resumeAPI = {
  analyze: (data: { filename: string }) => api.post('/resume/analyze', data),
  build: (data: object) => api.post('/resume/build', data),
};

// ─── AI Coach ────────────────────────────────────────────────────────────────
export const coachAPI = {
  getPrompts: () => api.get('/coach/prompts'),
};

// ─── Interview Readiness ──────────────────────────────────────────────────────
export const interviewAPI = {
  getReadiness: () => api.get('/interview/readiness'),
};

export default api;
