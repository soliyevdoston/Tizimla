import Link from 'next/link';
import { unstable_setRequestLocale, getTranslations } from 'next-intl/server';
import {
  ArrowUpRight, ChefHat, ShoppingBag, GraduationCap,
  Smartphone, Globe, Settings2, Wrench,
} from 'lucide-react';
import type { Locale } from '@/i18n';
import { getServices } from '@/lib/services-data';
import { apiClient } from '@/lib/api-client';

const ICON_MAP: Record<string, React.ElementType> = {
  restaurant: ChefHat,
  shop: ShoppingBag,
  school: GraduationCap,
  mobile: Smartphone,
  web: Globe,
  erp: Settings2,
};

interface ApiService {
  slug: string;
  icon: string;
  title: string;
  description: string;
  features: string[];
  priceFrom: number | null;
}

async function getServiceList(locale: string) {
  try {
    const items = await apiClient.get<unknown, ApiService[]>('/services', { params: { locale } });
    if (Array.isArray(items) && items.length > 0) {
      return items.map((s) => ({
        slug: s.slug,
        icon: s.icon,
        title: s.title,
        summary: s.description,
        tech: (s.features as string[]).slice(0, 4),
        fromApi: true,
      }));
    }
  } catch {
    // lokal ma'lumotlarga o'tish
  }
  return getServices(locale as Locale).map((s) => ({
    slug: s.slug,
    icon: s.icon,
    title: s.title,
    summary: s.summary,
    tech: s.tech.slice(0, 4),
    fromApi: false,
  }));
}

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  const t = await getTranslations({ locale, namespace: 'services' });
  return { title: t('title') };
}

export default async function ServicesPage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  const t = await getTranslations('services');
  const services = await getServiceList(locale);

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
          const Icon = ICON_MAP[s.icon] ?? Wrench;
          return (
            <Link
              key={s.slug}
              href={`/${locale}/services/${s.slug}`}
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
                <p className="mt-3 max-w-md text-[15px] leading-relaxed text-ink-muted text-pretty">{s.summary}</p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {s.tech.map((tag) => (
                  <span key={tag} className="rounded-full border border-line-subtle bg-bg px-3 py-1 font-mono text-[11px] text-ink-muted">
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
