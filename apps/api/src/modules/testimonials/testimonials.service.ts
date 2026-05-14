import { Injectable } from '@nestjs/common';
import type { Testimonial } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';

type Locale = 'uz' | 'ru' | 'en';

@Injectable()
export class TestimonialsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(locale: Locale = 'uz') {
    const items = await this.prisma.testimonial.findMany({
      where: { published: true },
      orderBy: { order: 'asc' },
    });
    return items.map((t) => this.serialize(t, locale));
  }

  private serialize(t: Testimonial, locale: Locale) {
    return {
      id: t.id,
      name: t.name,
      position: t.position,
      company: t.company,
      rating: t.rating,
      avatar: t.avatar,
      companyLogo: t.companyLogo,
      content: t[`content_${locale}` as const],
    };
  }
}
