import Link from 'next/link';
import { notFound } from 'next/navigation';
import { unstable_setRequestLocale, getTranslations } from 'next-intl/server';
import { ArrowUpRight, ArrowLeft, Check } from 'lucide-react';
import { locales, type Locale } from '@/i18n';
import { getService, getServiceSlugs } from '@/lib/services-data';

export function generateStaticParams() {
  const slugs = getServiceSlugs();
  return locales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({
  params: { locale, slug },
}: {
  params: { locale: string; slug: string };
}) {
  const s = getService(slug, locale as Locale);
  if (!s) return {};
  return { title: s.title, description: s.summary };
}

export default async function ServiceDetailPage({
  params: { locale, slug },
}: {
  params: { locale: string; slug: string };
}) {
  unstable_setRequestLocale(locale);
  const s = getService(slug, locale as Locale);
  if (!s) notFound();

  const t = await getTranslations('service_detail');

  return (
    <article>
      <section className="container-wide pt-32 pb-12 md:pt-44">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-[14px] text-ink-muted transition-colors hover:text-flame"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
          {t('overview')}
        </Link>

        <div className="mt-10 flex flex-col gap-6">
          <h1 className="font-serif text-display text-ink-paper text-balance">{s.title}</h1>
          <p className="max-w-2xl text-[20px] leading-relaxed text-ink-muted text-pretty">
            {s.summary}
          </p>
        </div>
      </section>

      {/* Meta */}
      <section className="container-wide pb-16">
        <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-2">
          <div className="flex flex-col gap-2 bg-bg-card p-8">
            <dt className="text-eyebrow uppercase text-ink-dim">{t('price_from')}</dt>
            <dd className="font-serif text-[44px] leading-none text-flame">{s.priceFrom}</dd>
          </div>
          <div className="flex flex-col gap-2 bg-bg-card p-8">
            <dt className="text-eyebrow uppercase text-ink-dim">{t('duration')}</dt>
            <dd className="font-serif text-[44px] leading-none italic text-ink-paper">
              {s.duration}
            </dd>
          </div>
        </dl>
      </section>

      {/* Overview */}
      <section className="container-wide pb-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <span className="eyebrow">
              <span className="mr-2 inline-block h-px w-6 align-middle bg-flame" />
              {t('overview')}
            </span>
          </div>
          <p className="md:col-span-8 text-[19px] leading-relaxed text-ink-muted text-pretty">
            {s.overview}
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="container-wide pb-20">
        <h2 className="mb-10 font-serif text-h2 text-ink-paper">{t('features_title')}</h2>
        <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-2">
          {s.features.map((f) => (
            <li key={f} className="flex items-start gap-4 bg-bg-card p-7">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-flame/10 text-flame">
                <Check className="h-4 w-4" strokeWidth={2} />
              </span>
              <span className="text-[16px] text-ink-paper">{f}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Tech */}
      <section className="container-wide pb-24">
        <h2 className="mb-6 font-serif text-h3 text-ink-paper">{t('tech_title')}</h2>
        <div className="flex flex-wrap gap-2">
          {s.tech.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-line bg-bg-card px-4 py-2 font-mono text-[13px] text-ink-base"
            >
              {tag}
            </span>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container-wide pb-32">
        <div className="rounded-3xl border border-line bg-bg-raised p-10 md:p-16 text-center">
          <h2 className="font-serif text-h1 text-ink-paper">{s.title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-[18px] text-ink-muted">{s.summary}</p>
          <Link href="/contact" className="btn-flame group mt-8 inline-flex">
            {t('cta')}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </section>
    </article>
  );
}
