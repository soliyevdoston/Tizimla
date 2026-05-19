'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

type WorkItem = {
  slug: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  tech: string[];
  cover: string;
  palette: string;
};

type Props = {
  projects: WorkItem[];
  locale: string;
};

const LABELS = {
  uz: { all: 'Hammasi', more: "Yana ko'rsatish" },
  ru: { all: 'Все', more: 'Показать ещё' },
  en: { all: 'All', more: 'Load more' },
} as const;

const PAGE_SIZE = 6;

export default function WorkGrid({ projects, locale }: Props) {
  const labels = (LABELS as unknown as Record<string, { all: string; more: string }>)[locale] ?? LABELS.uz;
  const [active, setActive] = useState<string>('all');
  const [page, setPage] = useState(1);

  const categories = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => set.add(p.category));
    return Array.from(set);
  }, [projects]);

  const filtered = useMemo(
    () => (active === 'all' ? projects : projects.filter((p) => p.category === active)),
    [active, projects],
  );

  const visible = filtered.slice(0, page * PAGE_SIZE);
  const hasMore = visible.length < filtered.length;

  return (
    <>
      {/* Kategoriya filtri */}
      <div className="mb-10 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            setActive('all');
            setPage(1);
          }}
          className={cn(
            'rounded-full border px-4 py-1.5 text-[12px] font-medium uppercase tracking-wider transition-colors',
            active === 'all'
              ? 'bg-flame border-flame text-white'
              : 'border-line bg-bg-raised text-ink-muted hover:text-ink-paper',
          )}
        >
          {labels.all}
          <span className={cn('ml-2 text-[10px]', active === 'all' ? 'text-white/70' : 'text-ink-dim')}>
            {projects.length}
          </span>
        </button>
        {categories.map((cat) => {
          const count = projects.filter((p) => p.category === cat).length;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setActive(cat);
                setPage(1);
              }}
              className={cn(
                'rounded-full border px-4 py-1.5 text-[12px] font-medium uppercase tracking-wider transition-colors',
                active === cat
                  ? 'bg-flame border-flame text-white'
                  : 'border-line bg-bg-raised text-ink-muted hover:text-ink-paper',
              )}
            >
              {cat}
              <span className={cn('ml-2 text-[10px]', active === cat ? 'text-white/70' : 'text-ink-dim')}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Loyihalar to'ri */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {visible.map((p) => (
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

      {/* "Yana ko'rsatish" tugmasi */}
      {hasMore && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setPage((p) => p + 1)}
            className="rounded-full border border-line bg-bg-raised px-6 py-2.5 text-[14px] text-ink-paper hover:border-flame hover:text-flame transition-colors"
          >
            {labels.more}
          </button>
        </div>
      )}
    </>
  );
}
