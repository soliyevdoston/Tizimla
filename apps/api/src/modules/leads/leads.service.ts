import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { TelegramService } from '../../integrations/telegram/telegram.service';
import { EmailService } from '../../integrations/email/email.service';
import { CreateLeadDto } from './dto/create-lead.dto';

@Injectable()
export class LeadsService {
  private readonly logger = new Logger(LeadsService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly telegram: TelegramService,
    private readonly email: EmailService,
  ) {}

  async create(dto: CreateLeadDto, meta: { ip?: string; userAgent?: string }) {
    const lead = await this.prisma.lead.create({
      data: {
        ...dto,
        source: dto.source ?? 'CONTACT_FORM',
        ipAddress: meta.ip,
        userAgent: meta.userAgent,
      },
    });

    // Timeline uchun CREATED event
    await this.prisma.leadEvent.create({
      data: { leadId: lead.id, type: 'CREATED', toValue: lead.source },
    });

    this.logger.log(`New lead captured: ${lead.id} (${lead.phone})`);

    void this.telegram.notifyManagerOfLead(lead);
    if (dto.email) void this.email.sendLeadThankYou(dto.email, dto.name);

    return { id: lead.id, createdAt: lead.createdAt };
  }
}
