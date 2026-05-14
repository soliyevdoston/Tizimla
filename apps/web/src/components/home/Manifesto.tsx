'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';

export function Manifesto() {
  const t = useTranslations('manifesto');

  return (
    <section className="container-wide py-28 md:py-40">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
        <div className="md:col-span-3">
          <span className="eyebrow">
            <span className="h-px w-6 bg-flame" />
            {t('eyebrow')}
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-120px' }}
          transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
          className="md:col-span-9"
        >
          <h2 className="font-serif text-h1 leading-[1.05] text-ink-paper text-balance">
            {t('title')}
          </h2>
          <p className="mt-10 max-w-2xl text-[19px] leading-relaxed text-ink-muted text-pretty">
            {t('body')}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
