'use client';

import { useState } from 'react';
import { useLocale } from 'next-intl';
import { ArrowRight, Loader2, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import { newsletterApi } from '@/lib/api-client';
import { track } from '@/lib/track';
import type { Locale } from '@tizimla/types';

const COPY: Record<Locale, { eyebrow: string; title: string; subtitle: string; placeholder: string; cta: string; success: string; error: string }> = {
  uz: {
    eyebrow: 'YANGILIKLAR',
    title: 'Xabardor bo\'ling',
    subtitle: 'Yangi maqolalar, amaliy keyslar va texnik tahlillar — to\'g\'ridan-to\'g\'ri pochtangizga.',
    placeholder: 'email@example.com',
    cta: 'Obuna bo\'lish',
    success: 'Rahmat! Emailingizni tasdiqlang.',
    error: 'Xato yuz berdi. Qaytadan urinib ko\'ring.',
  },
  ru: {
    eyebrow: 'НОВОСТИ',
    title: 'Будьте в курсе',
    subtitle: 'Новые статьи, практические кейсы и технические разборы — прямо на почту.',
    placeholder: 'email@example.com',
    cta: 'Подписаться',
    success: 'Спасибо! Подтвердите email.',
    error: 'Произошла ошибка. Попробуйте снова.',
  },
  en: {
    eyebrow: 'NEWSLETTER',
    title: 'Stay in the loop',
    subtitle: 'New posts, case studies and technical breakdowns — straight to your inbox.',
    placeholder: 'email@example.com',
    cta: 'Subscribe',
    success: 'Thank you! Please confirm your email.',
    error: 'Something went wrong. Please try again.',
  },
};

export default function NewsletterSignup() {
  const locale = useLocale() as Locale;
  const copy = COPY[locale] ?? COPY.uz;
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus('loading');
    try {
      await newsletterApi.subscribe(email, locale);
      setStatus('success');
      track('Newsletter Subscribed', { locale });
      toast.success(copy.success);
    } catch (err) {
      setStatus('error');
      const message = (err as { message?: string })?.message ?? copy.error;
      toast.error(message);
    }
  };

  return (
    <section className="rounded-3xl border border-line bg-bg-raised px-8 py-10 md:px-12">
      <p className="mb-3 font-mono text-[11px] tracking-widest text-flame">{copy.eyebrow}</p>
      <h2 className="font-serif text-h2 italic text-ink-paper">{copy.title}</h2>
      <p className="mt-3 max-w-md text-[15px] text-ink-muted leading-relaxed">{copy.subtitle}</p>

      {status === 'success' ? (
        <div className="mt-8 flex items-center gap-3 text-[15px] text-ink-paper">
          <CheckCircle2 className="h-5 w-5 text-flame flex-shrink-0" />
          {copy.success}
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-8 flex max-w-md gap-2">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={copy.placeholder}
            className="flex-1 rounded-full border border-line bg-bg-elevated px-5 py-3 text-[14px] text-ink-paper placeholder:text-ink-dim outline-none focus:border-flame transition-colors"
          />
          <button
            type="submit"
            disabled={status === 'loading'}
            className="btn-flame flex items-center gap-2 text-sm disabled:opacity-60"
          >
            {status === 'loading' ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <ArrowRight className="h-4 w-4" />
            )}
            <span className="hidden sm:inline">{copy.cta}</span>
          </button>
        </form>
      )}

      {status === 'error' && (
        <p className="mt-3 text-[13px] text-red-400">{copy.error}</p>
      )}
    </section>
  );
}
