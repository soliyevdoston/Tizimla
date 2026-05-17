'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowUpRight, FolderKanban, MessagesSquare, Users, Bot, BookOpen } from 'lucide-react';
import { adminApi } from '@/lib/admin-client';

type Stats = {
  totals: { leads: number; projects: number; services: number; chatSessions: number; blogPosts: number };
  leadsLast30: number;
  leadsByStatus: Record<string, number>;
};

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
        // TransformInterceptor wraps as { success, data }; axios then returns res.data which is the body
        setStats(data?.data ?? data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err?.message ?? 'Failed to load');
        setLoading(false);
      });
  }, [router]);

  if (loading) {
    return <p className="text-ink-muted">Loading...</p>;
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
    { label: 'Leads', value: stats.totals.leads, icon: Users, sub: `+${stats.leadsLast30} 30d`, href: '/admin/leads' },
    { label: 'Projects', value: stats.totals.projects, icon: FolderKanban, href: '/admin/projects' },
    { label: 'Blog posts', value: stats.totals.blogPosts, icon: BookOpen, href: '/admin/blog' },
    { label: 'Chat sessions', value: stats.totals.chatSessions, icon: Bot },
  ];

  return (
    <div className="mx-auto max-w-6xl">
      <header className="mb-10 flex items-end justify-between">
        <div>
          <h1 className="font-serif text-h1 text-ink-paper">Dashboard</h1>
          <p className="mt-2 text-[15px] text-ink-muted">Last 30 days overview.</p>
        </div>
      </header>

      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-4">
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

      <section className="mt-12 rounded-3xl border border-line bg-bg-raised p-8">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-h3 text-ink-paper">Leads by status</h2>
          <Link
            href="/admin/leads"
            className="inline-flex items-center gap-1 text-[13px] text-flame hover:underline"
          >
            View all
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
          </Link>
        </div>
        <ul className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          {(['NEW', 'IN_PROGRESS', 'CLOSED_WON', 'CLOSED_LOST'] as const).map((s) => (
            <li key={s} className="rounded-2xl border border-line bg-bg p-5">
              <div className="text-eyebrow uppercase text-ink-dim">{s.replace('_', ' ')}</div>
              <div className="mt-2 font-serif text-[32px] text-ink-paper tabular-nums">
                {stats.leadsByStatus[s] ?? 0}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12 flex items-center justify-end gap-2 text-[12px] text-ink-dim">
        <MessagesSquare className="h-3.5 w-3.5" strokeWidth={1.5} />
        Powered by Tizimla
      </section>
    </div>
  );
}
