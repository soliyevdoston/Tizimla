import {
  Body,
  Controller,
  ForbiddenException,
  Headers,
  HttpCode,
  Logger,
  Post,
} from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { Public } from '../../common/decorators/public.decorator';
import { PrismaService } from '../../prisma/prisma.service';
import { TelegramService } from '../../integrations/telegram/telegram.service';
import { LeadSource } from '@prisma/client';

type TelegramUpdate = {
  message?: {
    chat: { id: number; type: string };
    from?: { id: number; username?: string; first_name?: string };
    text?: string;
    contact?: { phone_number: string; first_name?: string };
  };
};

@ApiTags('webhooks')
@Controller('webhooks')
export class WebhooksController {
  private readonly logger = new Logger(WebhooksController.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly telegram: TelegramService,
  ) {}

  @Public()
  @Post('telegram')
  @HttpCode(200)
  @Throttle({ default: { limit: 60, ttl: 60_000 } })
  @ApiOperation({ summary: 'Telegram bot webhook receiver' })
  async telegramUpdate(
    @Body() update: TelegramUpdate,
    @Headers('x-telegram-bot-api-secret-token') secret?: string,
  ) {
    const expected = process.env.TELEGRAM_WEBHOOK_SECRET;
    if (expected && secret !== expected) {
      throw new ForbiddenException('Invalid webhook secret');
    }

    const msg = update.message;
    if (!msg) return { ok: true };

    // /start buyrug'i — salomlashish
    if (msg.text === '/start') {
      await this.telegram.sendMessage(
        msg.chat.id,
        "Salom! Tizimla botiga xush kelibsiz. Iltimos, telefon raqamingizni yuboring — menejerimiz bog'lanadi.",
      );
      return { ok: true };
    }

    // Kontakt ulashildi — leadga aylantirish
    if (msg.contact?.phone_number) {
      try {
        const lead = await this.prisma.lead.create({
          data: {
            name: msg.contact.first_name ?? msg.from?.first_name ?? 'Telegram user',
            phone: msg.contact.phone_number,
            message: `Telegram bot orqali: @${msg.from?.username ?? msg.from?.id ?? 'unknown'}`,
            source: LeadSource.BOT,
          },
        });
        await this.prisma.leadEvent.create({
          data: { leadId: lead.id, type: 'CREATED', toValue: 'BOT' },
        });
        void this.telegram.notifyManagerOfLead(lead);
        await this.telegram.sendMessage(
          msg.chat.id,
          "Rahmat! Ma'lumotlaringizni oldik. Menejerimiz tez orada bog'lanadi.",
        );
        this.logger.log(`Lead captured via Telegram: ${lead.id}`);
      } catch (err) {
        this.logger.error('Telegram lead capture failed', err as Error);
      }
    }

    return { ok: true };
  }
}
