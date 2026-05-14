import Link from 'next/link';
import { notFound } from 'next/navigation';
import { unstable_setRequestLocale, getTranslations } from 'next-intl/server';
import { ArrowUpRight, ArrowLeft } from 'lucide-react';
import { locales, type Locale } from '@/i18n';
import { getProject, getProjects, getProjectSlugs } from '@/lib/projects-data';

export function generateStaticParams() {
  const slugs = getProjectSlugs();
  return locales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({
  params: { locale, slug },
}: {
  params: { locale: string; slug: string };
}) {
  const project = getProject(slug, locale as Locale);
  if (!project) return {};
  return { title: project.title, description: project.summary };
}

export default async function ProjectDetailPage({
  params: { locale, slug },
}: {
  params: { locale: string; slug: string };
}) {
  unstable_setRequestLocale(locale);
  const project = getProject(slug, locale as Locale);
  if (!project) notFound();

  const t = await getTranslations('project_detail');
  const all = getProjects(locale as Locale);
  const idx = all.findIndex((p) => p.slug === slug);
  const next = all[(idx + 1) % all.length] ?? all[0]!;

  return (
    <article>
      {/* Hero */}
      <section className="container-wide pt-32 pb-12 md:pt-44">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 text-[14px] text-ink-muted transition-colors hover:text-flame"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
          {t('back')}
        </Link>

        <div className="mt-10 flex flex-col gap-6">
          <div className="flex items-center gap-3 text-[12px] uppercase tracking-wider text-ink-dim">
            <span className="h-1.5 w-1.5 rounded-full bg-flame" />
            <span>{project.category}</span>
            <span className="opacity-50">·</span>
            <span>{project.year}</span>
          </div>
          <h1 className="font-serif text-display text-ink-paper text-balance">{project.title}</h1>
          <p className="max-w-2xl text-[20px] leading-relaxed text-ink-muted text-pretty">
            {project.summary}
          </p>
        </div>
      </section>

      {/* Cover */}
      <section className="container-wide pb-16">
        <div
          className={`relative aspect-[16/9] overflow-hidden rounded-3xl border border-line bg-gradient-to-br ${project.palette}`}
        >
          <div className="absolute inset-0 grid-bg opacity-40" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-serif italic text-[clamp(80px,12vw,200px)] text-ink-paper">
              {project.title}
            </span>
          </div>
        </div>
      </section>

      {/* Meta strip */}
      <section className="container-wide pb-20">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-4">
          <Meta label={t('client')} value={project.client} />
          <Meta label={t('year')} value={project.year} />
          <Meta label={t('duration')} value={project.duration} />
          <Meta label="Stack" value={`${project.tech.length} tech`} />
        </dl>
      </section>

      {/* Challenge / Solution */}
      <section className="container-wide pb-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
          <Section title={t('challenge')} body={project.challenge} />
          <Section title={t('solution')} body={project.solution} />
        </div>
      </section>

      {/* Results */}
      <section className="container-wide pb-20">
        <h2 className="mb-10 font-serif text-h2 text-ink-paper">{t('result')}</h2>
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-3">
          {project.result.map((r) => (
            <div key={r.label} className="flex flex-col gap-3 bg-bg-card p-10">
              <span className="font-serif text-[clamp(48px,5vw,72px)] leading-none text-flame">
                {r.value}
              </span>
              <span className="text-eyebrow uppercase text-ink-dim">{r.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Tech */}
      <section className="container-wide pb-24">
        <h2 className="mb-6 font-serif text-h3 text-ink-paper">Tech stack</h2>
        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-full border border-line bg-bg-card px-4 py-2 font-mono text-[13px] text-ink-base"
            >
              {t}
            </span>
          ))}
        </div>
      </section>

      {/* Next + CTA */}
      <section className="container-wide pb-32">
        <div className="flex flex-col gap-12 rounded-3xl border border-line bg-bg-raised p-10 md:flex-row md:items-center md:justify-between md:p-16">
          <div>
            <span className="text-eyebrow uppercase text-ink-dim">{t('next')}</span>
            <Link
              href={`/work/${next.slug}`}
              className="group mt-3 flex items-center gap-4 font-serif text-h2 text-ink-paper hover:text-flame"
            >
              {next.title}
              <ArrowUpRight
                className="h-7 w-7 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                strokeWidth={1.5}
              />
            </Link>
          </div>
          <Link href="/contact" className="btn-flame group">
            {t('cta')}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </section>
    </article>
  );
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
