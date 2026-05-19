import { getTranslations } from 'next-intl/server';

type Props = {
  locale: string;
  namespace: 'privacy' | 'terms';
  sections: string[];
  effectiveDate: string;
};

export default async function LegalPage({ locale, namespace, sections, effectiveDate }: Props) {
  const t = await getTranslations({ locale, namespace });

  return (
    <article className="container-tight pt-32 pb-28 md:pt-44 md:pb-40">
      <div className="mb-12 max-w-2xl">
        <p className="font-mono text-[11px] uppercase tracking-widest text-ink-dim">
          {t('updated')}: {effectiveDate}
        </p>
        <h1 className="mt-4 font-serif text-display text-ink-paper text-balance">
          {t('title')}
        </h1>
        <p className="mt-6 text-[17px] text-ink-muted leading-relaxed text-pretty">
          {t('intro')}
        </p>
      </div>

      <div className="max-w-2xl space-y-10">
        {sections.map((key, i) => (
          <section key={key} className="border-t border-line pt-8">
            <div className="flex items-baseline gap-4 mb-3">
              <span className="font-mono text-[12px] text-flame tabular-nums">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h2 className="font-serif text-h3 italic text-ink-paper">
                {t(`sections.${key}.title` as Parameters<typeof t>[0])}
              </h2>
            </div>
            <p className="ml-10 text-[15px] text-ink-base leading-relaxed text-pretty">
              {t(`sections.${key}.body` as Parameters<typeof t>[0])}
            </p>
          </section>
        ))}
      </div>
    </article>
  );
}
