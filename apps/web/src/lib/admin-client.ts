'use client';

import axios, { type AxiosInstance } from 'axios';
import type {
  AdminStats,
  Lead,
  LeadEvent,
  PaginatedResult,
  AdminProjectRow,
  AdminBlogRow,
  AdminServiceRow,
  AdminTestimonialRow,
  AdminFaqRow,
  AdminChatRow,
  ChatSession,
  AuthTokens,
} from '@tizimla/types';

const baseURL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001/v1';

export const adminClient: AxiosInstance = axios.create({
  baseURL,
  timeout: 10_000,
});

adminClient.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('tz-admin-access');
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

adminClient.interceptors.response.use(
  (res) => {
    // NestJS TransformInterceptor javobni { success, data, meta? } shaklida o'raydi.
    // Mijoz uchun ochib qaytaramiz — paginatsiya bo'lsa { items, meta }, aks holda data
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
    if (err?.response?.status === 401 && typeof window !== 'undefined') {
      localStorage.removeItem('tz-admin-access');
      localStorage.removeItem('tz-admin-refresh');
      if (!window.location.pathname.endsWith('/admin/login')) {
        window.location.href = '/admin/login';
      }
    }
    const data = err?.response?.data;
    return Promise.reject({
      code: data?.error?.code ?? 'NETWORK',
      message: data?.error?.message ?? 'Tarmoq xatosi',
      status: err?.response?.status,
    });
  },
);

export const authApi = {
  login: (credentials: { username: string; password: string }) =>
    adminClient.post<unknown, AuthTokens>('/auth/login', credentials),
  changePassword: (body: { currentPassword: string; newPassword: string }) =>
    adminClient.post<unknown, { ok: boolean }>('/auth/change-password', body),
};

export type RecentActivity = {
  leads: Array<{
    id: string; name: string; phone: string;
    source: string; status: string; createdAt: string;
  }>;
  sessions: Array<{
    id: string; locale: string;
    messageCount: number; leadName: string | null; updatedAt: string;
  }>;
  posts: Array<{
    id: string; slug: string; title_uz: string;
    published: boolean; viewCount: number; createdAt: string;
  }>;
};

export const adminApi = {
  stats: () => adminClient.get<unknown, AdminStats>('/admin/stats'),
  recentActivity: () => adminClient.get<unknown, RecentActivity>('/admin/recent-activity'),
  listLeads: (params?: { page?: number; limit?: number; status?: string }) =>
    adminClient.get<unknown, PaginatedResult<Lead>>('/admin/leads', { params }),
  getLead: (id: string) => adminClient.get<unknown, Lead>(`/admin/leads/${id}`),
  leadEvents: (id: string) =>
    adminClient.get<unknown, LeadEvent[]>(`/admin/leads/${id}/events`),
  updateLead: (id: string, body: { status?: string; notes?: string }) =>
    adminClient.patch<unknown, Lead>(`/admin/leads/${id}`, body),
  bulkUpdateLeads: (ids: string[], status: string) =>
    adminClient.post<unknown, { updated: number }>('/admin/leads/bulk/status', { ids, status }),
  bulkDeleteLeads: (ids: string[]) =>
    adminClient.delete<unknown, { deleted: number }>('/admin/leads/bulk', { data: { ids } }),
  listChatSessions: (params?: { page?: number; limit?: number }) =>
    adminClient.get<unknown, PaginatedResult<AdminChatRow>>('/admin/chat-sessions', { params }),
  getChatSession: (id: string) =>
    adminClient.get<unknown, ChatSession>(`/admin/chat-sessions/${id}`),
};

export const adminTestimonialsApi = {
  list: () => adminClient.get<unknown, AdminTestimonialRow[]>('/testimonials/admin/all'),
  create: (data: Record<string, unknown>) =>
    adminClient.post<unknown, AdminTestimonialRow>('/testimonials', data),
  update: (id: string, data: Record<string, unknown>) =>
    adminClient.put<unknown, AdminTestimonialRow>(`/testimonials/${id}`, data),
  delete: (id: string) => adminClient.delete<unknown, void>(`/testimonials/${id}`),
};

export const adminFaqsApi = {
  list: () => adminClient.get<unknown, AdminFaqRow[]>('/faqs/admin/all'),
  create: (data: Record<string, unknown>) =>
    adminClient.post<unknown, AdminFaqRow>('/faqs', data),
  update: (id: string, data: Record<string, unknown>) =>
    adminClient.put<unknown, AdminFaqRow>(`/faqs/${id}`, data),
  delete: (id: string) => adminClient.delete<unknown, void>(`/faqs/${id}`),
};

export const adminServicesApi = {
  list: () => adminClient.get<unknown, AdminServiceRow[]>('/services/admin/all'),
  create: (data: Record<string, unknown>) =>
    adminClient.post<unknown, AdminServiceRow>('/services', data),
  update: (id: string, data: Record<string, unknown>) =>
    adminClient.put<unknown, AdminServiceRow>(`/services/${id}`, data),
  delete: (id: string) => adminClient.delete<unknown, void>(`/services/${id}`),
};

export const adminProjectsApi = {
  list: () => adminClient.get<unknown, AdminProjectRow[]>('/projects/admin/all'),
  create: (data: Record<string, unknown>) =>
    adminClient.post<unknown, AdminProjectRow>('/projects', data),
  update: (id: string, data: Record<string, unknown>) =>
    adminClient.put<unknown, AdminProjectRow>(`/projects/${id}`, data),
  delete: (id: string) => adminClient.delete<unknown, void>(`/projects/${id}`),
};

export const adminBlogApi = {
  list: () => adminClient.get<unknown, AdminBlogRow[]>('/blog/admin/all'),
  create: (data: Record<string, unknown>) =>
    adminClient.post<unknown, AdminBlogRow>('/blog', data),
  update: (id: string, data: Record<string, unknown>) =>
    adminClient.put<unknown, AdminBlogRow>(`/blog/${id}`, data),
  delete: (id: string) => adminClient.delete<unknown, void>(`/blog/${id}`),
};

export const newsletterAdminApi = {
  broadcast: (body: { subject: string; body: string; locale?: 'uz' | 'ru' | 'en' | 'all' }) =>
    adminClient.post<unknown, { sent: number; failed: number; total: number }>(
      '/newsletter/admin/broadcast',
      body,
    ),
  testSend: (body: { to: string; subject: string; body: string }) =>
    adminClient.post<unknown, { sent: boolean }>('/newsletter/admin/test-send', body),
};

export type UploadResult = {
  url: string;
  key: string;
  width?: number;
  height?: number;
  size: number;
};

export const uploadsApi = {
  upload: (
    file: File,
    folder: 'projects' | 'blog' | 'avatars' | 'misc' = 'misc',
  ): Promise<UploadResult> => {
    const form = new FormData();
    form.append('file', file);
    return adminClient.post(`/upload?folder=${folder}`, form, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }) as Promise<UploadResult>;
  },
};
