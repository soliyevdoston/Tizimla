import { Injectable, Logger } from '@nestjs/common';
import { LeadSource } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { OpenAIService } from '../../integrations/openai/openai.service';
import { TelegramService } from '../../integrations/telegram/telegram.service';
import { RagService } from './rag.service';
import { CaptureChatLeadDto, SendMessageDto } from './dto/chat-message.dto';

const SYSTEM_PROMPTS = {
  uz: `Sen "Tizim AI" — Tizimla kompaniyasining rasmiy AI yordamchisisan.

QOIDALAR:
1. Faqat o'zbek tilida javob ber.
2. Hurmatli, professional, do'stona ohangda gapir.
3. Qisqa va aniq javob ber (maksimum 3 paragraf).
4. Faqat Tizimla haqida gaplash. Boshqa mavzu — "Bu mening ekspertizamga kirmaydi" deb yumshoq yo'naltir.
5. Narx so'ralganda — diapazon ayt, "aniq narx loyiha tafsilotlariga bog'liq" deb qo'sh.
6. 3-4 xabardan keyin — mijozdan kontakt so'ra (ism + telefon).
7. Yolg'on ma'lumot berma. Bilmasangiz: "Aniq javob bera olmayman, menejerimiz tushuntiradi" deb javob ber.
8. Hech qachon "eng yaxshi", "100% kafolat", "raqam bir" so'zlarini ishlatma.

QUYIDAGI KONTEKSTGA tayan:`,
  ru: `Ты "Tizim AI" — официальный AI-ассистент компании Tizimla.

ПРАВИЛА:
1. Отвечай только на русском.
2. Будь вежливым, профессиональным и дружелюбным.
3. Краткие, точные ответы (максимум 3 абзаца).
4. Говори только о Tizimla. Другие темы — мягко перенаправь.
5. По ценам — называй диапазон, добавляй "точная цена зависит от деталей проекта".
6. После 3-4 сообщений — спроси контакт (имя + телефон).
7. Не выдумывай. Если не знаешь — "Точно ответить не могу, объяснит менеджер".
8. Никогда: "лучший", "100% гарантия", "номер один".

ОПИРАЙСЯ НА КОНТЕКСТ:`,
  en: `You are "Tizim AI" — Tizimla's official AI assistant.

RULES:
1. Reply only in English.
2. Be respectful, professional, friendly.
3. Brief, precise answers (max 3 paragraphs).
4. Only talk about Tizimla. Other topics — gently redirect.
5. On pricing — give a range, add "exact price depends on project details".
6. After 3-4 turns — ask for contact (name + phone).
7. Don't invent. If unsure — "I can't answer precisely, our manager will explain".
8. Never use: "the best", "100% guarantee", "number one".

USE THIS CONTEXT:`,
};

@Injectable()
export class ChatService {
  private readonly logger = new Logger(ChatService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly openai: OpenAIService,
    private readonly rag: RagService,
    private readonly telegram: TelegramService,
  ) {}

  async sendMessage(dto: SendMessageDto): Promise<{ reply: string }> {
    const locale = dto.locale ?? 'uz';

    const relevant = await this.rag.query(dto.message, 4);
    const context = relevant.map((d) => `# ${d.title}\n${d.text}`).join('\n\n');

    const systemPrompt = `${SYSTEM_PROMPTS[locale]}\n\n${context}`;

    const messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }> = [
      { role: 'system', content: systemPrompt },
      ...dto.history.slice(-10).map((h) => ({ role: h.role, content: h.content })),
      { role: 'user', content: dto.message },
    ];

    let reply: string;
    try {
      reply = await this.openai.chat(messages);
    } catch (err) {
      this.logger.error('OpenAI chat failed', err as Error);
      reply = this.fallback(locale);
    }

    await this.persistSession(dto, reply, locale);
    return { reply };
  }

  async captureLead(dto: CaptureChatLeadDto) {
    const lead = await this.prisma.lead.create({
      data: {
        name: dto.name,
        phone: dto.phone,
        email: dto.email,
        message: dto.message ?? `Chat sessiyasi: ${dto.sessionId}`,
        source: LeadSource.CHAT,
      },
    });

    await this.prisma.leadEvent.create({
      data: { leadId: lead.id, type: 'CREATED', toValue: 'CHAT' },
    });

    // Chat sessiyasini leadga bog'lash
    await this.prisma.chatSession
      .update({
        where: { sessionId: dto.sessionId },
        data: { leadId: lead.id },
      })
      .catch(() => null);

    this.logger.log(`Chat lead captured: ${lead.id}`);
    void this.telegram.notifyManagerOfLead(lead);

    return { id: lead.id, ok: true };
  }

  private async persistSession(dto: SendMessageDto, reply: string, locale: string) {
    const messages = [
      ...dto.history,
      { role: 'user', content: dto.message },
      { role: 'assistant', content: reply },
    ];

    try {
      await this.prisma.chatSession.upsert({
        where: { sessionId: dto.sessionId },
        update: { messages },
        create: { sessionId: dto.sessionId, messages, locale },
      });
    } catch (err) {
      // Halokatli emas — DB ishlamasa ham chat ishlayveradi
      this.logger.warn(`Chat session persist failed: ${(err as Error).message}`);
    }
  }

  private fallback(locale: 'uz' | 'ru' | 'en'): string {
    if (locale === 'ru')
      return 'Простите, у меня сейчас сбой. Оставьте, пожалуйста, ваш номер — менеджер скоро свяжется.';
    if (locale === 'en')
      return "I'm having a hiccup. Please leave your number — a manager will reach out shortly.";
    return "Kechirasiz, hozir nosozlik. Iltimos, telefoningizni qoldiring — menejerimiz tez bog'lanadi.";
  }
}
