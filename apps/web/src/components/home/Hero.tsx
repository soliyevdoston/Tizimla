import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { ArrowUpRight, ArrowDown } from 'lucide-react';

/**
 * Hero — server-rendered with CSS-only entrance animations.
 * Above the fold means we want the content visible without JS;
 * Tailwind `animate-fade-up` enhances after paint via CSS keyframes.
 */
export function Hero() {
  const t = useTranslations('hero');

  return (
    <section className="relative min-h-[100svh] overflow-hidden pt-28 md:pt-32">
      <div className="pointer-events-none absolute inset-0 bg-paper-fade" aria-hidden />
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-70" aria-hidden />

      <div
        className="pointer-events-none absolute -top-32 left-[10%] h-[460px] w-[460px] rounded-full bg-flame/15 blur-[120px] animate-orb-float"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-20 right-[5%] h-[520px] w-[520px] rounded-full bg-sea/20 blur-[140px] animate-orb-float"
        style={{ animationDelay: '4s' }}
        aria-hidden
      />

      <div className="container-wide relative">
        <div className="mb-10 inline-flex items-center gap-2.5 rounded-full border border-line bg-bg-card/60 px-3.5 py-1.5 backdrop-blur-md animate-fade-up [animation-delay:50ms] [animation-fill-mode:both]">
          <span className="relative grid h-2 w-2 place-items-center">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-flame opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-flame" />
          </span>
          <span className="text-[12px] uppercase tracking-[0.18em] text-ink-muted">
            {t('tag')}
          </span>
        </div>

        <h1 className="max-w-[14ch] font-serif text-display-lg text-ink-paper text-balance animate-fade-up [animation-delay:150ms] [animation-fill-mode:both]">
          <span>{t('title_lead')}</span>{' '}
          <em className="italic text-flame">{t('title_accent')}</em>
        </h1>

        <p className="mt-8 max-w-xl text-[18px] leading-relaxed text-ink-muted text-pretty animate-fade-up [animation-delay:300ms] [animation-fill-mode:both]">
          {t('subtitle')}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-3 animate-fade-up [animation-delay:450ms] [animation-fill-mode:both]">
          <Link href="/work" className="btn-flame group">
            <span>{t('cta_primary')}</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
          <Link href="/contact" className="btn-ghost">
            {t('cta_secondary')}
          </Link>
        </div>

        <div className="absolute inset-x-0 bottom-12 flex items-center justify-center text-ink-dim">
          <span className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em]">
            Scroll <ArrowDown className="h-3 w-3 animate-bounce" />
          </span>
        </div>
      </div>
    </section>
  );
}
