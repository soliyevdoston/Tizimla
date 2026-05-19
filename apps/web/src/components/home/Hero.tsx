import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { ArrowUpRight, ArrowDown, Shield, Clock, MapPin } from 'lucide-react';

const TRUST = [
  { Icon: Shield, label: '100% lokal jamoa' },
  { Icon: Clock, label: '1 ish kuni javob' },
  { Icon: MapPin, label: "Toshkent · O'zbekiston" },
];

export function Hero() {
  const t = useTranslations('hero');
  const marquee = t.raw('marquee') as string[];

  return (
    <section className="relative min-h-[100svh] overflow-hidden pt-28 md:pt-36">
      {/* Fon: paper-fade + nozik grid */}
      <div className="pointer-events-none absolute inset-0 bg-paper-fade" aria-hidden />
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-40" aria-hidden />

      {/* Yumshoq teal radial — sahifa quyi-chap burchakda */}
      <div
        className="pointer-events-none absolute -top-32 -left-32 h-[640px] w-[640px] rounded-full bg-flame/15 blur-[160px] animate-orb-float"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-40 -right-32 h-[720px] w-[720px] rounded-full bg-sea/18 blur-[180px] animate-orb-float"
        style={{ animationDelay: '6s' }}
        aria-hidden
      />

      {/* Yon vertikal aksent */}
      <div
        className="pointer-events-none absolute left-0 top-[30%] h-40 w-px bg-gradient-to-b from-transparent via-flame/40 to-transparent"
        aria-hidden
      />

      <div className="container-wide relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr,1fr] lg:gap-20">
          {/* Chap: matn */}
          <div>
            {/* Badge */}
            <div className="mb-9 inline-flex items-center gap-2.5 rounded-full border border-flame/30 bg-flame/10 px-3.5 py-1.5 backdrop-blur-md animate-fade-up [animation-delay:50ms] [animation-fill-mode:both]">
              <span className="relative grid h-2 w-2 place-items-center">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-flame opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-flame" />
              </span>
              <span className="text-[11px] uppercase tracking-[0.2em] text-flame-light">
                {t('tag')}
              </span>
            </div>

            {/* Sarlavha */}
            <h1 className="max-w-[18ch] font-serif text-display-lg leading-[0.95] text-ink-paper text-balance animate-fade-up [animation-delay:150ms] [animation-fill-mode:both]">
              <span>{t('title_lead')}</span>{' '}
              <em className="italic text-flame">{t('title_accent')}</em>
            </h1>

            {/* Tavsif */}
            <p className="mt-8 max-w-xl text-[18px] leading-relaxed text-ink-muted text-pretty animate-fade-up [animation-delay:300ms] [animation-fill-mode:both]">
              {t('subtitle')}
            </p>

            {/* CTA tugmalari */}
            <div className="mt-10 flex flex-wrap items-center gap-3 animate-fade-up [animation-delay:450ms] [animation-fill-mode:both]">
              <Link href="/work" className="btn-flame group">
                <span>{t('cta_primary')}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <Link href="/contact" className="btn-ghost">
                {t('cta_secondary')}
              </Link>
            </div>

            {/* Trust signal — kichik inline pillilar */}
            <div className="mt-10 flex flex-wrap gap-2 animate-fade-up [animation-delay:600ms] [animation-fill-mode:both]">
              {TRUST.map(({ Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-bg-card/60 px-3 py-1.5 text-[12px] text-ink-muted backdrop-blur"
                >
                  <Icon className="h-3 w-3 text-flame" strokeWidth={1.75} />
                  {label}
                </span>
              ))}
            </div>
          </div>

          {/* O'ng: dashboard preview kartochkasi (lg+) */}
          <div className="relative hidden lg:block animate-fade-up [animation-delay:350ms] [animation-fill-mode:both]">
            <DashboardMockup />
          </div>
        </div>

        {/* Marquee: sohalar */}
        <div className="relative mt-20 overflow-hidden border-y border-line-subtle py-5 animate-fade-up [animation-delay:750ms] [animation-fill-mode:both]">
          {/* Chap-o'ng yumshoq fade */}
          <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-bg to-transparent" />
          <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-bg to-transparent" />

          <div className="flex animate-marquee gap-12 whitespace-nowrap">
            {[...marquee, ...marquee].map((item, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-3 font-serif italic text-[18px] text-ink-dim"
              >
                <span className="h-1 w-1 rounded-full bg-flame/60" />
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Pastga ko'rsatgich */}
        <div className="mt-10 flex items-center justify-center text-ink-dim">
          <span className="flex items-center gap-2 text-[11px] uppercase tracking-[0.25em]">
            Pastga <ArrowDown className="h-3 w-3 animate-bounce" />
          </span>
        </div>
      </div>
    </section>
  );
}

/* "Live" dashboard preview — kartochka shaklida brauzer oynasi + ichida ish */
function DashboardMockup() {
  return (
    <div className="relative">
      {/* Yumshoq glow */}
      <div className="absolute -inset-8 rounded-[40px] bg-flame/8 blur-3xl" aria-hidden />

      {/* Brauzer oynasi chrome */}
      <div className="relative rounded-2xl border border-line bg-bg-card/90 shadow-card backdrop-blur-md">
        {/* Yuqori bar — traffic lights */}
        <div className="flex items-center gap-2 border-b border-line-subtle px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          <span className="ml-3 inline-flex items-center gap-1.5 rounded-md bg-bg/50 px-2.5 py-1 font-mono text-[10px] text-ink-dim">
            <span className="h-1 w-1 rounded-full bg-flame" />
            tizimla.uz/dashboard
          </span>
        </div>

        {/* Kontent qismi */}
        <div className="space-y-4 p-5">
          {/* Sarlavha qatori */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-wider text-ink-dim">Bu oy</p>
              <p className="mt-1 font-serif text-[24px] italic text-ink-paper">
                Daromad <span className="text-flame">+40%</span>
              </p>
            </div>
            <span className="flex items-center gap-1.5 rounded-full bg-flame/10 px-2.5 py-1 text-[10px] font-medium text-flame">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-flame" />
              JONLI
            </span>
          </div>

          {/* Ustunli diagramma (CSS bars) */}
          <div className="flex h-24 items-end gap-2 rounded-lg border border-line-subtle bg-bg/40 p-3">
            {[42, 58, 51, 67, 49, 73, 88].map((h, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-1">
                <div
                  className={`w-full rounded-sm transition-all ${
                    i === 6 ? 'bg-flame' : 'bg-flame/30'
                  }`}
                  style={{ height: `${h}%` }}
                />
                <span className="font-mono text-[8px] text-ink-dim">
                  {['D', 'S', 'C', 'P', 'J', 'S', 'Y'][i]}
                </span>
              </div>
            ))}
          </div>

          {/* Pastdagi 3 ta mini-stat */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { l: 'Buyurtma', v: '1,240', t: '+12%' },
              { l: 'Mijoz', v: '847', t: '+8%' },
              { l: "O'rtacha", v: '₽180k', t: '+22%' },
            ].map((s) => (
              <div
                key={s.l}
                className="rounded-lg border border-line-subtle bg-bg/40 p-2.5"
              >
                <p className="text-[9px] uppercase tracking-wider text-ink-dim">{s.l}</p>
                <p className="mt-1 font-serif text-[15px] text-ink-paper tabular-nums">
                  {s.v}
                </p>
                <p className="text-[9px] text-flame tabular-nums">{s.t}</p>
              </div>
            ))}
          </div>

          {/* Yangi buyurtma "live" yo'lakcha */}
          <div className="flex items-center gap-3 rounded-lg border border-flame/30 bg-flame/5 px-3 py-2.5">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-flame/15">
              <span className="h-2 w-2 animate-pulse rounded-full bg-flame" />
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-[11px] text-ink-paper">Yangi buyurtma · #4821</p>
              <p className="text-[10px] text-ink-dim">Plov tarkibi · 2 daqiqa oldin</p>
            </div>
            <span className="font-mono text-[11px] text-flame">₽45k</span>
          </div>
        </div>
      </div>

      {/* Pastdagi qo'shimcha decorativ kartochkasi */}
      <div className="absolute -bottom-6 -right-4 hidden rounded-xl border border-line bg-bg-card/90 px-3 py-2 shadow-lg backdrop-blur-md xl:block">
        <p className="text-[10px] uppercase tracking-wider text-ink-dim">Onlayn</p>
        <p className="mt-0.5 font-serif text-[16px] italic text-ink-paper">
          3 filial
        </p>
      </div>
    </div>
  );
}
