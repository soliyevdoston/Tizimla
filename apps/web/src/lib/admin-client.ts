'use client';

import axios, { type AxiosInstance } from 'axios';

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
  (res) => res.data,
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

export const adminApi = {
  stats: () => adminClient.get<any, any>('/admin/stats'),
  listLeads: (params?: { page?: number; limit?: number; status?: string }) =>
    adminClient.get<any, any>('/admin/leads', { params }),
  getLead: (id: string) => adminClient.get<any, any>(`/admin/leads/${id}`),
  updateLead: (id: string, body: { status?: string; notes?: string }) =>
    adminClient.patch<any, any>(`/admin/leads/${id}`, body),
};
