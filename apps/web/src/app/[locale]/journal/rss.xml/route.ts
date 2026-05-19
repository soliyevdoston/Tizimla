import { blogApi } from '@/lib/api-client';
import type { Locale } from '@tizimla/types';

const SITE = process.env.NEXT_PUBLIC_APP_URL ?? 'https://tizimla.uz';

const TITLES: Record<Locale, string> = {
  uz: 'Tizimla Journal — Stories, notes va eksperimentlar',
  ru: 'Tizimla Journal — Истории, заметки и эксперименты',
  en: 'Tizimla Journal — Stories, notes and experiments',
};

const DESCRIPTIONS: Record<Locale, string> = {
  uz: 'Ish jarayonlari, texnik eslatmalar va o\'rgangan saboqlarimiz.',
  ru: 'Рабочие процессы, технические заметки и извлечённые уроки.',
  en: 'Work processes, technical notes and lessons we\'ve learned.',
};

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const revalidate = 3600;

export async function GET(
  _req: Request,
  { params }: { params: { locale: string } },
) {
  const locale = (params.locale as Locale) ?? 'uz';

  let items: Array<{
    slug: string;
    title: string;
    excerpt: string | null;
    cover: string | null;
    author: string;
    publishedAt: string;
  }> = [];

  try {
    const res = (await blogApi.list({ locale, limit: 50 })) as unknown as {
      items: typeof items;
    };
    items = res?.items ?? [];
  } catch {
    items = [];
  }

  const channelTitle = TITLES[locale] ?? TITLES.uz;
  const channelDesc = DESCRIPTIONS[locale] ?? DESCRIPTIONS.uz;
  const channelLink = `${SITE}/${locale}/journal`;
  const feedUrl = `${SITE}/${locale}/journal/rss.xml`;

  const xmlItems = items
    .map((post) => {
      const url = `${SITE}/${locale}/journal/${post.slug}`;
      const pubDate = new Date(post.publishedAt).toUTCString();
      return `
    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${pubDate}</pubDate>
      <author>hello@tizimla.uz (${escapeXml(post.author)})</author>
      <description>${escapeXml(post.excerpt ?? '')}</description>
      ${post.cover ? `<enclosure url="${escapeXml(post.cover)}" type="image/jpeg" />` : ''}
    </item>`;
    })
    .join('');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(channelTitle)}</title>
    <link>${channelLink}</link>
    <description>${escapeXml(channelDesc)}</description>
    <language>${locale}</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />${xmlItems}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
