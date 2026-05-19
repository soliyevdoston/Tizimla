import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { unstable_setRequestLocale, getTranslations } from 'next-intl/server';
import { ArrowLeft, Clock } from 'lucide-react';
import { blogApi } from '@/lib/api-client';
import JsonLd from '@/components/seo/JsonLd';

interface PostDetail {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  cover: string;
  category: string;
  tags: string[];
  author: string;
  readingTime: number;
  publishedAt: string;
  metaTitle?: string;
  metaDescription?: string;
}

async function getPost(slug: string, locale: string): Promise<PostDetail | null> {
  try {
    return await blogApi.get(slug, locale as 'uz' | 'ru' | 'en') as unknown as PostDetail;
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params: { slug, locale },
}: {
  params: { slug: string; locale: string };
}) {
  const post = await getPost(slug, locale);
  if (!post) return {};

  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'https://tizimla.uz';
  // Dinamik OG: cover bor bo'lsa uni ishlatamiz; aks holda — brendlangan og endpoint
  const ogImage = post.cover
    ? post.cover
    : `${appUrl}/og?eyebrow=${encodeURIComponent(`JOURNAL · ${post.readingTime} min`)}&title=${encodeURIComponent(post.title)}&subtitle=${encodeURIComponent(post.excerpt ?? '')}`;

  return {
    title: post.metaTitle || post.title,
    description: post.metaDescription || post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.publishedAt,
      authors: [post.author],
      images: [{ url: ogImage, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [ogImage],
    },
  };
}

function renderMarkdown(content: string) {
  return content
    .replace(/^## (.+)$/gm, '<h2 class="font-serif text-h3 italic text-ink-paper mt-12 mb-4">$1</h2>')
    .replace(/^### (.+)$/gm, '<h3 class="font-serif text-h4 italic text-ink-high mt-8 mb-3">$1</h3>')
    .replace(/\*\*(.+?)\*\*/g, '<strong class="text-ink-paper">$1</strong>')
    .replace(/`(.+?)`/g, '<code class="font-mono text-[13px] bg-bg-surface px-1.5 py-0.5 rounded text-flame">$1</code>')
    .replace(/^- (.+)$/gm, '<li class="text-ink-base leading-relaxed">$1</li>')
    .replace(/(<li[^>]*>.*<\/li>\n?)+/g, '<ul class="ml-5 space-y-2 list-disc marker:text-flame my-4">$&</ul>')
    .replace(/\n\n/g, '</p><p class="text-ink-base leading-relaxed text-[17px] my-4">');
}

function formatDate(dateStr: string, locale: string) {
  return new Date(dateStr).toLocaleDateString(
    locale === 'uz' ? 'uz-UZ' : locale === 'ru' ? 'ru-RU' : 'en-US',
    { year: 'numeric', month: 'long', day: 'numeric' },
  );
}

export default async function JournalPostPage({
  params: { slug, locale },
}: {
  params: { slug: string; locale: string };
}) {
  unstable_setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'journal' });
  const post = await getPost(slug, locale);

  if (!post) notFound();

  const bodyHtml = `<p class="text-ink-base leading-relaxed text-[17px] my-4">${renderMarkdown(post.content)}</p>`;

  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'https://tizimla.uz';

  return (
    <article className="container-tight pt-32 pb-28 md:pt-44 md:pb-40">
      <JsonLd data={[
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Tizimla', item: appUrl },
            { '@type': 'ListItem', position: 2, name: 'Journal', item: `${appUrl}/${locale}/journal` },
            { '@type': 'ListItem', position: 3, name: post.title, item: `${appUrl}/${locale}/journal/${post.slug}` },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.excerpt,
          image: post.cover,
          author: { '@type': 'Organization', name: post.author },
          publisher: { '@type': 'Organization', name: 'Tizimla', url: appUrl },
          datePublished: post.publishedAt,
          mainEntityOfPage: `${appUrl}/${locale}/journal/${post.slug}`,
        },
      ]} />
      {/* Orqaga havola */}
      <Link
        href={`/${locale}/journal`}
        className="inline-flex items-center gap-2 text-[14px] text-ink-muted hover:text-ink-paper transition-colors mb-10"
      >
        <ArrowLeft className="h-4 w-4" />
        {t('back')}
      </Link>

      {/* Bosh qism */}
      <header className="mb-12">
        <div className="flex items-center gap-3 mb-5">
          <span className="rounded-full bg-bg-raised px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-ink-muted border border-line">
            {t(`categories.${post.category}` as Parameters<typeof t>[0]) || post.category}
          </span>
          {post.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="text-[12px] text-ink-dim">#{tag}</span>
          ))}
        </div>

        <h1 className="font-serif text-display italic text-ink-paper text-balance leading-tight">
          {post.title}
        </h1>

        <p className="mt-5 text-[19px] text-ink-muted text-balance max-w-2xl">
          {post.excerpt}
        </p>

        <div className="mt-6 flex items-center gap-5 text-[13px] text-ink-dim">
          <span>{post.author}</span>
          <span>·</span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" />
            {post.readingTime} {t('min_read')}
          </span>
          <span>·</span>
          <time>{formatDate(post.publishedAt, locale)}</time>
        </div>
      </header>

      {/* Asosiy rasm */}
      <div className="relative aspect-[21/9] w-full overflow-hidden rounded-2xl bg-bg-surface mb-14">
        <Image
          src={post.cover}
          alt={post.title}
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Matn */}
      <div
        className="prose-editorial max-w-none"
        dangerouslySetInnerHTML={{ __html: bodyHtml }}
      />

      {/* Quyi qism */}
      <footer className="mt-16 pt-8 border-t border-line flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="text-[14px] text-ink-dim">
          <span className="mr-2">{t('published')}:</span>
          <time>{formatDate(post.publishedAt, locale)}</time>
        </div>
        <Link href={`/${locale}/journal`} className="btn-ghost group text-sm">
          <ArrowLeft className="h-4 w-4" />
          {t('back')}
        </Link>
      </footer>
    </article>
  );
}
