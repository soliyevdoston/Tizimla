'use client';

import { useEffect } from 'react';
import * as Sentry from '@sentry/nextjs';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <section className="container-tight flex min-h-[80vh] flex-col items-center justify-center pb-28 text-center">
      <span className="eyebrow mb-8 block text-center">
        <span className="mr-2 inline-block h-px w-6 align-middle bg-flame" />
        Xato
      </span>

      <h1 className="font-serif text-display italic text-ink-paper leading-[0.95]">
        Nimadir<br />xato ketdi.
      </h1>

      <p className="mt-8 max-w-md text-[18px] text-ink-muted">
        Kutilmagan xato yuz berdi. Qayta urinib ko'ring yoki sahifani yangilang.
      </p>

      {error.digest && (
        <p className="mt-4 font-mono text-[12px] text-ink-dim">
          ref: {error.digest}
        </p>
      )}

      <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row">
        <button type="button" onClick={reset} className="btn-flame">
          Qayta urinish
        </button>
        <a href="/" className="btn-ghost">
          Bosh sahifaga
        </a>
      </div>
    </section>
  );
}
