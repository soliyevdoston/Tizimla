import axios, { type AxiosInstance } from 'axios';
import type {
  PaginatedResult,
  Project,
  BlogPost,
  BlogPostDetail,
  Service,
  Testimonial,
  Faq,
  LeadSummary,
  Locale,
} from '@tizimla/types';

const baseURL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001/v1';

export const apiClient: AxiosInstance = axios.create({
  baseURL,
  timeout: 10_000,
  withCredentials: true,
});

apiClient.interceptors.response.use(
  (res) => {
    const body = res.data;
    if (body && typeof body === 'object' && 'success' in body) {
      if ('meta' in body && body.meta) {
        return { items: body.data, meta: body.meta };
      }
      return body.data;
    }
    return body;
  },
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
  list: (params?: { category?: string; page?: number; locale?: Locale }) =>
    apiClient.get<unknown, PaginatedResult<Project>>('/projects', { params }),
  get: (slug: string, locale: Locale = 'uz') =>
    apiClient.get<unknown, Project>(`/projects/${slug}`, { params: { locale } }),
};

export const servicesApi = {
  list: (params?: { locale?: Locale }) =>
    apiClient.get<unknown, Service[]>('/services', { params }),
  get: (slug: string, locale: Locale = 'uz') =>
    apiClient.get<unknown, Service>(`/services/${slug}`, { params: { locale } }),
};

export const testimonialsApi = {
  list: (params?: { locale?: Locale }) =>
    apiClient.get<unknown, Testimonial[]>('/testimonials', { params }),
};

export const faqsApi = {
  list: (params?: { locale?: Locale }) =>
    apiClient.get<unknown, Faq[]>('/faqs', { params }),
};

export const contactApi = {
  submit: (data: Record<string, unknown>) =>
    apiClient.post<unknown, LeadSummary>('/contact', data),
};

export const leadsApi = {
  create: (data: Record<string, unknown>) =>
    apiClient.post<unknown, LeadSummary>('/leads', data),
};

export const blogApi = {
  list: (params?: { category?: string; page?: number; limit?: number; locale?: Locale }) =>
    apiClient.get<unknown, PaginatedResult<BlogPost>>('/blog', { params }),
  get: (slug: string, locale: Locale = 'uz') =>
    apiClient.get<unknown, BlogPostDetail>(`/blog/${slug}`, { params: { locale } }),
};

type ChatHistoryEntry = { role: 'user' | 'assistant'; content: string };

export const chatApi = {
  send: (payload: {
    sessionId: string;
    history: ChatHistoryEntry[];
    message: string;
    locale: Locale;
  }) => apiClient.post<unknown, { reply: string }>('/chat/message', payload),
  captureLead: (payload: {
    sessionId: string;
    name: string;
    phone: string;
    email?: string;
    message?: string;
  }) => apiClient.post<unknown, LeadSummary>('/chat/lead', payload),
};

export type SearchResultItem = {
  type: 'project' | 'blog' | 'service';
  slug: string;
  title: string;
  excerpt: string | null;
  category: string;
};

export const searchApi = {
  query: (q: string, locale: Locale = 'uz', limit = 10) =>
    apiClient.get<unknown, SearchResultItem[]>('/search', { params: { q, locale, limit } }),
};

export const newsletterApi = {
  subscribe: (email: string, locale: Locale = 'uz') =>
    apiClient.post<unknown, { message: string }>('/newsletter/subscribe', { email, locale }),
  confirm: (token: string) =>
    apiClient.get<unknown, { message: string }>('/newsletter/confirm', { params: { token } }),
};
