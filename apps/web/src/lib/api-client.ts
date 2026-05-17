import axios, { type AxiosInstance } from 'axios';

const baseURL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001/v1';

export const apiClient: AxiosInstance = axios.create({
  baseURL,
  timeout: 10_000,
  withCredentials: true,
});

apiClient.interceptors.response.use(
  (res) => res.data,
  (err) => {
    const data = err?.response?.data;
    return Promise.reject({
      code: data?.error?.code ?? 'NETWORK',
      message: data?.error?.message ?? 'Tarmoq xatosi',
      details: data?.error?.details,
      status: err?.response?.status,
    });
  },
);

export const projectsApi = {
  list: (params?: { category?: string; page?: number; locale?: string }) =>
    apiClient.get('/projects', { params }),
  get: (slug: string, locale: 'uz' | 'ru' | 'en' = 'uz') =>
    apiClient.get(`/projects/${slug}`, { params: { locale } }),
};

export const contactApi = {
  submit: (data: Record<string, unknown>) => apiClient.post('/contact', data),
};

export const leadsApi = {
  create: (data: Record<string, unknown>) => apiClient.post('/leads', data),
};

export const blogApi = {
  list: (params?: { category?: string; page?: number; limit?: number; locale?: string }) =>
    apiClient.get('/blog', { params }),
  get: (slug: string, locale: 'uz' | 'ru' | 'en' = 'uz') =>
    apiClient.get(`/blog/${slug}`, { params: { locale } }),
};

type ChatHistoryEntry = { role: 'user' | 'assistant'; content: string };

export const chatApi = {
  send: (payload: {
    sessionId: string;
    history: ChatHistoryEntry[];
    message: string;
    locale: 'uz' | 'ru' | 'en';
  }) => apiClient.post<any, { reply: string } | any>('/chat/message', payload),
  captureLead: (payload: {
    sessionId: string;
    name: string;
    phone: string;
    email?: string;
    message?: string;
  }) => apiClient.post<any, any>('/chat/lead', payload),
};
