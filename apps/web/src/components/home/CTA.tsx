'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { ArrowUpRight, Send } from 'lucide-react';

export function CTA() {
  const t = useTranslations('cta_block');

  return (
    <section className="container-wide pb-28 md:pb-40">
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-120px' }}
        transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
        className="relative overflow-hidden rounded-4xl border border-line bg-bg-card px-7 py-20 md:px-20 md:py-28"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-flame/20 blur-[120px]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-sea/15 blur-[120px]"
        />

        <div className="relative flex flex-col items-start gap-8">
          <span className="eyebrow">
            <span className="mr-2 inline-block h-px w-6 align-middle bg-flame" />
            {t('eyebrow')}
          </span>
          <h2 className="max-w-3xl font-serif text-display text-ink-paper text-balance">
            {t('title')}
          </h2>
          <p className="max-w-xl text-[18px] text-ink-muted text-pretty">{t('subtitle')}</p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Link href="/contact" className="btn-flame group">
              <span>{t('primary')}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <a href="https://t.me/tizimla" target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <Send className="h-4 w-4" strokeWidth={1.5} />
              {t('secondary')}
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
