'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLocale } from 'next-intl';
import { locales } from '@/i18n';
import { cn } from '@/lib/utils';

export function LangSwitcher() {
  const pathname = usePathname();
  const current = useLocale();

  const switchTo = (target: string) => {
    const segments = pathname.split('/').filter(Boolean);
    if (locales.includes(segments[0] as (typeof locales)[number])) {
      segments[0] = target;
    } else {
      segments.unshift(target);
    }
    return target === 'uz' && segments[0] === 'uz' ? '/' + segments.slice(1).join('/') : '/' + segments.join('/');
  };

  return (
    <div className="inline-flex items-center gap-px rounded-full border border-line bg-bg-card p-1">
      {locales.map((loc) => (
        <Link
          key={loc}
          href={switchTo(loc)}
          className={cn(
            'rounded-full px-3 py-1 text-[11px] font-medium uppercase tracking-wider transition-colors',
            current === loc
              ? 'bg-flame text-bg'
              : 'text-ink-muted hover:text-ink-paper',
          )}
        >
          {loc}
        </Link>
      ))}
    </div>
  );
}
