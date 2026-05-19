'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useLocale } from 'next-intl';
import Link from 'next/link';
import { CheckCircle2, XCircle, Loader2 } from 'lucide-react';
import { newsletterApi } from '@/lib/api-client';

const COPY = {
  uz: {
    loading: 'Tasdiqlanmoqda...',
    success: 'Obuna tasdiqlandi!',
    successSub: 'Endi Tizimla yangiliklar ro\'yxatisiz.',
    error: 'Havola yaroqsiz yoki muddati o\'tgan.',
    back: 'Bosh sahifaga',
  },
  ru: {
    loading: 'Подтверждение...',
    success: 'Подписка подтверждена!',
    successSub: 'Вы теперь в рассылке Tizimla.',
    error: 'Ссылка недействительна или истекла.',
    back: 'На главную',
  },
  en: {
    loading: 'Confirming...',
    success: 'Subscription confirmed!',
    successSub: 'You\'re now on the Tizimla mailing list.',
    error: 'The link is invalid or expired.',
    back: 'Go home',
  },
} as const;

export default function NewsletterConfirmClient() {
  const searchParams = useSearchParams();
  const locale = useLocale() as keyof typeof COPY;
  const copy = COPY[locale] ?? COPY.uz;
  const token = searchParams.get('token');
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');

  useEffect(() => {
    if (!token) {
      setStatus('error');
      return;
    }
    newsletterApi
      .confirm(token)
      .then(() => setStatus('success'))
      .catch(() => setStatus('error'));
  }, [token]);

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
          <Link href={`/${locale}`} className="btn-flame mt-4">
            {copy.back}
          </Link>
        </>
      )}
      {status === 'error' && (
        <>
          <XCircle className="h-16 w-16 text-ink-dim" />
          <h1 className="font-serif text-h1 italic text-ink-paper">{copy.error}</h1>
          <Link href={`/${locale}`} className="btn-flame mt-4">
            {copy.back}
          </Link>
        </>
      )}
    </div>
  );
}
