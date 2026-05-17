import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { QueryLeadsDto } from './dto/query-leads.dto';
import { UpdateLeadDto } from './dto/update-lead.dto';

@Injectable()
export class AdminService {
  constructor(private readonly prisma: PrismaService) {}

  async stats() {
    const [leads, projects, services, sessions, blogPosts, leadsByStatus] = await Promise.all([
      this.prisma.lead.count(),
      this.prisma.project.count({ where: { published: true } }),
      this.prisma.service.count({ where: { published: true } }),
      this.prisma.chatSession.count(),
      this.prisma.blogPost.count({ where: { published: true } }),
      this.prisma.lead.groupBy({ by: ['status'], _count: { _all: true } }),
    ]);

    const since = new Date();
    since.setDate(since.getDate() - 30);

    const leadsLast30 = await this.prisma.lead.count({ where: { createdAt: { gte: since } } });

    return {
      totals: { leads, projects, services, chatSessions: sessions, blogPosts },
      leadsLast30,
      leadsByStatus: leadsByStatus.reduce<Record<string, number>>(
        (acc, l) => ({ ...acc, [l.status]: l._count._all }),
        {},
      ),
    };
  }

  async listLeads(query: QueryLeadsDto) {
    const { page, limit, status } = query;
    const where = status ? { status } : {};

    const [items, total] = await Promise.all([
      this.prisma.lead.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.lead.count({ where }),
    ]);

    return {
      items,
      meta: { page, limit, total, pages: Math.ceil(total / limit) },
    };
  }

  async getLead(id: string) {
    const lead = await this.prisma.lead.findUnique({ where: { id } });
    if (!lead) throw new NotFoundException(`Lead not found: ${id}`);
    return lead;
  }

  async updateLead(id: string, dto: UpdateLeadDto) {
    await this.getLead(id);
    return this.prisma.lead.update({ where: { id }, data: dto });
  }
}
