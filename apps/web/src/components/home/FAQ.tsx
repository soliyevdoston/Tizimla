'use client';

import { useTranslations } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useState } from 'react';

export function FAQ() {
  const t = useTranslations('faq');
  const items = t.raw('items') as Array<{ q: string; a: string }>;
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="container-wide py-28 md:py-40">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
        <div className="md:col-span-4 md:sticky md:top-32 md:self-start">
          <span className="eyebrow mb-5 block">
            <span className="mr-2 inline-block h-px w-6 align-middle bg-flame" />
            {t('eyebrow')}
          </span>
          <h2 className="font-serif text-h1 text-ink-paper text-balance">{t('title')}</h2>
        </div>

        <div className="md:col-span-8">
          <ul className="divide-y divide-line">
            {items.map((it, i) => {
              const isOpen = open === i;
              return (
                <li key={i}>
                  <motion.button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:text-flame"
                    aria-expanded={isOpen}
                  >
                    <span className="font-serif text-[22px] leading-snug text-ink-paper md:text-[26px]">
                      {it.q}
                    </span>
                    <Plus
                      className={`h-5 w-5 shrink-0 text-ink-muted transition-transform duration-300 ${
                        isOpen ? 'rotate-45 text-flame' : ''
                      }`}
                      strokeWidth={1.5}
                    />
                  </motion.button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pr-10 text-[16px] leading-relaxed text-ink-muted text-pretty">
                          {it.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
