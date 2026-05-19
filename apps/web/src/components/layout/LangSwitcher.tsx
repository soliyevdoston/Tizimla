'use client';

import { useRouter, usePathname } from 'next/navigation';
import { useLocale } from 'next-intl';
import { locales } from '@/i18n';
import { cn } from '@/lib/utils';

const LABEL: Record<string, string> = { uz: "O'z", ru: 'Рус', en: 'En' };

export function LangSwitcher() {
  const pathname = usePathname();
  const current = useLocale();
  const router = useRouter();

  const buildHref = (target: string): string => {
    const segments = pathname.split('/').filter(Boolean);
    // Birinchi segment lokal bo'lsa, almashtiramiz; aks holda — yangi yo'l
    if (locales.includes(segments[0] as (typeof locales)[number])) {
      segments[0] = target;
    } else {
      segments.unshift(target);
    }
    // 'uz' default — prefix yo'q
    if (target === 'uz') {
      return '/' + segments.slice(1).join('/');
    }
    return '/' + segments.join('/');
  };

  const handleSwitch = (target: string) => {
    if (target === current) return;
    const href = buildHref(target);
    // NEXT_LOCALE cookie'ni yangilash — middleware buni o'qiydi
    document.cookie = `NEXT_LOCALE=${target}; Path=/; Max-Age=31536000; SameSite=Lax`;
    router.push(href);
    router.refresh();
  };

  return (
    <div
      role="group"
      aria-label="Til tanlash"
      className="inline-flex items-center gap-px rounded-full border border-line bg-bg-card p-1"
    >
      {locales.map((loc) => {
        const active = current === loc;
        return (
          <button
            key={loc}
            type="button"
            onClick={() => handleSwitch(loc)}
            aria-pressed={active}
            aria-label={`${LABEL[loc]} tiliga o'tish`}
            className={cn(
              'cursor-pointer rounded-full px-3 py-1 text-[11px] font-medium tracking-wider transition-all',
              active
                ? 'bg-flame text-bg shadow-sm'
                : 'text-ink-muted hover:bg-bg-elevated hover:text-ink-paper active:scale-95',
            )}
          >
            {LABEL[loc] ?? loc}
          </button>
        );
      })}
    </div>
  );
}
