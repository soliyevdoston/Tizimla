import Link from 'next/link';
import { unstable_setRequestLocale, getTranslations } from 'next-intl/server';
import { ArrowUpRight } from 'lucide-react';
import { blogApi } from '@/lib/api-client';
import NewsletterSignup from '@/components/shared/NewsletterSignup';
import JournalGrid from './_components/JournalGrid';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  const t = await getTranslations({ locale, namespace: 'journal' });
  return {
    title: t('title'),
    alternates: {
      types: {
        'application/rss+xml': `/${locale}/journal/rss.xml`,
      },
    },
  };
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
    const data = await blogApi.list({ locale: locale as 'uz' | 'ru' | 'en', limit: 100 }) as unknown as PostsResponse;
    return data;
  } catch {
    return { items: [], total: 0 };
  }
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
      {/* Sarlavha */}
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

      {/* Maqolalar to'ri (kategoriya filtri + "yana ko'rsatish") */}
      {posts.length > 0 ? (
        <JournalGrid posts={posts} locale={locale} />
      ) : (
        /* "Tez orada" holati */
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

      {/* Yangiliklarga obuna */}
      <div className="mt-20">
        <NewsletterSignup />
      </div>
    </section>
  );
}
