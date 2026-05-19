import { Suspense } from 'react';
import { unstable_setRequestLocale } from 'next-intl/server';
import UnsubscribeClient from './_components/UnsubscribeClient';

export default function UnsubscribePage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  unstable_setRequestLocale(locale);
  return (
    <section className="container-tight pt-32 pb-28 md:pt-44 md:pb-40 flex flex-col items-center text-center">
      <Suspense fallback={<p className="text-ink-muted">...</p>}>
        <UnsubscribeClient />
      </Suspense>
    </section>
  );
}
