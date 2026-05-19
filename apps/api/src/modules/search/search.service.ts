import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

type Locale = 'uz' | 'ru' | 'en';

export type SearchResult = {
  type: 'project' | 'blog' | 'service';
  slug: string;
  title: string;
  excerpt: string | null;
  category: string;
};

@Injectable()
export class SearchService {
  constructor(private readonly prisma: PrismaService) {}

  async search(query: string, locale: Locale = 'uz', limit = 10): Promise<SearchResult[]> {
    if (!query || query.trim().length < 2) return [];

    const q = query.trim();
    const titleField = `title_${locale}` as const;
    const descField = `description_${locale}` as const;
    const excerptField = `excerpt_${locale}` as const;

    const [projects, posts, services] = await Promise.all([
      this.prisma.project.findMany({
        where: {
          published: true,
          OR: [
            { [titleField]: { contains: q, mode: 'insensitive' } },
            { [descField]: { contains: q, mode: 'insensitive' } },
            { category: { contains: q, mode: 'insensitive' } },
          ],
        },
        take: Math.ceil(limit / 3),
        select: { slug: true, [titleField]: true, [descField]: true, category: true },
        orderBy: { viewCount: 'desc' },
      }),

      this.prisma.blogPost.findMany({
        where: {
          published: true,
          OR: [
            { [titleField]: { contains: q, mode: 'insensitive' } },
            { [excerptField]: { contains: q, mode: 'insensitive' } },
            { category: { contains: q, mode: 'insensitive' } },
          ],
        },
        take: Math.ceil(limit / 3),
        select: { slug: true, [titleField]: true, [excerptField]: true, category: true },
        orderBy: { viewCount: 'desc' },
      }),

      this.prisma.service.findMany({
        where: {
          published: true,
          OR: [
            { [titleField]: { contains: q, mode: 'insensitive' } },
            { [descField]: { contains: q, mode: 'insensitive' } },
          ],
        },
        take: Math.ceil(limit / 3),
        select: { slug: true, [titleField]: true, [descField]: true },
      }),
    ]);

    const asRec = (x: unknown) => x as Record<string, unknown>;
    const str = (x: unknown) => (x as string | null) ?? '';

    const results: SearchResult[] = [
      ...projects.map((p) => ({
        type: 'project' as const,
        slug: str(asRec(p).slug),
        title: str(asRec(p)[titleField]),
        excerpt: (asRec(p)[descField] as string | null) ?? null,
        category: str(asRec(p).category),
      })),
      ...posts.map((p) => ({
        type: 'blog' as const,
        slug: str(asRec(p).slug),
        title: str(asRec(p)[titleField]),
        excerpt: (asRec(p)[excerptField] as string | null) ?? null,
        category: str(asRec(p).category),
      })),
      ...services.map((s) => ({
        type: 'service' as const,
        slug: str(asRec(s).slug),
        title: str(asRec(s)[titleField]),
        excerpt: (asRec(s)[descField] as string | null) ?? null,
        category: 'service',
      })),
    ];

    return results.slice(0, limit);
  }
}
