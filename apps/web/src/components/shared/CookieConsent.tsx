'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

const STORAGE_KEY = 'tz-cookie-consent';

export function CookieConsent() {
  const t = useTranslations('cookies');
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      const id = setTimeout(() => setShow(true), 1500);
      return () => clearTimeout(id);
    }
  }, []);

  const decide = (choice: 'all' | 'essential') => {
    localStorage.setItem(STORAGE_KEY, choice);
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
          className="fixed inset-x-4 bottom-4 z-[800] mx-auto max-w-3xl rounded-3xl border border-line bg-bg-raised/95 p-5 shadow-card backdrop-blur-xl md:bottom-6"
          role="dialog"
        >
          <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:gap-6">
            <div className="flex-1">
              <p className="font-serif text-[18px] italic text-ink-paper">{t('title')}</p>
              <p className="mt-1 text-[13px] text-ink-muted">
                {t('body')}{' '}
                <Link href="/privacy" className="underline hover:text-flame">
                  →
                </Link>
              </p>
            </div>
            <div className="flex w-full gap-2 md:w-auto md:flex-shrink-0">
              <button
                type="button"
                onClick={() => decide('essential')}
                className="flex-1 rounded-full border border-line bg-transparent px-5 py-2.5 text-[13px] text-ink-paper transition-colors hover:bg-bg-card md:flex-none"
              >
                {t('essential')}
              </button>
              <button
                type="button"
                onClick={() => decide('all')}
                className="flex-1 rounded-full bg-flame px-5 py-2.5 text-[13px] font-medium text-ink-paper transition-transform hover:-translate-y-0.5 md:flex-none"
              >
                {t('accept')}
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
