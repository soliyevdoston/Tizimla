import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Resend } from 'resend';

@Injectable()
export class EmailService implements OnModuleInit {
  private readonly logger = new Logger(EmailService.name);
  private resend?: Resend;
  private from?: string;

  constructor(private readonly config: ConfigService) {}

  onModuleInit() {
    const apiKey = this.config.get<string>('RESEND_API_KEY');
    this.from = this.config.get<string>('EMAIL_FROM') ?? 'hello@tizimla.uz';

    if (!apiKey) {
      this.logger.warn('Email disabled — set RESEND_API_KEY');
      return;
    }
    this.resend = new Resend(apiKey);
    this.logger.log('Email service initialized');
  }

  async send(opts: { to: string; subject: string; text: string; html?: string }): Promise<void> {
    if (!this.resend || !this.from) return;
    try {
      await this.resend.emails.send({
        from: this.from,
        to: opts.to,
        subject: opts.subject,
        text: opts.text,
        ...(opts.html ? { html: opts.html } : {}),
      });
    } catch (err) {
      this.logger.error('Resend send failed', err as Error);
    }
  }

  async sendLeadThankYou(to: string, name: string): Promise<void> {
    if (!this.resend || !this.from) return;
    try {
      await this.resend.emails.send({
        from: this.from,
        to,
        subject: 'Rahmat — Tizimla',
        html: this.renderThankYou(name),
      });
    } catch (err) {
      this.logger.error('Resend send failed', err as Error);
    }
  }

  private renderThankYou(name: string): string {
    return `
      <div style="font-family:-apple-system,BlinkMacSystemFont,sans-serif;background:#0F0907;color:#ECE5D3;padding:48px 24px;">
        <table cellpadding="0" cellspacing="0" style="max-width:520px;margin:0 auto;background:#1B1712;border:1px solid #3D362E;border-radius:24px;padding:40px;">
          <tr><td>
            <p style="font-family:Georgia,serif;font-style:italic;font-size:32px;line-height:1.1;margin:0 0 16px;color:#ECE5D3;">
              Rahmat, ${name}!
            </p>
            <p style="font-size:16px;line-height:1.6;color:#A19686;margin:0 0 24px;">
              Sizning xabaringizni oldik. 1 ish kuni ichida bog'lanamiz — odatda ancha tezroq.
            </p>
            <p style="font-size:14px;color:#8D8170;margin:32px 0 0;border-top:1px solid #3D362E;padding-top:24px;">
              <span style="color:#A56A3A;">●</span>&nbsp; Tizimla &nbsp;·&nbsp; tizimla.uz
            </p>
          </td></tr>
        </table>
      </div>
    `;
  }
}
