'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { z } from 'zod';
import { ArrowRight, Check, AlertCircle } from 'lucide-react';
import { contactApi } from '@/lib/api-client';
import { track } from '@/lib/track';
import { cn } from '@/lib/utils';

const schema = z.object({
  name: z.string().min(2, 'min 2'),
  email: z.string().email(),
  phone: z.string().regex(/^\+998\d{9}$/, '+998XXXXXXXXX'),
  company: z.string().optional(),
  projectType: z.enum(['web', 'mobile', 'erp', 'restaurant', 'shop', 'school', 'other']),
  budget: z.enum(['<1k', '1k-5k', '5k-10k', '10k+', 'unknown']),
  message: z.string().min(20).max(4000),
  consent: z.literal(true),
});

type FormData = z.infer<typeof schema>;

export function ContactForm() {
  const t = useTranslations('contact.form');
  const [state, setState] = useState<'idle' | 'success' | 'error'>('idle');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { projectType: 'web', budget: 'unknown', consent: true as unknown as true },
  });

  const onSubmit = async (data: FormData) => {
    try {
      await contactApi.submit(data);
      setState('success');
      track('Lead Submitted', {
        projectType: data.projectType ?? 'unknown',
        budget: data.budget ?? 'unknown',
      });
      reset();
    } catch {
      setState('error');
    }
  };

  const inputCls = (hasError: boolean) =>
    cn(
      'w-full rounded-2xl border bg-bg-card px-4 py-3.5 text-[15px] text-ink-paper placeholder:text-ink-dim transition-colors focus:outline-none',
      hasError
        ? 'border-error focus:border-error'
        : 'border-line hover:border-line-strong focus:border-flame',
    );

  if (state === 'success') {
    return (
      <div className="flex flex-col items-start gap-5 rounded-3xl border border-flame/30 bg-flame/5 p-10">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-flame text-bg">
          <Check className="h-6 w-6" strokeWidth={2} />
        </span>
        <h3 className="font-serif text-[32px] italic text-ink-paper">{t('success')}</h3>
        <button
          type="button"
          onClick={() => setState('idle')}
          className="text-[14px] text-flame hover:underline"
        >
          ← Yangi xabar
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <Field label={t('name') + ' *'} error={errors.name?.message}>
          <input {...register('name')} className={inputCls(!!errors.name)} placeholder="Sardor Karim" />
        </Field>
        <Field label={t('email') + ' *'} error={errors.email?.message}>
          <input type="email" {...register('email')} className={inputCls(!!errors.email)} placeholder="you@example.com" />
        </Field>
        <Field label={t('phone') + ' *'} error={errors.phone?.message}>
          <input {...register('phone')} className={inputCls(!!errors.phone)} placeholder="+998901234567" />
        </Field>
        <Field label={t('company')} error={undefined}>
          <input {...register('company')} className={inputCls(false)} placeholder="—" />
        </Field>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <Field label={t('projectType') + ' *'} error={errors.projectType?.message}>
          <select {...register('projectType')} className={inputCls(!!errors.projectType)}>
            <option value="web">Veb-sayt</option>
            <option value="mobile">Mobil ilova</option>
            <option value="restaurant">Restoran/Oshxona</option>
            <option value="shop">Do'kon</option>
            <option value="school">Ta'lim</option>
            <option value="erp">ERP / CRM</option>
            <option value="other">Boshqa</option>
          </select>
        </Field>
        <Field label={t('budget') + ' *'} error={errors.budget?.message}>
          <select {...register('budget')} className={inputCls(!!errors.budget)}>
            <option value="unknown">Bilmayman</option>
            <option value="<1k">&lt; $1,000</option>
            <option value="1k-5k">$1,000 – $5,000</option>
            <option value="5k-10k">$5,000 – $10,000</option>
            <option value="10k+">$10,000+</option>
          </select>
        </Field>
      </div>

      <Field label={t('message') + ' *'} error={errors.message?.message}>
        <textarea
          {...register('message')}
          rows={6}
          className={cn(inputCls(!!errors.message), 'resize-none')}
          placeholder="Loyiha haqida qisqacha..."
        />
      </Field>

      <label className="flex cursor-pointer items-start gap-3 text-[14px] text-ink-muted">
        <input
          type="checkbox"
          {...register('consent')}
          className="mt-1 h-4 w-4 cursor-pointer accent-flame"
        />
        <span>{t('consent')}</span>
      </label>

      {state === 'error' && (
        <div className="flex items-center gap-3 rounded-2xl border border-error/40 bg-error/10 p-4 text-[14px] text-error">
          <AlertCircle className="h-5 w-5" strokeWidth={1.5} />
          <span>{t('error')}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-flame group mt-4 self-start disabled:opacity-60"
      >
        <span>{isSubmitting ? t('submitting') : t('submit')}</span>
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </button>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-[12px] uppercase tracking-wider text-ink-dim">{label}</span>
      {children}
      {error && <span className="text-[12px] text-error">{error}</span>}
    </label>
  );
}
