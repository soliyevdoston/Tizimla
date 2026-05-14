'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { ArrowUpRight, ChefHat, ShoppingBag, GraduationCap, Smartphone, Globe, Settings2 } from 'lucide-react';
import Link from 'next/link';

const items = [
  { key: 'restaurant', icon: ChefHat, slug: 'restaurant' },
  { key: 'shop', icon: ShoppingBag, slug: 'shop' },
  { key: 'school', icon: GraduationCap, slug: 'school' },
  { key: 'mobile', icon: Smartphone, slug: 'mobile' },
  { key: 'web', icon: Globe, slug: 'web' },
  { key: 'erp', icon: Settings2, slug: 'erp' },
] as const;

export function Services() {
  const t = useTranslations('services');

  return (
    <section className="container-wide py-28 md:py-40">
      <div className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <span className="eyebrow mb-5 block">
            <span className="mr-2 inline-block h-px w-6 align-middle bg-flame" />
            {t('eyebrow')}
          </span>
          <h2 className="font-serif text-h1 text-ink-paper text-balance">{t('title')}</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.key}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease: [0.25, 1, 0.5, 1] }}
            >
              <Link
                href={`/services/${item.slug}`}
                className="group relative flex h-full flex-col gap-6 bg-bg-card p-8 transition-colors hover:bg-bg-elevated md:p-10"
              >
                <div className="flex items-start justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-full border border-line-subtle bg-bg text-flame">
                    <Icon className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                  <ArrowUpRight
                    className="h-5 w-5 text-ink-dim transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-flame"
                    strokeWidth={1.5}
                  />
                </div>
                <div>
                  <h3 className="font-serif text-[28px] leading-tight text-ink-paper">
                    {t(`items.${item.key}.title`)}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-muted text-pretty">
                    {t(`items.${item.key}.description`)}
                  </p>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
