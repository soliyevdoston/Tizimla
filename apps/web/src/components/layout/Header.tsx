'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Logo } from '@/components/shared/Logo';
import { LangSwitcher } from './LangSwitcher';
import SearchTrigger from '@/components/search/SearchTrigger';
import { cn } from '@/lib/utils';

export function Header() {
  const t = useTranslations('nav');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const nav = [
    { href: '/work', label: t('work') },
    { href: '/services', label: t('services') },
    { href: '/studio', label: t('studio') },
    { href: '/journal', label: t('journal') },
    { href: '/contact', label: t('contact') },
  ];

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-bg/85 backdrop-blur-xl'
          : 'bg-transparent',
      )}
    >
      {/* Yumshoq pastki chiziq scroll holatda */}
      {scrolled && (
        <div className="pointer-events-none absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-transparent via-flame/30 to-transparent" />
      )}
      <div className="container-wide flex h-[72px] items-center justify-between">
        <Logo size="md" />

        <nav className="hidden items-center gap-9 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[14px] text-ink-muted transition-colors hover:text-ink-paper"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <SearchTrigger />
          <LangSwitcher />
          <Link
            href="/contact"
            className="group hidden items-center gap-2 rounded-full bg-ink-paper px-4 py-2 text-[13px] font-medium text-bg transition-all hover:bg-flame hover:text-bg md:inline-flex"
          >
            <span>{t('cta')}</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </header>
  );
}
