'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { adminClient } from '@/lib/admin-client';
import { CheckCircle2, Circle, Trash2, Mail, Download, Send } from 'lucide-react';
import { toast } from 'sonner';
import Link from 'next/link';
import { cn } from '@/lib/utils';

type Subscriber = {
  id: string;
  email: string;
  locale: string;
  confirmed: boolean;
  confirmedAt: string | null;
  createdAt: string;
};

export default function AdminNewsletterPage() {
  const router = useRouter();
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && !localStorage.getItem('tz-admin-access')) {
      router.push('/admin/login');
      return;
    }
    adminClient
      .get<unknown, { items: Subscriber[]; meta: { total: number } }>('/newsletter/admin/list')
      .then((res) => {
        const data = (res as { items?: Subscriber[]; meta?: { total?: number } }) ?? {};
        setSubscribers(data.items ?? []);
        setTotal(data.meta?.total ?? 0);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [router]);

  const handleDelete = async (email: string) => {
    if (!window.confirm(`Unsubscribe ${email}?`)) return;
    setDeleting(email);
    try {
      await adminClient.delete(`/newsletter/unsubscribe?email=${encodeURIComponent(email)}`);
      setSubscribers((prev) => prev.filter((s) => s.email !== email));
      toast.success('Obunadan chiqarildi');
    } catch {
      toast.error("O'chirib bo'lmadi");
    } finally {
      setDeleting(null);
    }
  };

  return (
    <div className="mx-auto max-w-5xl">
      <header className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="font-serif text-h1 text-ink-paper">Yangiliklarga obuna</h1>
          <p className="mt-2 text-[15px] text-ink-muted">
            {subscribers.filter((s) => s.confirmed).length} ta tasdiqlangan /{' '}
            {total} jami obunachi
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <a
            href={`${process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001/v1'}/newsletter/admin/export/csv`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-bg-raised px-3 py-1.5 text-[12px] text-ink-muted hover:text-ink-paper transition-colors"
          >
            <Download className="h-3.5 w-3.5" />
            CSV eksport
          </a>
          <Link
            href="/admin/newsletter/broadcast"
            className="inline-flex items-center gap-1.5 rounded-full bg-flame px-4 py-1.5 text-[12px] font-medium text-white hover:bg-flame-deep transition-colors"
          >
            <Send className="h-3.5 w-3.5" />
            Yuborish
          </Link>
        </div>
      </header>

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-14 skeleton rounded-2xl" />
          ))}
        </div>
      ) : subscribers.length === 0 ? (
        <div className="rounded-3xl border border-line bg-bg-raised p-16 text-center">
          <Mail className="mx-auto mb-4 h-10 w-10 text-ink-dim" />
          <p className="font-serif text-h3 italic text-ink-paper">Hali obunachi yo'q</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-3xl border border-line bg-bg-card">
          <table className="w-full text-[14px]">
            <thead>
              <tr className="border-b border-line text-ink-dim">
                <th className="px-5 py-3 text-left text-[11px] font-medium uppercase tracking-wider">Email</th>
                <th className="px-5 py-3 text-left text-[11px] font-medium uppercase tracking-wider">Til</th>
                <th className="px-5 py-3 text-left text-[11px] font-medium uppercase tracking-wider">Holat</th>
                <th className="px-5 py-3 text-left text-[11px] font-medium uppercase tracking-wider">Sana</th>
                <th className="px-5 py-3 text-right text-[11px] font-medium uppercase tracking-wider"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {subscribers.map((s) => (
                <tr key={s.id} className="hover:bg-bg-elevated transition-colors">
                  <td className="px-5 py-4 font-mono text-[13px] text-ink-paper">{s.email}</td>
                  <td className="px-5 py-4 text-[12px] text-ink-muted uppercase">{s.locale}</td>
                  <td className="px-5 py-4">
                    <span className={cn(
                      'flex items-center gap-1.5 text-[12px] font-medium',
                      s.confirmed ? 'text-flame' : 'text-ink-dim',
                    )}>
                      {s.confirmed
                        ? <><CheckCircle2 className="h-3.5 w-3.5" /> Tasdiqlangan</>
                        : <><Circle className="h-3.5 w-3.5" /> Kutilmoqda</>}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-[12px] text-ink-muted tabular-nums">
                    {new Date(s.createdAt).toLocaleDateString('en-GB', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </td>
                  <td className="px-5 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => handleDelete(s.email)}
                      disabled={deleting === s.email}
                      className="rounded-full p-2 text-ink-dim hover:bg-flame/10 hover:text-flame transition-colors disabled:opacity-40"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
