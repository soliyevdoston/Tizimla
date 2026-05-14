'use client';

import { useTranslations } from 'next-intl';
import { motion, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

function Counter({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const duration = 1400;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 4);
      setValue(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}

export function Stats() {
  const t = useTranslations('stats');

  const items = [
    { value: 50, suffix: '+', label: t('projects') },
    { value: 30, suffix: '+', label: t('clients') },
    { value: 5, suffix: '+', label: t('years') },
    { value: 24, suffix: '/7', label: t('support') },
  ];

  return (
    <section className="border-y border-line-subtle">
      <div className="container-wide grid grid-cols-2 divide-line-subtle md:grid-cols-4 md:divide-x">
        {items.map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: i * 0.08, ease: [0.25, 1, 0.5, 1] }}
            className="flex flex-col gap-2 px-6 py-12 md:px-10 md:py-16"
          >
            <span className="font-serif text-[clamp(48px,5vw,72px)] leading-none text-ink-bright">
              <Counter to={item.value} suffix={item.suffix} />
            </span>
            <span className="text-eyebrow uppercase text-ink-dim">{item.label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
