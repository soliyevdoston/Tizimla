import Link from 'next/link';
import { unstable_setRequestLocale } from 'next-intl/server';
import { ArrowUpRight } from 'lucide-react';

export const metadata = { title: 'Journal' };

export default function JournalPage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);

  return (
    <section className="container-tight pt-32 pb-28 md:pt-44 md:pb-40">
      <span className="eyebrow mb-6 block">
        <span className="mr-2 inline-block h-px w-6 align-middle bg-flame" />
        Journal
      </span>
      <h1 className="font-serif text-display text-ink-paper text-balance">
        Hikoyalar, qaydlar va eksperimentlar.
      </h1>
      <p className="mt-6 max-w-xl text-[18px] text-ink-muted text-pretty">
        Jurnalimiz hozirgina ochilmoqda. Birinchi maqolalar 2026-yil iyunidan boshlab — ish jarayonlari, texnik
        qaydlar va biz o'rgangan saboqlar.
      </p>

      <div className="mt-16 flex flex-col items-start gap-6 rounded-3xl border border-line bg-bg-raised p-10 md:flex-row md:items-center md:justify-between md:p-14">
        <div>
          <h2 className="font-serif text-h3 italic text-ink-paper">Tez orada</h2>
          <p className="mt-2 max-w-lg text-[15px] text-ink-muted">
            Yangiliklarni birinchi bo'lib olish uchun bizga yozing.
          </p>
        </div>
        <Link href="/contact" className="btn-flame group">
          Xabardor bo'lish
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </section>
  );
}
