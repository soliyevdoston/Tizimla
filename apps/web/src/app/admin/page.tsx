'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowUpRight, FolderKanban, MessagesSquare, Users, Bot, BookOpen, Mail } from 'lucide-react';
import { adminApi } from '@/lib/admin-client';
import type { AdminStats as Stats } from '@tizimla/types';
import RecentActivity from './_components/RecentActivity';

const SOURCE_LABELS = {
  CONTACT_FORM: 'Forma',
  CHAT: 'Chat',
  BOT: 'Telegram',
  FOOTER: 'Footer',
  OTHER: 'Boshqa',
} as const;

export default function AdminDashboard() {
  const router = useRouter();
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && !localStorage.getItem('tz-admin-access')) {
      router.push('/admin/login');
      return;
    }
    adminApi
      .stats()
      .then((data) => {
        setStats(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err?.message ?? 'Failed to load');
        setLoading(false);
      });
  }, [router]);

  if (loading) {
    return (
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-5">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-32 skeleton bg-bg-card" />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-error/40 bg-error/10 p-6 text-error">
        {error}
      </div>
    );
  }

  if (!stats) return null;

  const cards = [
    { label: 'Murojaatlar', value: stats.totals.leads, icon: Users, sub: `+${stats.leadsLast30} oxirgi 30 kun`, href: '/admin/leads' },
    { label: 'Loyihalar', value: stats.totals.projects, icon: FolderKanban, href: '/admin/projects' },
    { label: 'Maqolalar', value: stats.totals.blogPosts, icon: BookOpen, href: '/admin/blog' },
    { label: 'Suhbatlar', value: stats.totals.chatSessions, icon: Bot, href: '/admin/chat' },
    { label: 'Obunachilar', value: stats.totals.subscribers ?? 0, icon: Mail, href: '/admin/newsletter' },
  ];

  return (
    <div className="mx-auto max-w-6xl">
      <header className="mb-10 flex items-end justify-between">
        <div>
          <h1 className="font-serif text-h1 text-ink-paper">Boshqaruv paneli</h1>
          <p className="mt-2 text-[15px] text-ink-muted">Oxirgi 30 kunlik umumiy ko'rinish.</p>
        </div>
      </header>

      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-5">
        {cards.map(({ label, value, icon: Icon, sub, href }) => {
          const inner = (
            <div className="flex flex-col gap-3 bg-bg-card p-6 h-full transition-colors hover:bg-bg-elevated">
              <div className="flex items-center justify-between">
                <span className="text-eyebrow uppercase text-ink-dim">{label}</span>
                <Icon className="h-4 w-4 text-flame" strokeWidth={1.5} />
              </div>
              <span className="font-serif text-[44px] leading-none text-ink-paper tabular-nums">
                {value}
              </span>
              {sub && <span className="text-[12px] text-flame">{sub}</span>}
            </div>
          );
          return href ? (
            <Link key={label} href={href} className="block">{inner}</Link>
          ) : (
            <div key={label}>{inner}</div>
          );
        })}
      </div>

      {/* So'nggi faollik */}
      <div className="mt-12">
        <h2 className="mb-5 font-serif text-h3 text-ink-paper">So'nggi faollik</h2>
        <RecentActivity />
      </div>

      <section className="mt-12 rounded-3xl border border-line bg-bg-raised p-8">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-h3 text-ink-paper">Holat bo'yicha murojaatlar</h2>
          <Link
            href="/admin/leads"
            className="inline-flex items-center gap-1 text-[13px] text-flame hover:underline"
          >
            Hammasi
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
          </Link>
        </div>
        <ul className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          {([
            { key: 'NEW', label: 'Yangi' },
            { key: 'IN_PROGRESS', label: 'Jarayonda' },
            { key: 'CLOSED_WON', label: 'Yopilgan ✓' },
            { key: 'CLOSED_LOST', label: 'Rad etilgan' },
          ] as const).map(({ key, label }) => (
            <li key={key} className="rounded-2xl border border-line bg-bg p-5">
              <div className="text-eyebrow uppercase text-ink-dim">{label}</div>
              <div className="mt-2 font-serif text-[32px] text-ink-paper tabular-nums">
                {stats.leadsByStatus[key] ?? 0}
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Leadlar manba bo'yicha taqsimoti */}
      <section className="mt-8 rounded-3xl border border-line bg-bg-raised p-8">
        <h2 className="font-serif text-h3 text-ink-paper">Leadlar manba bo'yicha</h2>
        <ul className="mt-6 space-y-3">
          {(() => {
            const sources = stats.leadsBySource ?? {};
            const max = Math.max(1, ...Object.values(sources));
            const order: Array<keyof typeof SOURCE_LABELS> = ['CONTACT_FORM', 'CHAT', 'BOT', 'FOOTER', 'OTHER'];
            return order
              .filter((src) => (sources[src] ?? 0) > 0)
              .map((src) => {
                const count = sources[src] ?? 0;
                const pct = (count / max) * 100;
                return (
                  <li key={src} className="grid grid-cols-12 items-center gap-3">
                    <span className="col-span-3 text-[12px] uppercase tracking-wider text-ink-muted">
                      {SOURCE_LABELS[src]}
                    </span>
                    <div className="col-span-7 h-2 rounded-full bg-bg overflow-hidden">
                      <div
                        className="h-full rounded-full bg-flame transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="col-span-2 text-right font-mono tabular-nums text-[13px] text-ink-paper">
                      {count}
                    </span>
                  </li>
                );
              });
          })()}
          {Object.keys(stats.leadsBySource ?? {}).length === 0 && (
            <li className="text-[13px] italic text-ink-dim">Ma'lumot yo'q</li>
          )}
        </ul>
      </section>

      <section className="mt-12 flex items-center justify-end gap-2 text-[12px] text-ink-dim">
        <MessagesSquare className="h-3.5 w-3.5" strokeWidth={1.5} />
        Tizimla tomonidan
      </section>
    </div>
  );
}
