// ─── Asosiy turlar ────────────────────────────────────────────────────────────

export type Locale = 'uz' | 'ru' | 'en';

export type ApiResponse<T> = {
  success: true;
  data: T;
  meta?: PaginationMeta;
};

export type ApiError = {
  success: false;
  error: {
    code: string;
    message: string;
    details?: string[];
    timestamp: string;
    path: string;
  };
};

export type PaginationMeta = {
  page?: number;
  limit?: number;
  total?: number;
  pages?: number;
};

export type PaginatedResult<T> = {
  items: T[];
  total: number;
  page: number;
  limit: number;
  pages: number;
};

// ─── Loyiha ───────────────────────────────────────────────────────────────────

export type ProjectStatus = 'ACTIVE' | 'COMPLETED' | 'ARCHIVED';

export type Project = {
  id: string;
  slug: string;
  title: string;
  description: string;
  content: string | null;
  cover: string | null;
  images: string[];
  category: string;
  status: ProjectStatus;
  year: number;
  techStack: string[];
  client: string | null;
  duration: string | null;
  featured: boolean;
  viewCount: number;
  published: boolean;
};

export type AdminProjectRow = {
  id: string;
  slug: string;
  title_uz: string;
  category: string;
  status: ProjectStatus;
  published: boolean;
  featured: boolean;
  viewCount: number;
  year: number;
};

// ─── Blog maqolasi ────────────────────────────────────────────────────────────

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  cover: string | null;
  category: string;
  tags: string[];
  author: string;
  readingTime: number;
  publishedAt: string;
};

export type BlogPostDetail = BlogPost & {
  content: string;
  viewCount: number;
  seoTitle: string | null;
  seoDescription: string | null;
};

export type AdminBlogRow = {
  id: string;
  slug: string;
  title_uz: string;
  category: string;
  published: boolean;
  viewCount: number;
  publishedAt: string | null;
  createdAt: string;
};

// ─── Xizmat ───────────────────────────────────────────────────────────────────

export type Service = {
  id: string;
  slug: string;
  icon: string;
  title: string;
  description: string | null;
  content: string | null;
  features: string[];
  priceFrom: number | null;
};

export type AdminServiceRow = {
  id: string;
  slug: string;
  icon: string;
  title_uz: string;
  priceFrom: number | null;
  order: number;
  published: boolean;
};

// ─── Mijoz fikri ──────────────────────────────────────────────────────────────

export type Testimonial = {
  id: string;
  name: string;
  position: string;
  company: string;
  content: string;
  rating: number;
  avatar: string | null;
  companyLogo: string | null;
};

export type AdminTestimonialRow = {
  id: string;
  name: string;
  position: string;
  company: string;
  rating: number;
  published: boolean;
  order: number;
};

// ─── Savol-javob ──────────────────────────────────────────────────────────────

export type Faq = {
  id: string;
  question: string;
  answer: string;
  category: string | null;
};

export type AdminFaqRow = {
  id: string;
  question_uz: string;
  category: string | null;
  published: boolean;
  order: number;
};

// ─── Mijoz so'rovi (Lead) ─────────────────────────────────────────────────────

export type LeadSource =
  | 'CONTACT_FORM'
  | 'CHAT'
  | 'BOT'
  | 'FOOTER'
  | 'OTHER';

export type LeadStatus =
  | 'NEW'
  | 'IN_PROGRESS'
  | 'CLOSED_WON'
  | 'CLOSED_LOST';

export type Lead = {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  company: string | null;
  projectType: string | null;
  message: string | null;
  budget: string | null;
  notes: string | null;
  source: LeadSource;
  status: LeadStatus;
  ipAddress: string | null;
  userAgent: string | null;
  createdAt: string;
  updatedAt: string;
  isDuplicate?: boolean;
  duplicateCount?: number;
};

export type LeadSummary = {
  id: string;
  createdAt: string;
};

export type LeadEventType = 'CREATED' | 'STATUS_CHANGED' | 'NOTE_ADDED' | 'CONTACTED';

export type LeadEvent = {
  id: string;
  leadId: string;
  type: LeadEventType;
  fromValue: string | null;
  toValue: string | null;
  note: string | null;
  actorId: string | null;
  createdAt: string;
};

// ─── Suhbat ───────────────────────────────────────────────────────────────────

export type ChatMessage = {
  role: 'user' | 'assistant';
  content: string;
};

export type ChatSession = {
  id: string;
  locale: Locale;
  messages: ChatMessage[];
  lead: Lead | null;
  createdAt: string;
  updatedAt: string;
};

export type AdminChatRow = {
  id: string;
  locale: Locale;
  messageCount: number;
  lead: { name: string; phone: string } | null;
  createdAt: string;
};

// ─── Admin statistikasi ───────────────────────────────────────────────────────

export type AdminStats = {
  totals: {
    leads: number;
    projects: number;
    services: number;
    chatSessions: number;
    blogPosts: number;
    subscribers: number;
  };
  leadsLast30: number;
  leadsByStatus: Record<string, number>;
  leadsBySource: Record<string, number>;
};

// ─── Autentifikatsiya ─────────────────────────────────────────────────────────

export type AuthTokens = {
  accessToken: string;
};
