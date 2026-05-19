'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const items = [
  { href: '/admin', label: 'Boshqaruv' },
  { href: '/admin/leads', label: 'Murojaatlar' },
  { href: '/admin/projects', label: 'Loyihalar' },
  { href: '/admin/services', label: 'Xizmatlar' },
  { href: '/admin/blog', label: 'Maqolalar' },
  { href: '/admin/testimonials', label: 'Fikrlar' },
  { href: '/admin/faqs', label: 'Savollar' },
  { href: '/admin/chat', label: 'Suhbatlar' },
  { href: '/admin/newsletter', label: 'Yangiliklar' },
  { href: '/admin/settings', label: 'Sozlamalar' },
];

export function AdminNav() {
  const pathname = usePathname();
  return (
    <nav className="flex items-center gap-0.5 overflow-x-auto scrollbar-none">
      {items.map((item) => {
        const active =
          item.href === '/admin' ? pathname === '/admin' : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'relative whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13px] transition-colors',
              active
                ? 'bg-flame/12 text-flame'
                : 'text-ink-muted hover:bg-bg-elevated hover:text-ink-paper',
            )}
          >
            {item.label}
            {active && (
              <span className="absolute inset-x-3.5 -bottom-0.5 h-px bg-gradient-to-r from-transparent via-flame to-transparent" />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
