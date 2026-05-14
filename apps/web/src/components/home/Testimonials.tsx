'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

export function Testimonials() {
  const t = useTranslations('testimonials');
  const items = t.raw('items') as Array<{ name: string; role: string; body: string }>;

  return (
    <section className="bg-bg-raised border-y border-line-subtle">
      <div className="container-wide py-28 md:py-36">
        <div className="mb-14 max-w-2xl">
          <span className="eyebrow mb-5 block">
            <span className="mr-2 inline-block h-px w-6 align-middle bg-flame" />
            {t('eyebrow')}
          </span>
          <h2 className="font-serif text-h1 text-ink-paper text-balance">{t('title')}</h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {items.map((it, i) => (
            <motion.figure
              key={it.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.1, ease: [0.25, 1, 0.5, 1] }}
              className="relative flex flex-col gap-6 rounded-3xl border border-line bg-bg-card p-8 md:p-10"
            >
              <Quote className="h-7 w-7 text-flame" strokeWidth={1.5} />
              <blockquote className="font-serif italic text-[24px] leading-snug text-ink-paper text-pretty md:text-[28px]">
                "{it.body}"
              </blockquote>
              <figcaption className="mt-auto flex items-center gap-4 border-t border-line-subtle pt-6">
                <div className="grid h-11 w-11 place-items-center rounded-full bg-flame/10 font-serif text-[20px] italic text-flame">
                  {it.name.charAt(0)}
                </div>
                <div>
                  <div className="text-[15px] font-medium text-ink-paper">{it.name}</div>
                  <div className="text-[13px] text-ink-muted">{it.role}</div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
