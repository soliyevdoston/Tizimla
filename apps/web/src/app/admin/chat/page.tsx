'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { adminApi } from '@/lib/admin-client';
import type { AdminChatRow } from '@tizimla/types';
import { MessageCircle, User, Globe, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import ChatSessionDrawer from './_components/ChatSessionDrawer';

const LOCALE_LABEL: Record<string, string> = { uz: "O'zbekcha", ru: 'Русский', en: 'English' };

export default function AdminChatPage() {
  const router = useRouter();
  const [sessions, setSessions] = useState<AdminChatRow[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && !localStorage.getItem('tz-admin-access')) {
      router.push('/admin/login');
      return;
    }
    adminApi
      .listChatSessions({ limit: 50 })
      .then((res) => {
        const data = (res as { items?: AdminChatRow[]; meta?: { total?: number } }) ?? {};
        setSessions(data.items ?? []);
        setTotal(data.meta?.total ?? 0);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [router]);

  return (
    <div className="mx-auto max-w-5xl">
      <header className="mb-8">
        <h1 className="font-serif text-h1 text-ink-paper">Chat Sessiyalari</h1>
        <p className="mt-2 text-[15px] text-ink-muted">
          Jami {total} ta suhbat
        </p>
      </header>

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-16 skeleton rounded-2xl" />
          ))}
        </div>
      ) : sessions.length === 0 ? (
        <div className="rounded-3xl border border-line bg-bg-raised p-16 text-center">
          <MessageCircle className="mx-auto mb-4 h-10 w-10 text-ink-dim" />
          <p className="font-serif text-h3 italic text-ink-paper">Suhbatlar yo'q</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-3xl border border-line bg-bg-card">
          <table className="w-full text-[14px]">
            <thead>
              <tr className="border-b border-line text-ink-dim">
                <th className="px-5 py-3 text-left text-[11px] font-medium uppercase tracking-wider">Sana</th>
                <th className="px-5 py-3 text-left text-[11px] font-medium uppercase tracking-wider">Til</th>
                <th className="px-5 py-3 text-left text-[11px] font-medium uppercase tracking-wider">Xabarlar</th>
                <th className="px-5 py-3 text-left text-[11px] font-medium uppercase tracking-wider">Mijoz</th>
                <th className="px-5 py-3 text-right text-[11px] font-medium uppercase tracking-wider"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {sessions.map((s) => (
                <tr
                  key={s.id}
                  onClick={() => setSelectedId(s.id)}
                  className="cursor-pointer transition-colors hover:bg-bg-elevated"
                >
                  <td className="px-5 py-4 text-[12px] text-ink-muted tabular-nums">
                    {new Date(s.createdAt).toLocaleString('en-GB', {
                      day: '2-digit',
                      month: 'short',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </td>
                  <td className="px-5 py-4">
                    <span className="flex items-center gap-1.5 text-[12px] text-ink-muted">
                      <Globe className="h-3.5 w-3.5" />
                      {LOCALE_LABEL[s.locale] ?? s.locale}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <span className="flex items-center gap-1.5 text-[13px] text-ink-paper tabular-nums">
                      <MessageCircle className="h-3.5 w-3.5 text-ink-dim" />
                      {s.messageCount}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    {s.lead ? (
                      <span className="flex items-center gap-1.5 text-[13px] text-ink-paper">
                        <User className="h-3.5 w-3.5 text-flame" />
                        <span className="font-medium">{s.lead.name}</span>
                        <span className="text-[11px] text-ink-muted font-mono">{s.lead.phone}</span>
                      </span>
                    ) : (
                      <span className="text-[12px] text-ink-dim italic">Kontaktsiz</span>
                    )}
                  </td>
                  <td className="px-5 py-4 text-right">
                    <ChevronRight className="ml-auto h-4 w-4 text-ink-dim" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {selectedId && (
        <ChatSessionDrawer
          sessionId={selectedId}
          onClose={() => setSelectedId(null)}
        />
      )}
    </div>
  );
}
