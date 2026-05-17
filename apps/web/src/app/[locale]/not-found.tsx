import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function LocaleNotFound() {
  return (
    <section className="container-tight flex min-h-[80vh] flex-col items-center justify-center pb-28 text-center">
      <span className="eyebrow mb-8 block text-center">
        <span className="mr-2 inline-block h-px w-6 align-middle bg-flame" />
        404
      </span>

      <h1 className="font-serif text-display italic text-ink-paper leading-[0.95] text-balance">
        Sahifa<br />topilmadi.
      </h1>

      <p className="mt-8 max-w-md text-[18px] text-ink-muted text-balance">
        Bu sahifa mavjud emas yoki boshqa manzilga ko'chirilgan.
      </p>

      <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row">
        <Link href="/" className="btn-flame group">
          Bosh sahifa
        </Link>
        <Link href="/contact" className="btn-ghost group">
          <ArrowLeft className="h-4 w-4" />
          Bog'lanish
        </Link>
      </div>

      <div className="mt-24 font-mono text-[13px] text-ink-dim opacity-30 select-none">
        tizimla.uz · 404
      </div>
    </section>
  );
}
