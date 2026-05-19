'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useLocale } from 'next-intl';
import Link from 'next/link';
import { CheckCircle2, XCircle, Loader2 } from 'lucide-react';
import { apiClient } from '@/lib/api-client';

const COPY = {
  uz: {
    loading: 'Obunadan chiqarilmoqda...',
    success: 'Obunadan chiqarildingiz',
    successSub: 'Endi sizga xat yubormaymiz.',
    error: 'Email topilmadi yoki yaroqsiz.',
    back: 'Bosh sahifaga',
  },
  ru: {
    loading: 'Отписка...',
    success: 'Вы отписаны',
    successSub: 'Мы больше не будем писать.',
    error: 'Email не найден или недействителен.',
    back: 'На главную',
  },
  en: {
    loading: 'Unsubscribing...',
    success: 'You\'ve been unsubscribed',
    successSub: 'We won\'t email you anymore.',
    error: 'Email not found or invalid.',
    back: 'Go home',
  },
} as const;

export default function UnsubscribeClient() {
  const searchParams = useSearchParams();
  const locale = useLocale() as keyof typeof COPY;
  const copy = COPY[locale] ?? COPY.uz;
  const email = searchParams.get('email');
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');

  useEffect(() => {
    if (!email) {
      setStatus('error');
      return;
    }
    apiClient
      .delete(`/newsletter/unsubscribe?email=${encodeURIComponent(email)}`)
      .then(() => setStatus('success'))
      .catch(() => setStatus('error'));
  }, [email]);

  return (
    <div className="flex flex-col items-center gap-6 max-w-md">
      {status === 'loading' && (
        <>
          <Loader2 className="h-12 w-12 animate-spin text-ink-dim" />
          <p className="text-[18px] text-ink-muted">{copy.loading}</p>
        </>
      )}
      {status === 'success' && (
        <>
          <CheckCircle2 className="h-16 w-16 text-flame" />
          <h1 className="font-serif text-h1 italic text-ink-paper">{copy.success}</h1>
          <p className="text-[16px] text-ink-muted">{copy.successSub}</p>
          <Link href={`/${locale}`} className="btn-flame mt-4">{copy.back}</Link>
        </>
      )}
      {status === 'error' && (
        <>
          <XCircle className="h-16 w-16 text-ink-dim" />
          <h1 className="font-serif text-h1 italic text-ink-paper">{copy.error}</h1>
          <Link href={`/${locale}`} className="btn-flame mt-4">{copy.back}</Link>
        </>
      )}
    </div>
  );
}
