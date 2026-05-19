import { z } from 'zod';

// ─── Aloqa / Mijoz so'rovi ────────────────────────────────────────────────────

export const contactSchema = z.object({
  name: z.string().min(2, 'Ism kamida 2 ta belgidan iborat bo\'lishi kerak').max(100),
  email: z.string().email('Noto\'g\'ri email').optional().or(z.literal('')),
  phone: z.string().min(7, 'Telefon raqam juda qisqa').max(20),
  company: z.string().max(100).optional(),
  projectType: z.string().max(100).optional(),
  budget: z.string().max(50).optional(),
  message: z.string().min(10, 'Xabar kamida 10 ta belgi').max(2000),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

// ─── Yangiliklar ro'yxati ─────────────────────────────────────────────────────

export const newsletterSchema = z.object({
  email: z.string().email('Noto\'g\'ri email manzil'),
  locale: z.enum(['uz', 'ru', 'en']).default('uz'),
});

export type NewsletterFormValues = z.infer<typeof newsletterSchema>;

// ─── Tizimga kirish ───────────────────────────────────────────────────────────

export const loginSchema = z.object({
  username: z.string().min(1, 'Username majburiy'),
  password: z.string().min(6, 'Parol kamida 6 ta belgi'),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

// ─── Blog maqolasi (admin) ────────────────────────────────────────────────────

export const blogPostSchema = z.object({
  slug: z
    .string()
    .min(2)
    .max(120)
    .regex(/^[a-z0-9-]+$/, 'Faqat kichik harf, raqam va defis'),
  title_uz: z.string().min(4).max(200),
  title_ru: z.string().max(200).optional(),
  title_en: z.string().max(200).optional(),
  excerpt_uz: z.string().max(500).optional(),
  excerpt_ru: z.string().max(500).optional(),
  excerpt_en: z.string().max(500).optional(),
  content_uz: z.string().min(20),
  content_ru: z.string().optional(),
  content_en: z.string().optional(),
  cover: z.string().url('Noto\'g\'ri URL').optional().or(z.literal('')),
  category: z.enum(['insights', 'case-study', 'tech', 'news']),
  tags: z.array(z.string()).default([]),
  author: z.string().min(2).max(100).default('Tizimla jamoasi'),
  readingTime: z.number().int().min(1).max(120).default(5),
  published: z.boolean().default(false),
});

export type BlogPostFormValues = z.infer<typeof blogPostSchema>;

// ─── Loyiha (admin) ───────────────────────────────────────────────────────────

export const projectSchema = z.object({
  slug: z
    .string()
    .min(2)
    .max(120)
    .regex(/^[a-z0-9-]+$/, 'Faqat kichik harf, raqam va defis'),
  title_uz: z.string().min(4).max(200),
  title_ru: z.string().max(200).optional(),
  title_en: z.string().max(200).optional(),
  description_uz: z.string().min(10).max(1000),
  description_ru: z.string().max(1000).optional(),
  description_en: z.string().max(1000).optional(),
  content_uz: z.string().optional(),
  content_ru: z.string().optional(),
  content_en: z.string().optional(),
  category: z.string().min(1).max(50),
  cover: z.string().url().optional().or(z.literal('')),
  techStack: z.array(z.string()).default([]),
  year: z.number().int().min(2000).max(2100),
  featured: z.boolean().default(false),
  published: z.boolean().default(false),
  status: z.enum(['ACTIVE', 'COMPLETED', 'ARCHIVED']).default('COMPLETED'),
});

export type ProjectFormValues = z.infer<typeof projectSchema>;

// ─── Suhbat xabari ────────────────────────────────────────────────────────────

export const chatMessageSchema = z.object({
  sessionId: z.string().min(1),
  message: z.string().min(1).max(2000),
  locale: z.enum(['uz', 'ru', 'en']).default('uz'),
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string(),
      }),
    )
    .default([]),
});

export type ChatMessageValues = z.infer<typeof chatMessageSchema>;
