import Link from 'next/link';
import Image from 'next/image';
import { unstable_setRequestLocale, getTranslations } from 'next-intl/server';
import { ArrowUpRight } from 'lucide-react';
import { projectsApi } from '@/lib/api-client';
import { getProjects } from '@/lib/projects-data';
import type { Locale } from '@/i18n';

const PALETTES = [
  'from-flame/30 via-flame/10 to-transparent',
  'from-sea/30 via-sea/10 to-transparent',
  'from-flame-light/20 via-flame-deep/10 to-transparent',
  'from-ink-base/15 via-ink-dim/10 to-transparent',
];

interface ApiProject {
  id: string;
  slug: string;
  title: string;
  description: string;
  cover: string;
  category: string;
  year: number;
  techStack: string[];
  featured: boolean;
}

interface ApiResponse {
  items: ApiProject[];
  meta: { total: number };
}

async function getProjectList(locale: string) {
  try {
    const res = await projectsApi.list({ locale, page: 1 }) as unknown as ApiResponse;
    const items = res?.items ?? [];
    if (items.length > 0) {
      return items.map((p, i) => ({
        slug: p.slug,
        title: p.title,
        category: p.category,
        year: String(p.year),
        summary: p.description,
        tech: p.techStack,
        cover: p.cover,
        palette: PALETTES[i % PALETTES.length]!,
        fromApi: true,
      }));
    }
  } catch {
    // fall through to local data
  }
  return getProjects(locale as Locale).map((p, i) => ({
    ...p,
    cover: '',
    palette: p.palette ?? PALETTES[i % PALETTES.length]!,
    fromApi: false,
  }));
}

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  const t = await getTranslations({ locale, namespace: 'projects' });
  return { title: t('title'), description: t('subtitle') };
}

export default async function WorkPage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  const t = await getTranslations('projects');
  const projects = await getProjectList(locale);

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

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((p) => (
          <Link
            key={p.slug}
            href={`/${locale}/work/${p.slug}`}
            className="group block overflow-hidden rounded-3xl border border-line bg-bg-card transition-all duration-500 hover:-translate-y-1.5 hover:border-flame/40 hover:shadow-card-hover"
          >
            <div className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${p.palette}`}>
              {p.cover && p.cover !== '/images/projects/placeholder.jpg' ? (
                <Image
                  src={p.cover}
                  alt={p.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="absolute inset-0 grid-bg opacity-40" />
              )}
              <div className="absolute inset-0 flex items-end justify-between p-8">
                <span className="font-serif italic text-[clamp(32px,5vw,56px)] leading-none text-ink-paper drop-shadow">
                  {p.title}
                </span>
                <ArrowUpRight
                  className="h-7 w-7 text-ink-paper transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                  strokeWidth={1.5}
                />
              </div>
              <div className="absolute left-8 top-8 flex items-center gap-3 text-[11px] uppercase tracking-wider text-ink-paper/80">
                <span className="h-1.5 w-1.5 rounded-full bg-flame" />
                <span>{p.category}</span>
                <span className="opacity-50">·</span>
                <span>{p.year}</span>
              </div>
            </div>
            <div className="border-t border-line p-8">
              <p className="text-[16px] leading-relaxed text-ink-muted text-pretty">{p.summary}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {p.tech.slice(0, 4).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-line-subtle bg-bg px-3 py-1 font-mono text-[11px] text-ink-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
