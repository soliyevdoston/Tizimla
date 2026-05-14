export type Locale = 'uz' | 'ru' | 'en';

export type ApiResponse<T> = {
  success: true;
  data: T;
  meta?: { page?: number; limit?: number; total?: number; pages?: number };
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

export type Project = {
  id: string;
  slug: string;
  title: string;
  description: string;
  content: string;
  cover: string;
  images: string[];
  category: string;
  status: 'ACTIVE' | 'COMPLETED' | 'ARCHIVED';
  year: number;
  techStack: string[];
  client: string | null;
  duration: string | null;
  featured: boolean;
};

export type Lead = {
  id: string;
  createdAt: string;
};
