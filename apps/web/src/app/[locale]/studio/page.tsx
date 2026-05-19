import Link from 'next/link';
import { unstable_setRequestLocale, getTranslations } from 'next-intl/server';
import { ArrowUpRight } from 'lucide-react';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  const t = await getTranslations({ locale, namespace: 'studio' });
  return { title: t('title') };
}

export default async function StudioPage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  const t = await getTranslations('studio');
  const values = t.raw('values') as Array<{ title: string; body: string }>;

  const team = [
    { name: 'Sardor K.', role: 'Asoschi · Sistemashunos' },
    { name: 'Madina Y.', role: 'Dizayn yetakchisi' },
    { name: 'Aziz R.', role: 'Backend muhandisi' },
    { name: 'Dilshod M.', role: 'Mobil muhandis' },
  ];

  return (
    <article>
      {/* Hero */}
      <section className="container-wide pt-32 pb-20 md:pt-44 md:pb-32">
        <span className="eyebrow mb-6 block">
          <span className="mr-2 inline-block h-px w-6 align-middle bg-flame" />
          {t('eyebrow')}
        </span>
        <h1 className="max-w-5xl font-serif text-display-lg text-ink-paper text-balance">
          {t('title')}
        </h1>
        <p className="mt-10 max-w-2xl text-[20px] leading-relaxed text-ink-muted text-pretty">
          {t('lead')}
        </p>
      </section>

      {/* Story */}
      <section className="container-wide pb-28 md:pb-40">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="font-serif text-h2 text-ink-paper">{t('story_title')}</h2>
          </div>
          <p className="md:col-span-8 text-[19px] leading-relaxed text-ink-muted text-pretty">
            {t('story_body')}
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="bg-bg-raised border-y border-line-subtle">
        <div className="container-wide py-28 md:py-36">
          <h2 className="mb-14 font-serif text-h1 text-ink-paper">{t('values_title')}</h2>
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-2">
            {values.map((v, i) => (
              <div key={v.title} className="flex flex-col gap-4 bg-bg-card p-8 md:p-12">
                <span className="font-mono text-[12px] uppercase tracking-[0.2em] text-flame">
                  0{i + 1}
                </span>
                <h3 className="font-serif text-[32px] italic text-ink-paper">{v.title}</h3>
                <p className="text-[16px] leading-relaxed text-ink-muted text-pretty">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="container-wide py-28 md:py-40">
        <div className="mb-14 max-w-2xl">
          <h2 className="font-serif text-h1 text-ink-paper">{t('team_title')}</h2>
          <p className="mt-4 text-[18px] text-ink-muted">{t('team_subtitle')}</p>
        </div>

        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-4">
          {team.map((m) => (
            <div key={m.name} className="flex flex-col gap-4 bg-bg-card p-7">
              <div className="grid aspect-square w-full place-items-center rounded-2xl bg-gradient-to-br from-flame/20 via-flame/5 to-transparent">
                <span className="font-serif text-[64px] italic text-flame">
                  {m.name.charAt(0)}
                </span>
              </div>
              <div>
                <div className="font-serif text-[20px] italic text-ink-paper">{m.name}</div>
                <div className="text-[12px] text-ink-muted">{m.role}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container-wide pb-32">
        <div className="flex flex-col items-start gap-8 rounded-3xl border border-line bg-bg-card p-12 md:p-20">
          <h2 className="max-w-3xl font-serif text-display text-ink-paper text-balance">
            {t('cta_title')}
          </h2>
          <Link href="/contact" className="btn-flame group">
            Bog'lanish
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </section>
    </article>
  );
}
