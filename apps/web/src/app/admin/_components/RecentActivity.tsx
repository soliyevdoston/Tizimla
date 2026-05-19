'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Users, MessageCircle, BookOpen, ArrowUpRight, Phone } from 'lucide-react';
import { adminApi, type RecentActivity as Activity } from '@/lib/admin-client';
import { cn } from '@/lib/utils';

const STATUS_COLORS: Record<string, string> = {
  NEW: 'text-flame',
  IN_PROGRESS: 'text-sea',
  CLOSED_WON: 'text-success',
  CLOSED_LOST: 'text-ink-dim',
};

const STATUS_LABELS: Record<string, string> = {
  NEW: 'Yangi',
  IN_PROGRESS: 'Jarayonda',
  CLOSED_WON: 'Yopilgan',
  CLOSED_LOST: 'Rad etilgan',
};

function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const min = Math.floor(diff / 60_000);
  if (min < 1) return 'hozir';
  if (min < 60) return `${min} daq`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return `${hr} soat`;
  const d = Math.floor(hr / 24);
  if (d < 30) return `${d} kun`;
  return new Date(iso).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
}

export default function RecentActivity() {
  const [data, setData] = useState<Activity | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminApi
      .recentActivity()
      .then((res) => {
        const d = (res as { data?: Activity }) ?? {};
        setData((d.data ?? (res as Activity)) ?? null);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-64 skeleton rounded-3xl" />
        ))}
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {/* So'nggi leadlar */}
      <Column title="So'nggi leadlar" icon={Users} href="/admin/leads">
        {data.leads.length === 0 ? (
          <Empty>Hali lead yo'q</Empty>
        ) : (
          data.leads.map((l) => (
            <Link
              key={l.id}
              href={`/admin/leads/${l.id}`}
              className="block rounded-xl border border-line bg-bg-raised px-3 py-2.5 hover:border-flame/30 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="font-serif italic text-[15px] text-ink-paper truncate">{l.name}</span>
                <span className={cn('text-[10px] font-medium uppercase tracking-wider', STATUS_COLORS[l.status])}>
                  {STATUS_LABELS[l.status] ?? l.status}
                </span>
              </div>
              <div className="mt-1 flex items-center justify-between text-[11px]">
                <span className="flex items-center gap-1 font-mono text-ink-muted">
                  <Phone className="h-3 w-3" />
                  {l.phone}
                </span>
                <span className="text-ink-dim">{timeAgo(l.createdAt)}</span>
              </div>
            </Link>
          ))
        )}
      </Column>

      {/* So'nggi chat sessiyalari */}
      <Column title="So'nggi suhbatlar" icon={MessageCircle} href="/admin/chat">
        {data.sessions.length === 0 ? (
          <Empty>Hali suhbat yo'q</Empty>
        ) : (
          data.sessions.map((s) => (
            <div
              key={s.id}
              className="rounded-xl border border-line bg-bg-raised px-3 py-2.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-[14px] text-ink-paper">
                  {s.leadName ?? <span className="italic text-ink-dim">Kontaktsiz</span>}
                </span>
                <span className="rounded-full bg-bg border border-line px-2 py-0.5 text-[10px] uppercase text-ink-dim">
                  {s.locale}
                </span>
              </div>
              <div className="mt-1 flex items-center justify-between text-[11px] text-ink-dim">
                <span>{s.messageCount} ta xabar</span>
                <span>{timeAgo(s.updatedAt)}</span>
              </div>
            </div>
          ))
        )}
      </Column>

      {/* So'nggi maqolalar */}
      <Column title="So'nggi maqolalar" icon={BookOpen} href="/admin/blog">
        {data.posts.length === 0 ? (
          <Empty>Hali maqola yo'q</Empty>
        ) : (
          data.posts.map((p) => (
            <Link
              key={p.id}
              href={`/admin/blog/${p.id}/edit`}
              className="block rounded-xl border border-line bg-bg-raised px-3 py-2.5 hover:border-flame/30 transition-colors"
            >
              <div className="font-serif italic text-[14px] text-ink-paper truncate">{p.title_uz}</div>
              <div className="mt-1 flex items-center justify-between text-[11px]">
                <span className={cn('font-mono', p.published ? 'text-flame' : 'text-ink-dim')}>
                  {p.published ? '● chop etilgan' : '○ qoralama'}
                </span>
                <span className="text-ink-dim">
                  {p.viewCount} ko'rish · {timeAgo(p.createdAt)}
                </span>
              </div>
            </Link>
          ))
        )}
      </Column>
    </div>
  );
}

function Column({
  title,
  icon: Icon,
  href,
  children,
}: {
  title: string;
  icon: typeof Users;
  href: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-3xl border border-line bg-bg-card p-5">
      <header className="mb-4 flex items-center justify-between">
        <h3 className="flex items-center gap-2 text-[12px] font-medium uppercase tracking-wider text-ink-dim">
          <Icon className="h-3.5 w-3.5 text-flame" />
          {title}
        </h3>
        <Link
          href={href}
          className="inline-flex items-center gap-0.5 text-[11px] text-flame hover:underline"
        >
          Hammasi
          <ArrowUpRight className="h-3 w-3" />
        </Link>
      </header>
      <div className="space-y-2">{children}</div>
    </section>
  );
}

function Empty({ children }: { children: React.ReactNode }) {
  return (
    <p className="rounded-xl border border-dashed border-line px-3 py-6 text-center text-[12px] text-ink-dim">
      {children}
    </p>
  );
}
