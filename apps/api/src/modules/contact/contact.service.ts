import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { LeadSource } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { TelegramService } from '../../integrations/telegram/telegram.service';
import { EmailService } from '../../integrations/email/email.service';
import { CreateContactDto } from './dto/create-contact.dto';

@Injectable()
export class ContactService {
  private readonly logger = new Logger(ContactService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly telegram: TelegramService,
    private readonly email: EmailService,
  ) {}

  async submit(dto: CreateContactDto, meta: { ip?: string; userAgent?: string }) {
    if (!dto.consent) {
      throw new BadRequestException('Roziligingiz kerak');
    }
    // TODO: turnstileToken'ni Cloudflare orqali tekshirish

    const lead = await this.prisma.lead.create({
      data: {
        name: dto.name,
        email: dto.email,
        phone: dto.phone,
        company: dto.company,
        projectType: dto.projectType,
        budget: dto.budget,
        message: dto.message,
        source: LeadSource.CONTACT_FORM,
        ipAddress: meta.ip,
        userAgent: meta.userAgent,
      },
    });

    await this.prisma.leadEvent.create({
      data: { leadId: lead.id, type: 'CREATED', toValue: 'CONTACT_FORM' },
    });

    this.logger.log(`Contact form lead: ${lead.id}`);

    // Yuborib tashlab keting — javobni bloklamasligi kerak
    void this.telegram.notifyManagerOfLead(lead);
    if (dto.email) void this.email.sendLeadThankYou(dto.email, dto.name);

    return { id: lead.id, ok: true };
  }
}
