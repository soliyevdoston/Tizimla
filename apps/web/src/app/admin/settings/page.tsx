'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Lock, Loader2, KeyRound } from 'lucide-react';
import { toast } from 'sonner';
import { authApi } from '@/lib/admin-client';
import { cn } from '@/lib/utils';

const schema = z
  .object({
    currentPassword: z.string().min(1, 'Joriy parol majburiy'),
    newPassword: z.string().min(8, "Yangi parol kamida 8 ta belgi"),
    confirmPassword: z.string(),
  })
  .refine((d) => d.newPassword === d.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Parollar mos kelmadi',
  });

type FormData = z.infer<typeof schema>;

export default function AdminSettingsPage() {
  const router = useRouter();
  const [showSuccess, setShowSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    try {
      await authApi.changePassword({
        currentPassword: data.currentPassword,
        newPassword: data.newPassword,
      });
      toast.success("Parol muvaffaqiyatli o'zgartirildi");
      setShowSuccess(true);
      reset();
      // Yangi token kerak — qayta kirish uchun login sahifasiga olib o'tamiz
      setTimeout(() => {
        localStorage.removeItem('tz-admin-access');
        localStorage.removeItem('tz-admin-refresh');
        router.push('/admin/login');
      }, 2000);
    } catch (err) {
      const message = (err as { message?: string })?.message ?? "Parolni o'zgartirib bo'lmadi";
      toast.error(message);
    }
  };

  const inputCls = (bad: boolean) =>
    cn(
      'admin-input',
      bad && 'border-error focus:border-error',
    );

  return (
    <div className="mx-auto max-w-xl">
      <header className="mb-8">
        <h1 className="font-serif text-h1 text-ink-paper">Sozlamalar</h1>
        <p className="mt-2 text-[15px] text-ink-muted">Hisob va xavfsizlik.</p>
      </header>

      <section className="rounded-3xl border border-line bg-bg-card p-8">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-full bg-flame/10 p-2.5">
            <KeyRound className="h-4 w-4 text-flame" />
          </div>
          <div>
            <h2 className="font-serif text-h3 italic text-ink-paper">Parolni o'zgartirish</h2>
            <p className="mt-0.5 text-[13px] text-ink-muted">
              Kamida 8 ta belgidan iborat kuchli parol tanlang.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-[12px] text-ink-muted">Joriy parol</label>
            <input
              type="password"
              autoComplete="current-password"
              {...register('currentPassword')}
              className={inputCls(!!errors.currentPassword)}
            />
            {errors.currentPassword && (
              <p className="mt-1 text-[12px] text-error">{errors.currentPassword.message}</p>
            )}
          </div>

          <div>
            <label className="mb-1.5 block text-[12px] text-ink-muted">Yangi parol</label>
            <input
              type="password"
              autoComplete="new-password"
              {...register('newPassword')}
              className={inputCls(!!errors.newPassword)}
            />
            {errors.newPassword && (
              <p className="mt-1 text-[12px] text-error">{errors.newPassword.message}</p>
            )}
          </div>

          <div>
            <label className="mb-1.5 block text-[12px] text-ink-muted">Yangi parolni tasdiqlash</label>
            <input
              type="password"
              autoComplete="new-password"
              {...register('confirmPassword')}
              className={inputCls(!!errors.confirmPassword)}
            />
            {errors.confirmPassword && (
              <p className="mt-1 text-[12px] text-error">{errors.confirmPassword.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting || showSuccess}
            className="btn-flame mt-2 flex items-center gap-2 text-sm disabled:opacity-60"
          >
            {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />}
            {showSuccess ? "Saqlandi — qayta yo'naltirilmoqda..." : "Parolni o'zgartirish"}
          </button>
        </form>
      </section>
    </div>
  );
}
