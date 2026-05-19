import { Injectable, ConflictException, NotFoundException, Logger } from '@nestjs/common';
import { randomBytes } from 'crypto';
import { PrismaService } from '../../prisma/prisma.service';
import { EmailService } from '../../integrations/email/email.service';
import { renderNewsletterEmail } from '../../integrations/email/templates/newsletter.template';
import type { SubscribeDto } from './dto/subscribe.dto';

@Injectable()
export class NewsletterService {
  private readonly logger = new Logger(NewsletterService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly email: EmailService,
  ) {}

  async subscribe(dto: SubscribeDto) {
    const existing = await this.prisma.newsletterSubscriber.findUnique({
      where: { email: dto.email },
    });

    if (existing) {
      if (existing.confirmed) {
        throw new ConflictException('This email is already subscribed');
      }
      // Tasdiqlanmaganlar uchun tasdiqlash xatini qayta yuborish
      await this.sendConfirmation(existing.email, existing.token!, dto.locale ?? existing.locale);
      return { message: 'Confirmation email resent' };
    }

    const token = randomBytes(32).toString('hex');
    await this.prisma.newsletterSubscriber.create({
      data: {
        email: dto.email,
        locale: dto.locale ?? 'uz',
        token,
        confirmed: false,
      },
    });

    await this.sendConfirmation(dto.email, token, dto.locale ?? 'uz');
    return { message: 'Confirmation email sent' };
  }

  async confirm(token: string) {
    const subscriber = await this.prisma.newsletterSubscriber.findUnique({
      where: { token },
    });

    if (!subscriber) throw new NotFoundException('Invalid or expired token');
    if (subscriber.confirmed) return { message: 'Already confirmed' };

    await this.prisma.newsletterSubscriber.update({
      where: { token },
      data: { confirmed: true, confirmedAt: new Date(), token: null },
    });

    return { message: 'Subscription confirmed' };
  }

  async unsubscribe(email: string) {
    await this.prisma.newsletterSubscriber.deleteMany({ where: { email } });
    return { message: 'Unsubscribed successfully' };
  }

  async sendTest(opts: {
    to: string;
    subject: string;
    body: string;
  }): Promise<{ sent: boolean }> {
    const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'https://tizimla.uz';
    const unsubUrl = `${appUrl}/uz/newsletter/unsubscribe?email=${encodeURIComponent(opts.to)}`;
    const html = renderNewsletterEmail({
      subject: opts.subject,
      body: opts.body,
      unsubscribeUrl: unsubUrl,
      locale: 'uz',
      siteUrl: appUrl,
    });

    try {
      await this.email.send({
        to: opts.to,
        subject: `[TEST] ${opts.subject}`,
        text: `${opts.body}\n\n---\nObunadan chiqish: ${unsubUrl}`,
        html,
      });
      return { sent: true };
    } catch (err) {
      this.logger.warn(`Test send failed: ${(err as Error).message}`);
      throw err;
    }
  }

  async broadcast(opts: {
    subject: string;
    body: string;
    locale?: 'uz' | 'ru' | 'en' | 'all';
  }): Promise<{ sent: number; failed: number; total: number }> {
    const where =
      opts.locale && opts.locale !== 'all'
        ? { confirmed: true, locale: opts.locale }
        : { confirmed: true };

    const subscribers = await this.prisma.newsletterSubscriber.findMany({
      where,
      select: { email: true, locale: true },
    });

    let sent = 0;
    let failed = 0;
    const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'https://tizimla.uz';

    // Yuborishni ketma-ket qilamiz — Resend rate-limit'ini bosib qolmaslik uchun
    for (const sub of subscribers) {
      const unsubUrl = `${appUrl}/${sub.locale}/newsletter/unsubscribe?email=${encodeURIComponent(sub.email)}`;
      const html = renderNewsletterEmail({
        subject: opts.subject,
        body: opts.body,
        unsubscribeUrl: unsubUrl,
        locale: sub.locale as 'uz' | 'ru' | 'en',
        siteUrl: appUrl,
      });
      try {
        await this.email.send({
          to: sub.email,
          subject: opts.subject,
          text: `${opts.body}\n\n---\nObunadan chiqish: ${unsubUrl}`,
          html,
        });
        sent++;
      } catch (err) {
        failed++;
        this.logger.warn(`Broadcast failed for ${sub.email}: ${(err as Error).message}`);
      }
    }

    this.logger.log(`Broadcast: ${sent} sent, ${failed} failed (total ${subscribers.length})`);
    return { sent, failed, total: subscribers.length };
  }

  async exportCsv(): Promise<string> {
    const subscribers = await this.prisma.newsletterSubscriber.findMany({
      where: { confirmed: true },
      orderBy: { createdAt: 'desc' },
      select: { email: true, locale: true, confirmedAt: true, createdAt: true },
    });

    const headers = ['email', 'locale', 'confirmedAt', 'createdAt'];
    const rows = subscribers.map((s) =>
      [
        s.email,
        s.locale,
        s.confirmedAt?.toISOString() ?? '',
        s.createdAt.toISOString(),
      ]
        .map((v) => `"${String(v).replace(/"/g, '""')}"`)
        .join(','),
    );

    return [headers.join(','), ...rows].join('\n');
  }

  async adminList(page = 1, limit = 50) {
    const skip = (page - 1) * limit;
    const [items, total] = await Promise.all([
      this.prisma.newsletterSubscriber.findMany({
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
        select: { id: true, email: true, locale: true, confirmed: true, confirmedAt: true, createdAt: true },
      }),
      this.prisma.newsletterSubscriber.count(),
    ]);

    return { items, meta: { page, limit, total, pages: Math.ceil(total / limit) } };
  }

  private async sendConfirmation(email: string, token: string, locale: string) {
    const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'https://tizimla.uz';
    const confirmUrl = `${appUrl}/${locale}/newsletter/confirm?token=${token}`;

    const subjects = {
      uz: 'Obunani tasdiqlang — Tizimla',
      ru: 'Подтвердите подписку — Tizimla',
      en: 'Confirm your subscription — Tizimla',
    } as const;
    const bodies = {
      uz: `Salom! Tizimla yangiliklar ro'yxatiga qo'shilishni tasdiqlash uchun quyidagi havolani bosing:\n\n${confirmUrl}\n\nAgar siz bu so'rov qilmagan bo'lsangiz — xabarni e'tiborsiz qoldiring.`,
      ru: `Здравствуйте! Нажмите на ссылку ниже, чтобы подтвердить подписку на рассылку Tizimla:\n\n${confirmUrl}\n\nЕсли вы не подписывались — просто проигнорируйте это письмо.`,
      en: `Hi! Click the link below to confirm your Tizimla newsletter subscription:\n\n${confirmUrl}\n\nIf you didn't request this — ignore this email.`,
    } as const;

    const key = (locale === 'uz' || locale === 'ru' || locale === 'en' ? locale : 'uz') as keyof typeof subjects;

    try {
      await this.email.send({
        to: email,
        subject: subjects[key],
        text: bodies[key],
      });
    } catch (err) {
      this.logger.warn(`Newsletter confirm email failed: ${(err as Error).message}`);
    }
  }
}
