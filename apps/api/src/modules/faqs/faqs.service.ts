import { Injectable } from '@nestjs/common';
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

  private serialize(f: Faq, locale: Locale) {
    return {
      id: f.id,
      category: f.category,
      question: f[`question_${locale}` as const],
      answer: f[`answer_${locale}` as const],
    };
  }
}
