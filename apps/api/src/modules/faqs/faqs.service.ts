import { Injectable, NotFoundException } from '@nestjs/common';
import type { Faq } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';

type Locale = 'uz' | 'ru' | 'en';

@Injectable()
export class FaqsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(locale: Locale = 'uz') {
    const items = await this.prisma.faq.findMany({
      where: { published: true },
      orderBy: { order: 'asc' },
    });
    return items.map((f) => this.serialize(f, locale));
  }

  async adminList() {
    return this.prisma.faq.findMany({
      orderBy: { order: 'asc' },
      select: { id: true, question_uz: true, category: true, published: true, order: true },
    });
  }

  async create(data: {
    question_uz: string; question_ru: string; question_en: string;
    answer_uz: string; answer_ru: string; answer_en: string;
    category?: string; order?: number; published?: boolean;
  }) {
    return this.prisma.faq.create({ data });
  }

  async update(id: string, data: Partial<{
    question_uz: string; question_ru: string; question_en: string;
    answer_uz: string; answer_ru: string; answer_en: string;
    category: string; order: number; published: boolean;
  }>) {
    const item = await this.prisma.faq.findUnique({ where: { id } });
    if (!item) throw new NotFoundException(`FAQ not found: ${id}`);
    return this.prisma.faq.update({ where: { id }, data });
  }

  async remove(id: string) {
    const item = await this.prisma.faq.findUnique({ where: { id } });
    if (!item) throw new NotFoundException(`FAQ not found: ${id}`);
    return this.prisma.faq.delete({ where: { id } });
  }

  private serialize(f: Faq, locale: Locale) {
    return {
      id: f.id,
      category: f.category,
      question: f[`question_${locale}` as const],
      answer: f[`answer_${locale}` as const],
    };
  }
}
