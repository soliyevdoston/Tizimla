import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { Mail, Phone, MapPin, Clock, Instagram, Youtube, Linkedin } from 'lucide-react';
import { Logo } from '@/components/shared/Logo';
import { TikTokIcon, TelegramIcon } from '@/components/shared/SocialIcons';

const SOCIALS: Array<{
  key: string;
  label: string;
  href: string;
  Icon: React.ComponentType<{ className?: string }>;
}> = [
  { key: 'in', label: 'Instagram', href: 'https://instagram.com/tizimla', Icon: Instagram },
  { key: 'tg', label: 'Telegram', href: 'https://t.me/tizimla', Icon: TelegramIcon },
  { key: 'yt', label: 'YouTube', href: 'https://youtube.com/@tizimla', Icon: Youtube },
  { key: 'li', label: 'LinkedIn', href: 'https://linkedin.com/company/tizimla', Icon: Linkedin },
  { key: 'tt', label: 'TikTok', href: 'https://tiktok.com/@tizimla', Icon: TikTokIcon },
];

export function Footer() {
  const t = useTranslations('footer');
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-32 overflow-hidden border-t border-line-subtle bg-bg-raised">
      {/* Yumshoq flame radial dekoratsiya */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-flame/40 to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 -top-32 h-72 w-72 rounded-full bg-flame/10 blur-3xl"
      />

      <div className="container-wide relative py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo size="lg" />
            <p className="mt-6 max-w-sm font-serif text-[22px] italic leading-snug text-ink-high">
              {t('tagline')}
            </p>
            <div className="mt-8 flex gap-2.5">
              {SOCIALS.map(({ key, label, href, Icon }) => (
                <a
                  key={key}
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={label}
                  title={label}
                  className="group grid h-10 w-10 place-items-center rounded-full border border-line bg-bg/40 text-ink-muted backdrop-blur transition-all hover:-translate-y-0.5 hover:border-flame hover:bg-flame/10 hover:text-flame"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-2 md:col-start-7">
            <h4 className="text-eyebrow uppercase text-ink-dim">{t('sections.studio')}</h4>
            <ul className="mt-5 space-y-3 text-[14px]">
              <li>
                <Link href="/studio" className="text-ink-muted transition-colors hover:text-ink-paper">
                  {t('links.about')}
                </Link>
              </li>
              <li>
                <Link href="/work" className="text-ink-muted transition-colors hover:text-ink-paper">
                  {t('links.work')}
                </Link>
              </li>
              <li>
                <Link href="/journal" className="text-ink-muted transition-colors hover:text-ink-paper">
                  {t('links.journal')}
                </Link>
              </li>
              <li>
                <Link href="/careers" className="text-ink-muted transition-colors hover:text-ink-paper">
                  {t('links.careers')}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-eyebrow uppercase text-ink-dim">{t('sections.services')}</h4>
            <ul className="mt-5 space-y-3 text-[14px]">
              <li>
                <Link href="/services/restaurant" className="text-ink-muted transition-colors hover:text-ink-paper">
                  {t('links.restaurant')}
                </Link>
              </li>
              <li>
                <Link href="/services/shop" className="text-ink-muted transition-colors hover:text-ink-paper">
                  {t('links.shop')}
                </Link>
              </li>
              <li>
                <Link href="/services/school" className="text-ink-muted transition-colors hover:text-ink-paper">
                  {t('links.school')}
                </Link>
              </li>
              <li>
                <Link href="/services/erp" className="text-ink-muted transition-colors hover:text-ink-paper">
                  {t('links.erp')}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-eyebrow uppercase text-ink-dim">{t('sections.contact')}</h4>
            <ul className="mt-5 space-y-3 text-[14px]">
              <li>
                <a href="mailto:hello@tizimla.uz" className="group inline-flex items-center gap-2 text-ink-muted transition-colors hover:text-ink-paper">
                  <Mail className="h-3.5 w-3.5 text-ink-dim group-hover:text-flame transition-colors" />
                  hello@tizimla.uz
                </a>
              </li>
              <li>
                <a href="tel:+998901234567" className="group inline-flex items-center gap-2 text-ink-muted transition-colors hover:text-ink-paper">
                  <Phone className="h-3.5 w-3.5 text-ink-dim group-hover:text-flame transition-colors" />
                  +998 90 123 45 67
                </a>
              </li>
              <li className="inline-flex items-center gap-2 text-ink-muted">
                <MapPin className="h-3.5 w-3.5 text-ink-dim" />
                {t('address')}
              </li>
              <li className="inline-flex items-center gap-2 text-ink-dim">
                <Clock className="h-3.5 w-3.5" />
                {t('hours')}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-line-subtle pt-8 text-[12px] text-ink-dim md:flex-row md:items-center">
          <p>© {year} Tizimla. {t('rights')}.</p>
          <p className="inline-flex items-center gap-1.5">
            <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-flame" />
            <span className="font-medium text-flame">{t('developed')}</span>
          </p>
          <div className="flex gap-4">
            <Link href="/privacy" className="transition-colors hover:text-ink-paper">{t('links.privacy')}</Link>
            <Link href="/terms" className="transition-colors hover:text-ink-paper">{t('links.terms')}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
