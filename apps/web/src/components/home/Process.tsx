'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';

export function Process() {
  const t = useTranslations('process');
  const steps = t.raw('steps') as Array<{ n: string; title: string; body: string; time: string }>;

  return (
    <section className="container-wide py-28 md:py-40">
      <div className="mb-16 max-w-2xl">
        <span className="eyebrow mb-5 block">
          <span className="mr-2 inline-block h-px w-6 align-middle bg-flame" />
          {t('eyebrow')}
        </span>
        <h2 className="font-serif text-h1 text-ink-paper text-balance">{t('title')}</h2>
        <p className="mt-5 text-[18px] text-ink-muted text-pretty">{t('subtitle')}</p>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-5">
        {steps.map((step, i) => (
          <motion.div
            key={step.n}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: i * 0.08, ease: [0.25, 1, 0.5, 1] }}
            className="group relative flex flex-col gap-5 rounded-3xl border border-line bg-bg-card p-7 transition-all duration-500 hover:-translate-y-1 hover:border-flame/40"
          >
            <span className="font-mono text-[12px] uppercase tracking-[0.2em] text-flame">
              {step.n}
            </span>
            <h3 className="font-serif text-[28px] leading-tight text-ink-paper">{step.title}</h3>
            <p className="text-[14px] leading-relaxed text-ink-muted text-pretty">{step.body}</p>
            <div className="mt-auto pt-4">
              <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-wider text-ink-dim">
                <span className="h-1 w-1 rounded-full bg-flame" />
                {step.time}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
