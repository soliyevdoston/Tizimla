'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const palettes = [
  'from-flame/30 via-flame/10 to-transparent',
  'from-sea/30 via-sea/10 to-transparent',
  'from-flame-light/20 via-flame-deep/10 to-transparent',
  'from-ink-base/15 via-ink-dim/10 to-transparent',
];

export function Projects() {
  const t = useTranslations('projects');
  const items = t.raw('list') as Array<{
    slug: string;
    title: string;
    category: string;
    year: string;
    summary: string;
    tech: string[];
  }>;

  return (
    <section className="container-wide py-28 md:py-40">
      <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <span className="eyebrow mb-5 block">
            <span className="mr-2 inline-block h-px w-6 align-middle bg-flame" />
            {t('eyebrow')}
          </span>
          <h2 className="font-serif text-h1 text-ink-paper text-balance">{t('title')}</h2>
          <p className="mt-4 text-[18px] text-ink-muted">{t('subtitle')}</p>
        </div>
        <Link href="/work" className="inline-flex items-center gap-2 text-[14px] text-ink-paper hover:text-flame">
          {t('cta')}
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {items.map((p, i) => (
          <motion.div
            key={p.slug}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, delay: (i % 2) * 0.08, ease: [0.25, 1, 0.5, 1] }}
          >
            <Link
              href={`/work/${p.slug}`}
              className="group block overflow-hidden rounded-3xl border border-line bg-bg-card transition-all duration-500 hover:-translate-y-1.5 hover:border-flame/40 hover:shadow-card-hover"
            >
              <div className={`relative aspect-[16/9] overflow-hidden bg-gradient-to-br ${palettes[i % palettes.length]}`}>
                <div className="absolute inset-0 grid-bg opacity-40" />
                <div className="absolute inset-0 flex items-end justify-between p-7">
                  <span className="font-serif italic text-[44px] leading-none text-ink-paper">
                    {p.title}
                  </span>
                  <ArrowUpRight className="h-6 w-6 text-ink-paper transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" strokeWidth={1.5} />
                </div>
                <div className="absolute left-7 top-7 flex items-center gap-3 text-[11px] uppercase tracking-wider text-ink-paper/80">
                  <span className="h-1.5 w-1.5 rounded-full bg-flame" />
                  <span>{p.category}</span>
                  <span className="opacity-50">·</span>
                  <span>{p.year}</span>
                </div>
              </div>
              <div className="border-t border-line p-7">
                <p className="text-[15px] leading-relaxed text-ink-muted text-pretty">{p.summary}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-line-subtle bg-bg px-3 py-1 font-mono text-[11px] text-ink-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
