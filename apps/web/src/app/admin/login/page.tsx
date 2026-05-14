'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowRight, AlertCircle, Lock } from 'lucide-react';
import { apiClient } from '@/lib/api-client';
import { cn } from '@/lib/utils';

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

type FormData = z.infer<typeof schema>;

export default function AdminLoginPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setError(null);
    try {
      const res = await apiClient.post<any, any>('/auth/login', data);
      // The transform interceptor returns `data`, so axios receives the unwrapped payload.
      const accessToken = res?.accessToken ?? res?.data?.accessToken;
      const refreshToken = res?.refreshToken ?? res?.data?.refreshToken;
      if (!accessToken) throw new Error('No token returned');
      localStorage.setItem('tz-admin-access', accessToken);
      localStorage.setItem('tz-admin-refresh', refreshToken ?? '');
      router.push('/admin');
    } catch (err: any) {
      setError(err?.message ?? 'Login failed');
    }
  };

  const inputCls = (bad: boolean) =>
    cn(
      'w-full rounded-2xl border bg-bg-card px-4 py-3.5 text-[15px] text-ink-paper placeholder:text-ink-dim transition-colors focus:outline-none',
      bad ? 'border-error focus:border-error' : 'border-line hover:border-line-strong focus:border-flame',
    );

  return (
    <div className="mx-auto flex min-h-[calc(100vh-64px)] max-w-md flex-col justify-center">
      <div className="rounded-3xl border border-line bg-bg-raised p-10 shadow-card">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-flame/10 text-flame">
          <Lock className="h-5 w-5" strokeWidth={1.5} />
        </span>
        <h1 className="mt-6 font-serif text-h2 text-ink-paper">Admin login</h1>
        <p className="mt-2 text-[14px] text-ink-muted">Tizimla boshqaruv paneli.</p>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-8 flex flex-col gap-4">
          <label className="flex flex-col gap-2">
            <span className="text-[12px] uppercase tracking-wider text-ink-dim">Email</span>
            <input
              type="email"
              autoComplete="email"
              {...register('email')}
              className={inputCls(!!errors.email)}
              placeholder="admin@tizimla.uz"
            />
            {errors.email && (
              <span className="text-[12px] text-error">{errors.email.message}</span>
            )}
          </label>

          <label className="flex flex-col gap-2">
            <span className="text-[12px] uppercase tracking-wider text-ink-dim">Parol</span>
            <input
              type="password"
              autoComplete="current-password"
              {...register('password')}
              className={inputCls(!!errors.password)}
              placeholder="••••••••"
            />
            {errors.password && (
              <span className="text-[12px] text-error">{errors.password.message}</span>
            )}
          </label>

          {error && (
            <div className="flex items-center gap-3 rounded-2xl border border-error/40 bg-error/10 p-4 text-[13px] text-error">
              <AlertCircle className="h-4 w-4 shrink-0" strokeWidth={1.5} />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-flame group mt-4 disabled:opacity-60"
          >
            {isSubmitting ? 'Logging in...' : 'Log in'}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </form>
      </div>
    </div>
  );
}
