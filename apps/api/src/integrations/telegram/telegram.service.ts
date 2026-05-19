import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Telegraf } from 'telegraf';
import type { Lead } from '@prisma/client';

@Injectable()
export class TelegramService implements OnModuleInit {
  private readonly logger = new Logger(TelegramService.name);
  private bot?: Telegraf;
  private managerChatId?: string;

  constructor(private readonly config: ConfigService) {}

  onModuleInit() {
    const token = this.config.get<string>('TELEGRAM_BOT_TOKEN');
    this.managerChatId = this.config.get<string>('TELEGRAM_MANAGER_CHAT_ID');

    if (!token || !this.managerChatId) {
      this.logger.warn('Telegram disabled — set TELEGRAM_BOT_TOKEN + TELEGRAM_MANAGER_CHAT_ID');
      return;
    }

    this.bot = new Telegraf(token);
    this.logger.log('Telegram bot initialized');
  }

  async sendMessage(chatId: number | string, text: string): Promise<void> {
    if (!this.bot) return;
    try {
      await this.bot.telegram.sendMessage(chatId, text);
    } catch (err) {
      this.logger.error(`Telegram sendMessage failed: ${(err as Error).message}`);
    }
  }

  async notifyManagerOfLead(lead: Lead): Promise<void> {
    if (!this.bot || !this.managerChatId) return;

    const text = [
      '🔥 *Yangi lead*',
      '',
      `👤 Ism: ${this.escape(lead.name)}`,
      `📞 Tel: ${this.escape(lead.phone)}`,
      `✉️ Email: ${this.escape(lead.email ?? '—')}`,
      `🏢 Kompaniya: ${this.escape(lead.company ?? '—')}`,
      `💼 Loyiha: ${this.escape(lead.projectType ?? '—')}`,
      `💰 Byudjet: ${this.escape(lead.budget ?? '—')}`,
      `📡 Manba: ${lead.source}`,
      '',
      `📝 *Xabar:*`,
      this.escape(lead.message),
    ].join('\n');

    try {
      await this.bot.telegram.sendMessage(this.managerChatId, text, {
        parse_mode: 'Markdown',
      });
    } catch (err) {
      this.logger.error('Telegram notify failed', err as Error);
    }
  }

  private escape(s: string): string {
    return s.replace(/([_*`[\]()])/g, '\\$1');
  }
}
