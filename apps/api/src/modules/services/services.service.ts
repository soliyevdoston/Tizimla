import { Injectable, NotFoundException } from '@nestjs/common';
import type { Service } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';

type Locale = 'uz' | 'ru' | 'en';

@Injectable()
export class ServicesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(locale: Locale = 'uz') {
    const services = await this.prisma.service.findMany({
      where: { published: true },
      orderBy: { order: 'asc' },
    });
    return services.map((s) => this.serialize(s, locale));
  }

  async findBySlug(slug: string, locale: Locale = 'uz') {
    const s = await this.prisma.service.findUnique({ where: { slug } });
    if (!s || !s.published) throw new NotFoundException(`Service not found: ${slug}`);
    return this.serialize(s, locale);
  }

  private serialize(s: Service, locale: Locale) {
    return {
      id: s.id,
      slug: s.slug,
      icon: s.icon,
      title: s[`title_${locale}` as const],
      description: s[`description_${locale}` as const],
      content: s[`content_${locale}` as const],
      features: s.features,
      priceFrom: s.priceFrom,
    };
  }
}
