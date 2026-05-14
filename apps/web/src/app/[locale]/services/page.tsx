import Link from 'next/link';
import { unstable_setRequestLocale, getTranslations } from 'next-intl/server';
import { ArrowUpRight, ChefHat, ShoppingBag, GraduationCap, Smartphone, Globe, Settings2 } from 'lucide-react';
import { type Locale } from '@/i18n';
import { getServices } from '@/lib/services-data';

const iconMap = {
  restaurant: ChefHat,
  shop: ShoppingBag,
  school: GraduationCap,
  mobile: Smartphone,
  web: Globe,
  erp: Settings2,
} as const;

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  const t = await getTranslations({ locale, namespace: 'services' });
  return { title: t('title') };
}

export default async function ServicesPage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  const t = await getTranslations('services');
  const services = getServices(locale as Locale);

  return (
    <section className="container-wide pt-32 pb-28 md:pt-44 md:pb-40">
      <div className="mb-16 max-w-3xl">
        <span className="eyebrow mb-6 block">
          <span className="mr-2 inline-block h-px w-6 align-middle bg-flame" />
          {t('eyebrow')}
        </span>
        <h1 className="font-serif text-display text-ink-paper text-balance">{t('title')}</h1>
        <p className="mt-6 text-[18px] text-ink-muted text-pretty">{t('subtitle')}</p>
      </div>

      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-2">
        {services.map((s) => {
          const Icon = iconMap[s.icon];
          return (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="group relative flex flex-col gap-6 bg-bg-card p-8 transition-colors hover:bg-bg-elevated md:p-12"
            >
              <div className="flex items-start justify-between">
                <span className="grid h-14 w-14 place-items-center rounded-full border border-line-subtle bg-bg text-flame">
                  <Icon className="h-6 w-6" strokeWidth={1.5} />
                </span>
                <ArrowUpRight
                  className="h-6 w-6 text-ink-dim transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-flame"
                  strokeWidth={1.5}
                />
              </div>
              <div>
                <h3 className="font-serif text-[32px] leading-tight text-ink-paper">{s.title}</h3>
                <p className="mt-3 max-w-md text-[15px] leading-relaxed text-ink-muted text-pretty">
                  {s.summary}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {s.tech.slice(0, 4).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-line-subtle bg-bg px-3 py-1 font-mono text-[11px] text-ink-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
