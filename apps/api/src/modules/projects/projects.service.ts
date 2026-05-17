import { Injectable, NotFoundException } from '@nestjs/common';
import type { Project } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { QueryProjectsDto } from './dto/query-projects.dto';
import type { UpsertProjectDto } from './dto/upsert-project.dto';

type Locale = 'uz' | 'ru' | 'en';

@Injectable()
export class ProjectsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: QueryProjectsDto) {
    const { page, limit, category, sort, locale } = query;
    const where = {
      published: true,
      ...(category ? { category } : {}),
    };

    const orderBy =
      sort === 'oldest' ? { year: 'asc' as const }
      : sort === 'popular' ? { viewCount: 'desc' as const }
      : { year: 'desc' as const };

    const [items, total] = await Promise.all([
      this.prisma.project.findMany({
        where,
        orderBy,
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.project.count({ where }),
    ]);

    return {
      items: items.map((p) => this.serialize(p, locale)),
      meta: { page, limit, total, pages: Math.ceil(total / limit) },
    };
  }

  async findBySlug(slug: string, locale: Locale = 'uz') {
    const project = await this.prisma.project.findUnique({ where: { slug } });
    if (!project || !project.published) {
      throw new NotFoundException(`Project not found: ${slug}`);
    }
    await this.prisma.project.update({
      where: { id: project.id },
      data: { viewCount: { increment: 1 } },
    });
    return this.serialize(project, locale);
  }

  async adminList() {
    return this.prisma.project.findMany({
      orderBy: [{ year: 'desc' }, { createdAt: 'desc' }],
      select: {
        id: true,
        slug: true,
        title_uz: true,
        category: true,
        status: true,
        published: true,
        featured: true,
        viewCount: true,
        year: true,
      },
    });
  }

  async create(dto: UpsertProjectDto) {
    return this.prisma.project.create({ data: dto as any });
  }

  async update(id: string, dto: Partial<UpsertProjectDto>) {
    const project = await this.prisma.project.findUnique({ where: { id } });
    if (!project) throw new NotFoundException(`Project not found: ${id}`);
    return this.prisma.project.update({ where: { id }, data: dto as any });
  }

  async remove(id: string) {
    const project = await this.prisma.project.findUnique({ where: { id } });
    if (!project) throw new NotFoundException(`Project not found: ${id}`);
    return this.prisma.project.delete({ where: { id } });
  }

  private serialize(p: Project, locale: Locale) {
    return {
      id: p.id,
      slug: p.slug,
      title: p[`title_${locale}` as const],
      description: p[`description_${locale}` as const],
      content: p[`content_${locale}` as const],
      cover: p.cover,
      images: p.images,
      category: p.category,
      status: p.status,
      year: p.year,
      techStack: p.techStack,
      client: p.client,
      duration: p.duration,
      featured: p.featured,
    };
  }
}
