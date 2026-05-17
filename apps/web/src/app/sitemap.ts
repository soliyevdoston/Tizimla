import type { MetadataRoute } from 'next';
import { locales } from '@/i18n';
import { getProjectSlugs } from '@/lib/projects-data';
import { getServiceSlugs } from '@/lib/services-data';
import { blogApi } from '@/lib/api-client';

const SITE = process.env.NEXT_PUBLIC_APP_URL ?? 'https://tizimla.uz';

async function getBlogSlugs(): Promise<string[]> {
  try {
    const data = await blogApi.list({ limit: 100 }) as unknown as { items: { slug: string }[] };
    return data.items.map((p) => p.slug);
  } catch {
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPaths = ['', '/work', '/services', '/studio', '/contact', '/journal'];

  const urlFor = (locale: string, path: string) =>
    locale === 'uz' ? `${SITE}${path}` : `${SITE}/${locale}${path}`;

  const staticUrls = locales.flatMap((locale) =>
    staticPaths.map((path) => ({
      url: urlFor(locale, path),
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: path === '' ? 1.0 : 0.8,
      alternates: {
        languages: Object.fromEntries(
          locales.map((l) => [l, urlFor(l, path)]),
        ),
      },
    })),
  );

  const projectUrls = locales.flatMap((locale) =>
    getProjectSlugs().map((slug) => ({
      url: urlFor(locale, `/work/${slug}`),
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  );

  const serviceUrls = locales.flatMap((locale) =>
    getServiceSlugs().map((slug) => ({
      url: urlFor(locale, `/services/${slug}`),
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  );

  const blogSlugs = await getBlogSlugs();
  const blogUrls = locales.flatMap((locale) =>
    blogSlugs.map((slug) => ({
      url: urlFor(locale, `/journal/${slug}`),
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.65,
    })),
  );

  return [...staticUrls, ...projectUrls, ...serviceUrls, ...blogUrls];
}
