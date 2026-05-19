import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { unstable_setRequestLocale, getTranslations } from 'next-intl/server';
import { ArrowUpRight, ArrowLeft } from 'lucide-react';
import { locales, type Locale } from '@/i18n';
import { getProject, getProjects, getProjectSlugs } from '@/lib/projects-data';
import { projectsApi } from '@/lib/api-client';
import JsonLd from '@/components/seo/JsonLd';

const PALETTES = [
  'from-flame/30 via-flame/10 to-transparent',
  'from-sea/30 via-sea/10 to-transparent',
  'from-flame-light/20 via-flame-deep/10 to-transparent',
  'from-ink-base/15 via-ink-dim/10 to-transparent',
];

interface ApiProject {
  slug: string;
  title: string;
  description: string;
  content: string;
  cover: string;
  category: string;
  year: number;
  techStack: string[];
  client: string | null;
  duration: string | null;
  featured: boolean;
}

async function getApiProject(slug: string, locale: string): Promise<ApiProject | null> {
  try {
    return await projectsApi.get(slug, locale as 'uz' | 'ru' | 'en') as unknown as ApiProject;
  } catch {
    return null;
  }
}

async function getAllApiSlugs(): Promise<string[]> {
  try {
    const res = await projectsApi.list({ page: 1 }) as unknown as { items: { slug: string }[] };
    return res?.items?.map((p) => p.slug) ?? [];
  } catch {
    return [];
  }
}

export async function generateStaticParams() {
  const localSlugs = getProjectSlugs();
  let apiSlugs: string[] = [];
  try { apiSlugs = await getAllApiSlugs(); } catch { /* noop */ }
  const allSlugs = [...new Set([...localSlugs, ...apiSlugs])];
  return locales.flatMap((locale) => allSlugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({
  params: { locale, slug },
}: {
  params: { locale: string; slug: string };
}) {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'https://tizimla.uz';
  const local = getProject(slug, locale as Locale);
  if (local) {
    const ogImage = `${appUrl}/og?eyebrow=${encodeURIComponent(`WORK · ${local.category}`)}&title=${encodeURIComponent(local.title)}&subtitle=${encodeURIComponent(local.summary)}`;
    return {
      title: local.title,
      description: local.summary,
      openGraph: { title: local.title, description: local.summary, images: [ogImage] },
      twitter: { card: 'summary_large_image', title: local.title, description: local.summary, images: [ogImage] },
    };
  }
  const api = await getApiProject(slug, locale);
  if (!api) return {};
  const ogImage = api.cover
    ? api.cover
    : `${appUrl}/og?eyebrow=${encodeURIComponent(`WORK · ${api.category}`)}&title=${encodeURIComponent(api.title)}&subtitle=${encodeURIComponent(api.description)}`;
  return {
    title: api.title,
    description: api.description,
    openGraph: { title: api.title, description: api.description, images: [ogImage] },
    twitter: { card: 'summary_large_image', title: api.title, description: api.description, images: [ogImage] },
  };
}

export default async function ProjectDetailPage({
  params: { locale, slug },
}: {
  params: { locale: string; slug: string };
}) {
  unstable_setRequestLocale(locale);
  const t = await getTranslations('project_detail');

  const local = getProject(slug, locale as Locale);

  if (local) {
    // Rich local data path (existing projects with structured content)
    const all = getProjects(locale as Locale);
    const idx = all.findIndex((p) => p.slug === slug);
    const next = all[(idx + 1) % all.length] ?? all[0]!;

    const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'https://tizimla.uz';

    return (
      <article>
        <JsonLd data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Tizimla', item: appUrl },
            { '@type': 'ListItem', position: 2, name: 'Work', item: `${appUrl}/${locale}/work` },
            { '@type': 'ListItem', position: 3, name: local.title, item: `${appUrl}/${locale}/work/${slug}` },
          ],
        }} />
        <section className="container-wide pt-32 pb-12 md:pt-44">
          <Link href={`/${locale}/work`} className="inline-flex items-center gap-2 text-[14px] text-ink-muted transition-colors hover:text-flame">
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            {t('back')}
          </Link>
          <div className="mt-10 flex flex-col gap-6">
            <div className="flex items-center gap-3 text-[12px] uppercase tracking-wider text-ink-dim">
              <span className="h-1.5 w-1.5 rounded-full bg-flame" />
              <span>{local.category}</span>
              <span className="opacity-50">·</span>
              <span>{local.year}</span>
            </div>
            <h1 className="font-serif text-display text-ink-paper text-balance">{local.title}</h1>
            <p className="max-w-2xl text-[20px] leading-relaxed text-ink-muted text-pretty">{local.summary}</p>
          </div>
        </section>

        <section className="container-wide pb-16">
          <div className={`relative aspect-[16/9] overflow-hidden rounded-3xl border border-line bg-gradient-to-br ${local.palette}`}>
            <div className="absolute inset-0 grid-bg opacity-40" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-serif italic text-[clamp(80px,12vw,200px)] text-ink-paper">{local.title}</span>
            </div>
          </div>
        </section>

        <section className="container-wide pb-20">
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-4">
            <Meta label={t('client')} value={local.client} />
            <Meta label={t('year')} value={local.year} />
            <Meta label={t('duration')} value={local.duration} />
            <Meta label="Texnologiyalar" value={`${local.tech.length} ta`} />
          </dl>
        </section>

        <section className="container-wide pb-20">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
            <Section title={t('challenge')} body={local.challenge} />
            <Section title={t('solution')} body={local.solution} />
          </div>
        </section>

        <section className="container-wide pb-20">
          <h2 className="mb-10 font-serif text-h2 text-ink-paper">{t('result')}</h2>
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-3">
            {local.result.map((r) => (
              <div key={r.label} className="flex flex-col gap-3 bg-bg-card p-10">
                <span className="font-serif text-[clamp(48px,5vw,72px)] leading-none text-flame">{r.value}</span>
                <span className="text-eyebrow uppercase text-ink-dim">{r.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="container-wide pb-24">
          <h2 className="mb-6 font-serif text-h3 text-ink-paper">Texnologik stek</h2>
          <div className="flex flex-wrap gap-2">
            {local.tech.map((tech) => (
              <span key={tech} className="rounded-full border border-line bg-bg-card px-4 py-2 font-mono text-[13px] text-ink-base">{tech}</span>
            ))}
          </div>
        </section>

        <section className="container-wide pb-32">
          <div className="flex flex-col gap-12 rounded-3xl border border-line bg-bg-raised p-10 md:flex-row md:items-center md:justify-between md:p-16">
            <div>
              <span className="text-eyebrow uppercase text-ink-dim">{t('next')}</span>
              <Link href={`/${locale}/work/${next.slug}`} className="group mt-3 flex items-center gap-4 font-serif text-h2 text-ink-paper hover:text-flame">
                {next.title}
                <ArrowUpRight className="h-7 w-7 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" strokeWidth={1.5} />
              </Link>
            </div>
            <Link href={`/${locale}/contact`} className="btn-flame group">
              {t('cta')}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </section>
      </article>
    );
  }

  // API-only project path (projects added from admin, not in local data)
  const api = await getApiProject(slug, locale);
  if (!api) notFound();

  const palette = PALETTES[0]!;

  return (
    <article>
      <section className="container-wide pt-32 pb-12 md:pt-44">
        <Link href={`/${locale}/work`} className="inline-flex items-center gap-2 text-[14px] text-ink-muted transition-colors hover:text-flame">
          <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
          {t('back')}
        </Link>
        <div className="mt-10 flex flex-col gap-6">
          <div className="flex items-center gap-3 text-[12px] uppercase tracking-wider text-ink-dim">
            <span className="h-1.5 w-1.5 rounded-full bg-flame" />
            <span>{api.category}</span>
            <span className="opacity-50">·</span>
            <span>{api.year}</span>
          </div>
          <h1 className="font-serif text-display text-ink-paper text-balance">{api.title}</h1>
          <p className="max-w-2xl text-[20px] leading-relaxed text-ink-muted text-pretty">{api.description}</p>
        </div>
      </section>

      <section className="container-wide pb-16">
        <div className={`relative aspect-[16/9] overflow-hidden rounded-3xl border border-line bg-gradient-to-br ${palette}`}>
          {api.cover && api.cover !== '/images/projects/placeholder.jpg' ? (
            <Image src={api.cover} alt={api.title} fill className="object-cover" />
          ) : (
            <>
              <div className="absolute inset-0 grid-bg opacity-40" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-serif italic text-[clamp(60px,10vw,160px)] text-ink-paper">{api.title}</span>
              </div>
            </>
          )}
        </div>
      </section>

      {(api.client || api.duration) && (
        <section className="container-wide pb-20">
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-4">
            {api.client && <Meta label={t('client')} value={api.client} />}
            <Meta label={t('year')} value={String(api.year)} />
            {api.duration && <Meta label={t('duration')} value={api.duration} />}
            <Meta label="Texnologiyalar" value={`${api.techStack.length} ta`} />
          </dl>
        </section>
      )}

      {api.content && (
        <section className="container-wide pb-20">
          <div className="prose-editorial max-w-prose"
            dangerouslySetInnerHTML={{ __html: renderMarkdown(api.content) }}
          />
        </section>
      )}

      <section className="container-wide pb-24">
        <h2 className="mb-6 font-serif text-h3 text-ink-paper">Texnologik stek</h2>
        <div className="flex flex-wrap gap-2">
          {api.techStack.map((tech) => (
            <span key={tech} className="rounded-full border border-line bg-bg-card px-4 py-2 font-mono text-[13px] text-ink-base">{tech}</span>
          ))}
        </div>
      </section>

      <section className="container-wide pb-32">
        <div className="rounded-3xl border border-line bg-bg-raised p-10 md:p-16 text-center">
          <Link href={`/${locale}/contact`} className="btn-flame group inline-flex">
            {t('cta')}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </section>
    </article>
  );
}

function renderMarkdown(content: string) {
  return content
    .replace(/^## (.+)$/gm, '<h2 class="font-serif text-h2 italic text-ink-paper mt-12 mb-4">$1</h2>')
    .replace(/^### (.+)$/gm, '<h3 class="font-serif text-h3 italic text-ink-high mt-8 mb-3">$1</h3>')
    .replace(/\*\*(.+?)\*\*/g, '<strong class="text-ink-paper">$1</strong>')
    .replace(/\n\n/g, '</p><p class="text-ink-muted leading-relaxed text-[18px] my-4">');
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 bg-bg-card p-7">
      <dt className="text-eyebrow uppercase text-ink-dim">{label}</dt>
      <dd className="font-serif text-[22px] italic text-ink-paper">{value}</dd>
    </div>
  );
}

function Section({ title, body }: { title: string; body: string }) {
  return (
    <div className="flex flex-col gap-6">
      <h2 className="font-serif text-h2 text-ink-paper">{title}</h2>
      <p className="max-w-prose text-[18px] leading-relaxed text-ink-muted text-pretty">{body}</p>
    </div>
  );
}
