'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { ArrowUpRight, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PostItem {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  cover: string;
  category: string;
  author: string;
  readingTime: number;
  publishedAt: string;
}

type Props = {
  posts: PostItem[];
  locale: string;
};

const CATEGORIES = ['all', 'insights', 'case-study', 'tech', 'news'] as const;
const PAGE_SIZE = 9;

export default function JournalGrid({ posts, locale }: Props) {
  const t = useTranslations('journal');
  const [active, setActive] = useState<(typeof CATEGORIES)[number]>('all');
  const [page, setPage] = useState(1);

  const filtered = useMemo(
    () => (active === 'all' ? posts : posts.filter((p) => p.category === active)),
    [active, posts],
  );

  const visible = filtered.slice(0, page * PAGE_SIZE);
  const hasMore = visible.length < filtered.length;

  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString(
      locale === 'uz' ? 'uz-UZ' : locale === 'ru' ? 'ru-RU' : 'en-US',
      { year: 'numeric', month: 'long', day: 'numeric' },
    );

  return (
    <>
      {/* Kategoriya filtri */}
      <div className="mb-10 flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => {
          const isActive = active === cat;
          const count = cat === 'all' ? posts.length : posts.filter((p) => p.category === cat).length;
          if (cat !== 'all' && count === 0) return null;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setActive(cat);
                setPage(1);
              }}
              className={cn(
                'rounded-full border px-4 py-1.5 text-[12px] font-medium transition-colors',
                isActive
                  ? 'bg-flame border-flame text-white'
                  : 'border-line bg-bg-raised text-ink-muted hover:text-ink-paper',
              )}
            >
              {t(`categories.${cat}`)}
              <span className={cn('ml-2 text-[10px]', isActive ? 'text-white/70' : 'text-ink-dim')}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Maqolalar to'ri */}
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((post, i) => (
          <Link
            key={post.id}
            href={`/${locale}/journal/${post.slug}`}
            className="group flex flex-col rounded-2xl border border-line bg-bg-raised overflow-hidden transition-colors hover:border-flame/30 hover:bg-bg-surface"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-bg-surface">
              {post.cover ? (
                <Image
                  src={post.cover}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  priority={i < 3}
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-flame/20 to-bg" />
              )}
              <span className="absolute top-3 left-3 rounded-full bg-bg/80 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-ink-muted backdrop-blur-sm">
                {t(`categories.${post.category}` as Parameters<typeof t>[0]) || post.category}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-6">
              <h2 className="font-serif text-h4 italic text-ink-high group-hover:text-ink-paper transition-colors line-clamp-2">
                {post.title}
              </h2>
              <p className="mt-3 text-[14px] text-ink-muted line-clamp-3 flex-1">
                {post.excerpt}
              </p>

              <div className="mt-5 flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-[13px] text-ink-dim">
                  <Clock className="h-3.5 w-3.5" />
                  <span>
                    {post.readingTime} {t('min_read')}
                  </span>
                </div>
                <span className="text-[13px] text-flame flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  {t('read_more')} <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>

              <time className="mt-3 block text-[12px] text-ink-dim">{formatDate(post.publishedAt)}</time>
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
            {locale === 'ru' ? 'Показать ещё' : locale === 'en' ? 'Load more' : "Yana ko'rsatish"}
          </button>
        </div>
      )}

      {/* Bo'sh kategoriya */}
      {visible.length === 0 && (
        <div className="rounded-3xl border border-line bg-bg-raised p-16 text-center">
          <p className="font-serif text-h3 italic text-ink-paper">{t('empty')}</p>
        </div>
      )}
    </>
  );
}
