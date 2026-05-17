import Link from 'next/link';
import Image from 'next/image';
import { unstable_setRequestLocale, getTranslations } from 'next-intl/server';
import { ArrowUpRight, Clock } from 'lucide-react';
import { blogApi } from '@/lib/api-client';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  const t = await getTranslations({ locale, namespace: 'journal' });
  return { title: t('title') };
}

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

interface PostsResponse {
  items: PostItem[];
  total: number;
}

async function getPosts(locale: string): Promise<PostsResponse> {
  try {
    const data = await blogApi.list({ locale, limit: 12 }) as unknown as PostsResponse;
    return data;
  } catch {
    return { items: [], total: 0 };
  }
}

function formatDate(dateStr: string, locale: string) {
  return new Date(dateStr).toLocaleDateString(
    locale === 'uz' ? 'uz-UZ' : locale === 'ru' ? 'ru-RU' : 'en-US',
    { year: 'numeric', month: 'long', day: 'numeric' },
  );
}

export default async function JournalPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  unstable_setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'journal' });
  const { items: posts } = await getPosts(locale);

  return (
    <section className="container-tight pt-32 pb-28 md:pt-44 md:pb-40">
      {/* Header */}
      <div className="mb-16">
        <span className="eyebrow mb-6 block">
          <span className="mr-2 inline-block h-px w-6 align-middle bg-flame" />
          {t('eyebrow')}
        </span>
        <h1 className="font-serif text-display text-ink-paper text-balance">
          {t('title')}
        </h1>
        <p className="mt-6 max-w-xl text-[18px] text-ink-muted text-pretty">
          {t('subtitle')}
        </p>
      </div>

      {/* Posts grid */}
      {posts.length > 0 ? (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            <Link
              key={post.id}
              href={`/${locale}/journal/${post.slug}`}
              className="group flex flex-col rounded-2xl border border-line bg-bg-raised overflow-hidden transition-colors hover:border-flame/30 hover:bg-bg-surface"
            >
              {/* Cover */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-bg-surface">
                <Image
                  src={post.cover}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  priority={i < 3}
                  onError={() => {}}
                />
                {/* Category pill */}
                <span className="absolute top-3 left-3 rounded-full bg-bg/80 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-ink-muted backdrop-blur-sm">
                  {t(`categories.${post.category}` as Parameters<typeof t>[0]) || post.category}
                </span>
              </div>

              {/* Content */}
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
                    <span>{post.readingTime} {t('min_read')}</span>
                  </div>
                  <span className="text-[13px] text-flame flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    {t('read_more')} <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>

                <time className="mt-3 block text-[12px] text-ink-dim">
                  {formatDate(post.publishedAt, locale)}
                </time>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        /* Coming soon state */
        <div className="flex flex-col items-start gap-6 rounded-3xl border border-line bg-bg-raised p-10 md:flex-row md:items-center md:justify-between md:p-14">
          <div>
            <h2 className="font-serif text-h3 italic text-ink-paper">{t('coming_soon_title')}</h2>
            <p className="mt-2 max-w-lg text-[15px] text-ink-muted">{t('coming_soon_body')}</p>
          </div>
          <Link href={`/${locale}/contact`} className="btn-flame group shrink-0">
            {t('coming_soon_cta')}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      )}
    </section>
  );
}
