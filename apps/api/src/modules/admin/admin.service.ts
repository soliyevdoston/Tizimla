import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { QueryLeadsDto } from './dto/query-leads.dto';
import { UpdateLeadDto } from './dto/update-lead.dto';

@Injectable()
export class AdminService {
  constructor(private readonly prisma: PrismaService) {}

  async stats() {
    const [
      leads,
      projects,
      services,
      sessions,
      blogPosts,
      subscribers,
      leadsByStatus,
      leadsBySource,
    ] = await Promise.all([
      this.prisma.lead.count(),
      this.prisma.project.count({ where: { published: true } }),
      this.prisma.service.count({ where: { published: true } }),
      this.prisma.chatSession.count(),
      this.prisma.blogPost.count({ where: { published: true } }),
      this.prisma.newsletterSubscriber.count({ where: { confirmed: true } }),
      this.prisma.lead.groupBy({ by: ['status'], _count: { _all: true } }),
      this.prisma.lead.groupBy({ by: ['source'], _count: { _all: true } }),
    ]);

    const since = new Date();
    since.setDate(since.getDate() - 30);

    const leadsLast30 = await this.prisma.lead.count({ where: { createdAt: { gte: since } } });

    return {
      totals: { leads, projects, services, chatSessions: sessions, blogPosts, subscribers },
      leadsLast30,
      leadsByStatus: leadsByStatus.reduce<Record<string, number>>(
        (acc, l) => ({ ...acc, [l.status]: l._count._all }),
        {},
      ),
      leadsBySource: leadsBySource.reduce<Record<string, number>>(
        (acc, l) => ({ ...acc, [l.source]: l._count._all }),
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

    // Har bir lead uchun duplikat tekshirish: bir xil telefon yoki email,
    // joriy lead'dan oldinroq kelganlari soni > 0 bo'lsa — duplikat
    const itemsWithDup = await Promise.all(
      items.map(async (lead) => {
        const dupCount = await this.prisma.lead.count({
          where: {
            id: { not: lead.id },
            createdAt: { lt: lead.createdAt },
            OR: [
              { phone: lead.phone },
              ...(lead.email ? [{ email: lead.email }] : []),
            ],
          },
        });
        return { ...lead, isDuplicate: dupCount > 0, duplicateCount: dupCount };
      }),
    );

    return {
      items: itemsWithDup,
      meta: { page, limit, total, pages: Math.ceil(total / limit) },
    };
  }

  async getLead(id: string) {
    const lead = await this.prisma.lead.findUnique({ where: { id } });
    if (!lead) throw new NotFoundException(`Lead not found: ${id}`);
    return lead;
  }

  async listLeadEvents(leadId: string) {
    await this.getLead(leadId);
    return this.prisma.leadEvent.findMany({
      where: { leadId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async updateLead(id: string, dto: UpdateLeadDto) {
    const existing = await this.getLead(id);
    const updated = await this.prisma.lead.update({ where: { id }, data: dto });

    // Status o'zgargan bo'lsa — event yaratamiz
    if (dto.status && dto.status !== existing.status) {
      await this.prisma.leadEvent.create({
        data: {
          leadId: id,
          type: 'STATUS_CHANGED',
          fromValue: existing.status,
          toValue: dto.status,
        },
      });
    }
    // Eslatma yangilangan bo'lsa
    if (typeof dto.notes === 'string' && dto.notes !== (existing.notes ?? '')) {
      await this.prisma.leadEvent.create({
        data: {
          leadId: id,
          type: 'NOTE_ADDED',
          note: dto.notes.slice(0, 500),
        },
      });
    }

    return updated;
  }

  async listChatSessions(page = 1, limit = 20) {
    const skip = (page - 1) * limit;
    const [items, total] = await Promise.all([
      this.prisma.chatSession.findMany({
        orderBy: { updatedAt: 'desc' },
        skip,
        take: limit,
        select: {
          id: true,
          locale: true,
          createdAt: true,
          updatedAt: true,
          messages: true,
          lead: { select: { name: true, phone: true } },
        },
      }),
      this.prisma.chatSession.count(),
    ]);

    return {
      items: items.map((s) => ({
        id: s.id,
        locale: s.locale,
        messageCount: Array.isArray(s.messages) ? s.messages.length : 0,
        lead: s.lead ?? null,
        createdAt: s.createdAt,
      })),
      meta: { page, limit, total, pages: Math.ceil(total / limit) },
    };
  }

  async getChatSession(id: string) {
    const session = await this.prisma.chatSession.findUnique({
      where: { id },
      include: { lead: true },
    });
    if (!session) throw new NotFoundException(`Chat session not found: ${id}`);
    return session;
  }

  async recentActivity() {
    const [leads, sessions, posts] = await Promise.all([
      this.prisma.lead.findMany({
        orderBy: { createdAt: 'desc' },
        take: 5,
        select: {
          id: true,
          name: true,
          phone: true,
          source: true,
          status: true,
          createdAt: true,
        },
      }),
      this.prisma.chatSession.findMany({
        orderBy: { updatedAt: 'desc' },
        take: 5,
        select: {
          id: true,
          locale: true,
          messages: true,
          updatedAt: true,
          lead: { select: { name: true } },
        },
      }),
      this.prisma.blogPost.findMany({
        orderBy: { createdAt: 'desc' },
        take: 5,
        select: {
          id: true,
          slug: true,
          title_uz: true,
          published: true,
          viewCount: true,
          createdAt: true,
        },
      }),
    ]);

    return {
      leads,
      sessions: sessions.map((s) => ({
        id: s.id,
        locale: s.locale,
        messageCount: Array.isArray(s.messages) ? s.messages.length : 0,
        leadName: s.lead?.name ?? null,
        updatedAt: s.updatedAt,
      })),
      posts,
    };
  }

  async bulkUpdateLeads(ids: string[], status: string) {
    if (!Array.isArray(ids) || ids.length === 0) return { updated: 0 };
    const res = await this.prisma.lead.updateMany({
      where: { id: { in: ids } },
      data: { status: status as never },
    });
    return { updated: res.count };
  }

  async bulkDeleteLeads(ids: string[]) {
    if (!Array.isArray(ids) || ids.length === 0) return { deleted: 0 };
    const res = await this.prisma.lead.deleteMany({
      where: { id: { in: ids } },
    });
    return { deleted: res.count };
  }

  async exportLeadsCsv(): Promise<string> {
    const leads = await this.prisma.lead.findMany({
      orderBy: { createdAt: 'desc' },
    });

    const headers = [
      'id',
      'name',
      'phone',
      'email',
      'company',
      'projectType',
      'budget',
      'message',
      'source',
      'status',
      'notes',
      'createdAt',
    ];

    const rows = leads.map((l) =>
      [
        l.id,
        l.name,
        l.phone,
        l.email ?? '',
        l.company ?? '',
        l.projectType ?? '',
        l.budget ?? '',
        (l.message ?? '').replace(/\s+/g, ' '),
        l.source,
        l.status,
        (l.notes ?? '').replace(/\s+/g, ' '),
        l.createdAt.toISOString(),
      ]
        .map((v) => `"${String(v).replace(/"/g, '""')}"`)
        .join(','),
    );

    return [headers.join(','), ...rows].join('\n');
  }
}
