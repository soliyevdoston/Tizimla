import { Injectable, NotFoundException } from '@nestjs/common';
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

  async adminList() {
    return this.prisma.testimonial.findMany({
      orderBy: { order: 'asc' },
      select: { id: true, name: true, position: true, company: true, rating: true, published: true, order: true },
    });
  }

  async create(data: {
    name: string; position: string; company: string;
    content_uz: string; content_ru: string; content_en: string;
    rating?: number; avatar?: string; companyLogo?: string;
    published?: boolean; order?: number;
  }) {
    return this.prisma.testimonial.create({ data });
  }

  async update(id: string, data: Partial<{
    name: string; position: string; company: string;
    content_uz: string; content_ru: string; content_en: string;
    rating: number; avatar: string; companyLogo: string;
    published: boolean; order: number;
  }>) {
    const item = await this.prisma.testimonial.findUnique({ where: { id } });
    if (!item) throw new NotFoundException(`Testimonial not found: ${id}`);
    return this.prisma.testimonial.update({ where: { id }, data });
  }

  async remove(id: string) {
    const item = await this.prisma.testimonial.findUnique({ where: { id } });
    if (!item) throw new NotFoundException(`Testimonial not found: ${id}`);
    return this.prisma.testimonial.delete({ where: { id } });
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
