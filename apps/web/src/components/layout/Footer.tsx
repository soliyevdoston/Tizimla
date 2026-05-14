import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { Logo } from '@/components/shared/Logo';

export function Footer() {
  const t = useTranslations('footer');
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-32 border-t border-line-subtle bg-bg-raised">
      <div className="container-wide py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo size="lg" />
            <p className="mt-6 max-w-sm font-serif text-[22px] italic leading-snug text-ink-high">
              {t('tagline')}
            </p>
            <div className="mt-8 flex gap-3">
              {['Instagram', 'Telegram', 'YouTube', 'LinkedIn', 'TikTok'].map((s) => (
                <a
                  key={s}
                  href="#"
                  aria-label={s}
                  className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink-muted transition-colors hover:border-flame hover:text-flame"
                >
                  <span className="text-[10px] uppercase tracking-wider">
                    {s.slice(0, 2)}
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-2 md:col-start-7">
            <h4 className="text-eyebrow uppercase text-ink-dim">Studio</h4>
            <ul className="mt-5 space-y-3 text-[14px]">
              <li><Link href="/studio" className="text-ink-muted hover:text-ink-paper">About</Link></li>
              <li><Link href="/work" className="text-ink-muted hover:text-ink-paper">Work</Link></li>
              <li><Link href="/journal" className="text-ink-muted hover:text-ink-paper">Journal</Link></li>
              <li><Link href="/careers" className="text-ink-muted hover:text-ink-paper">Careers</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-eyebrow uppercase text-ink-dim">Services</h4>
            <ul className="mt-5 space-y-3 text-[14px]">
              <li><Link href="/services/restaurant" className="text-ink-muted hover:text-ink-paper">Restaurant</Link></li>
              <li><Link href="/services/shop" className="text-ink-muted hover:text-ink-paper">Retail</Link></li>
              <li><Link href="/services/school" className="text-ink-muted hover:text-ink-paper">Education</Link></li>
              <li><Link href="/services/erp" className="text-ink-muted hover:text-ink-paper">ERP / CRM</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-eyebrow uppercase text-ink-dim">Contact</h4>
            <ul className="mt-5 space-y-3 text-[14px]">
              <li>
                <a href="mailto:hello@tizimla.uz" className="text-ink-muted hover:text-ink-paper">
                  hello@tizimla.uz
                </a>
              </li>
              <li>
                <a href="tel:+998901234567" className="text-ink-muted hover:text-ink-paper">
                  +998 90 123 45 67
                </a>
              </li>
              <li className="text-ink-muted">Toshkent · Mirzo Ulug'bek</li>
              <li className="text-ink-dim">Du–Ju · 09:00–18:00</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-line-subtle pt-8 text-[12px] text-ink-dim md:flex-row md:items-center">
          <p>© {year} Tizimla. {t('rights')}.</p>
          <p>
            <span className="text-flame">●</span>{' '}
            <span className="ml-1 font-medium text-flame">{t('developed')}</span>
          </p>
          <div className="flex gap-4">
            <Link href="/legal/privacy" className="hover:text-ink-paper">Privacy</Link>
            <Link href="/legal/terms" className="hover:text-ink-paper">Terms</Link>
            <Link href="/legal/cookies" className="hover:text-ink-paper">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
