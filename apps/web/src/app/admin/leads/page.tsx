'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ChevronRight, Download, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { adminApi } from '@/lib/admin-client';
import type { Lead } from '@tizimla/types';
import { cn } from '@/lib/utils';

const STATUS_COLORS: Record<Lead['status'], string> = {
  NEW: 'bg-flame/10 text-flame border-flame/30',
  IN_PROGRESS: 'bg-sea/10 text-sea border-sea/30',
  CLOSED_WON: 'bg-success/10 text-success border-success/30',
  CLOSED_LOST: 'bg-line text-ink-dim border-line-strong',
};

const STATUS_LABELS: Record<Lead['status'] | 'ALL', string> = {
  ALL: 'Hammasi',
  NEW: 'Yangi',
  IN_PROGRESS: 'Jarayonda',
  CLOSED_WON: 'Yopilgan',
  CLOSED_LOST: 'Rad etilgan',
};

export default function AdminLeadsPage() {
  const router = useRouter();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<Lead['status'] | 'ALL'>('ALL');
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const load = () => {
    const params = filter === 'ALL' ? {} : { status: filter };
    return adminApi
      .listLeads(params)
      .then((res) => {
        setLeads(res?.items ?? []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    if (typeof window !== 'undefined' && !localStorage.getItem('tz-admin-access')) {
      router.push('/admin/login');
      return;
    }
    load();
    setSelected(new Set());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router, filter]);

  const updateStatus = async (id: string, status: Lead['status']) => {
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
    try {
      await adminApi.updateLead(id, { status });
    } catch {
      // Xato bo'lsa qaytarish — minimal optimistik UI
    }
  };

  const toggleSelect = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleSelectAll = () => {
    if (selected.size === leads.length) setSelected(new Set());
    else setSelected(new Set(leads.map((l) => l.id)));
  };

  const handleBulkStatus = async (status: Lead['status']) => {
    const ids = Array.from(selected);
    if (ids.length === 0) return;
    try {
      const res = await adminApi.bulkUpdateLeads(ids, status);
      toast.success(`${res.updated} ta lead yangilandi`);
      setSelected(new Set());
      load();
    } catch {
      toast.error("Yangilab bo'lmadi");
    }
  };

  const handleBulkDelete = async () => {
    const ids = Array.from(selected);
    if (ids.length === 0) return;
    if (!window.confirm(`${ids.length} ta leadni o'chirishni tasdiqlaysizmi?`)) return;
    try {
      const res = await adminApi.bulkDeleteLeads(ids);
      toast.success(`${res.deleted} ta lead o'chirildi`);
      setSelected(new Set());
      load();
    } catch {
      toast.error("O'chirib bo'lmadi");
    }
  };

  return (
    <div className="mx-auto max-w-6xl">
      <header className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="font-serif text-h1 text-ink-paper">Murojaatlar</h1>
          <p className="mt-2 text-[15px] text-ink-muted">
            Aloqa formasi va chat orqali kelgan so'rovlar.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <a
            href={`${process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001/v1'}/admin/leads/export/csv`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-bg-raised px-3 py-1.5 text-[12px] text-ink-muted hover:text-ink-paper transition-colors"
          >
            <Download className="h-3.5 w-3.5" />
            CSV
          </a>
        <div className="inline-flex items-center gap-1 rounded-full border border-line bg-bg-card p-1">
          {(['ALL', 'NEW', 'IN_PROGRESS', 'CLOSED_WON', 'CLOSED_LOST'] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setFilter(s)}
              className={cn(
                'rounded-full px-3 py-1.5 text-[12px] transition-colors',
                filter === s
                  ? 'bg-flame text-bg'
                  : 'text-ink-muted hover:text-ink-paper',
              )}
            >
              {STATUS_LABELS[s]}
            </button>
          ))}
        </div>
        </div>
      </header>

      {/* Ommaviy amallar paneli */}
      {selected.size > 0 && (
        <div className="mb-4 flex items-center justify-between rounded-2xl border border-flame/30 bg-flame/10 px-5 py-3">
          <span className="text-[13px] text-ink-paper">
            <span className="font-mono text-flame">{selected.size}</span> ta tanlandi
          </span>
          <div className="flex items-center gap-2">
            <select
              onChange={(e) => {
                if (e.target.value) handleBulkStatus(e.target.value as Lead['status']);
                e.target.value = '';
              }}
              defaultValue=""
              className="rounded-full border border-line bg-bg-raised px-3 py-1 text-[12px] text-ink-paper outline-none"
            >
              <option value="" disabled>Holatni o'zgartirish...</option>
              <option value="NEW">Yangi</option>
              <option value="IN_PROGRESS">Jarayonda</option>
              <option value="CLOSED_WON">Yopilgan</option>
              <option value="CLOSED_LOST">Rad etilgan</option>
            </select>
            <button
              type="button"
              onClick={handleBulkDelete}
              className="flex items-center gap-1.5 rounded-full border border-line bg-bg-raised px-3 py-1 text-[12px] text-ink-muted hover:text-flame hover:border-flame/30 transition-colors"
            >
              <Trash2 className="h-3.5 w-3.5" />
              O'chirish
            </button>
            <button
              type="button"
              onClick={() => setSelected(new Set())}
              className="text-[12px] text-ink-dim hover:text-ink-paper transition-colors px-2"
            >
              Bekor qilish
            </button>
          </div>
        </div>
      )}

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-16 skeleton rounded-2xl" />
          ))}
        </div>
      ) : leads.length === 0 ? (
        <div className="rounded-3xl border border-line bg-bg-raised p-16 text-center">
          <p className="font-serif text-h3 italic text-ink-paper">Hali murojaat yo'q</p>
          <p className="mt-2 text-[14px] text-ink-muted">Birinchi mijoz yozganida shu yerda paydo bo'ladi.</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-3xl border border-line bg-bg-card">
          <table className="w-full text-[14px]">
            <thead>
              <tr className="border-b border-line text-ink-dim">
                <th className="w-12 px-5 py-3">
                  <input
                    type="checkbox"
                    checked={leads.length > 0 && selected.size === leads.length}
                    onChange={toggleSelectAll}
                    aria-label="Hammasini tanlash"
                    className="h-4 w-4 rounded accent-flame"
                  />
                </th>
                <th className="px-5 py-3 text-left text-[11px] font-medium uppercase tracking-wider">Ism</th>
                <th className="px-5 py-3 text-left text-[11px] font-medium uppercase tracking-wider">Kontakt</th>
                <th className="px-5 py-3 text-left text-[11px] font-medium uppercase tracking-wider">Loyiha</th>
                <th className="px-5 py-3 text-left text-[11px] font-medium uppercase tracking-wider">Holat</th>
                <th className="px-5 py-3 text-left text-[11px] font-medium uppercase tracking-wider">Sana</th>
                <th className="px-5 py-3 text-right text-[11px] font-medium uppercase tracking-wider"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {leads.map((lead) => (
                <tr
                  key={lead.id}
                  className={cn(
                    'transition-colors hover:bg-bg-elevated',
                    selected.has(lead.id) && 'bg-flame/5',
                  )}
                >
                  <td className="px-5 py-4">
                    <input
                      type="checkbox"
                      checked={selected.has(lead.id)}
                      onChange={() => toggleSelect(lead.id)}
                      aria-label={`${lead.name}ni tanlash`}
                      className="h-4 w-4 rounded accent-flame"
                    />
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <span className="font-serif text-[16px] italic text-ink-paper">{lead.name}</span>
                      {lead.isDuplicate && (
                        <span
                          title={`${lead.duplicateCount} ta avvalgi murojaat`}
                          className="rounded-full border border-amber-500/30 bg-amber-500/10 px-1.5 py-0.5 text-[9px] font-medium uppercase tracking-wider text-amber-400"
                        >
                          Duplikat
                        </span>
                      )}
                    </div>
                    {lead.company && (
                      <div className="text-[12px] text-ink-dim">{lead.company}</div>
                    )}
                  </td>
                  <td className="px-5 py-4">
                    <div className="font-mono text-[12px] text-ink-base">{lead.phone}</div>
                    {lead.email && (
                      <div className="font-mono text-[11px] text-ink-muted">{lead.email}</div>
                    )}
                  </td>
                  <td className="px-5 py-4 text-ink-muted">
                    <div>{lead.projectType ?? '—'}</div>
                    {lead.budget && <div className="text-[12px] text-ink-dim">{lead.budget}</div>}
                  </td>
                  <td className="px-5 py-4">
                    <select
                      value={lead.status}
                      onChange={(e) => updateStatus(lead.id, e.target.value as Lead['status'])}
                      className={cn(
                        'rounded-full border bg-transparent px-3 py-1 text-[11px] font-medium uppercase tracking-wider',
                        STATUS_COLORS[lead.status],
                      )}
                    >
                      <option value="NEW">Yangi</option>
                      <option value="IN_PROGRESS">Jarayonda</option>
                      <option value="CLOSED_WON">Yopilgan</option>
                      <option value="CLOSED_LOST">Rad etilgan</option>
                    </select>
                  </td>
                  <td className="px-5 py-4 text-[12px] text-ink-muted tabular-nums">
                    {new Date(lead.createdAt).toLocaleString('en-GB', {
                      day: '2-digit',
                      month: 'short',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </td>
                  <td className="px-5 py-4 text-right">
                    <Link
                      href={`/admin/leads/${lead.id}`}
                      className="inline-flex rounded-full p-2 text-ink-dim hover:bg-bg-elevated hover:text-ink-paper transition-colors"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Link>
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
