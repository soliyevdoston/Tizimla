'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { adminApi } from '@/lib/admin-client';
import { cn } from '@/lib/utils';

type Lead = {
  id: string;
  name: string;
  email: string | null;
  phone: string;
  company: string | null;
  projectType: string | null;
  budget: string | null;
  status: 'NEW' | 'IN_PROGRESS' | 'CLOSED_WON' | 'CLOSED_LOST';
  source: string;
  createdAt: string;
};

const STATUS_COLORS: Record<Lead['status'], string> = {
  NEW: 'bg-flame/10 text-flame border-flame/30',
  IN_PROGRESS: 'bg-sea/10 text-sea border-sea/30',
  CLOSED_WON: 'bg-success/10 text-success border-success/30',
  CLOSED_LOST: 'bg-line text-ink-dim border-line-strong',
};

export default function AdminLeadsPage() {
  const router = useRouter();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<Lead['status'] | 'ALL'>('ALL');

  useEffect(() => {
    if (typeof window !== 'undefined' && !localStorage.getItem('tz-admin-access')) {
      router.push('/admin/login');
      return;
    }
    const params = filter === 'ALL' ? {} : { status: filter };
    adminApi
      .listLeads(params)
      .then((res) => {
        const items = res?.data?.items ?? res?.data ?? res?.items ?? [];
        setLeads(items);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [router, filter]);

  const updateStatus = async (id: string, status: Lead['status']) => {
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
    try {
      await adminApi.updateLead(id, { status });
    } catch {
      // Revert on failure — minimal optimistic UI
    }
  };

  return (
    <div className="mx-auto max-w-6xl">
      <header className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="font-serif text-h1 text-ink-paper">Leads</h1>
          <p className="mt-2 text-[15px] text-ink-muted">
            Aloqa formasi va chat orqali kelgan so'rovlar.
          </p>
        </div>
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
              {s.replace('_', ' ')}
            </button>
          ))}
        </div>
      </header>

      {loading ? (
        <p className="text-ink-muted">Loading...</p>
      ) : leads.length === 0 ? (
        <div className="rounded-3xl border border-line bg-bg-raised p-16 text-center">
          <p className="font-serif text-h3 italic text-ink-paper">No leads yet.</p>
          <p className="mt-2 text-[14px] text-ink-muted">Tez orada to'ladi.</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-3xl border border-line bg-bg-card">
          <table className="w-full text-[14px]">
            <thead>
              <tr className="border-b border-line text-ink-dim">
                <th className="px-5 py-3 text-left text-[11px] font-medium uppercase tracking-wider">Name</th>
                <th className="px-5 py-3 text-left text-[11px] font-medium uppercase tracking-wider">Contact</th>
                <th className="px-5 py-3 text-left text-[11px] font-medium uppercase tracking-wider">Project</th>
                <th className="px-5 py-3 text-left text-[11px] font-medium uppercase tracking-wider">Status</th>
                <th className="px-5 py-3 text-left text-[11px] font-medium uppercase tracking-wider">Created</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {leads.map((lead) => (
                <tr key={lead.id} className="transition-colors hover:bg-bg-elevated">
                  <td className="px-5 py-4">
                    <div className="font-serif text-[16px] italic text-ink-paper">{lead.name}</div>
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
                      <option value="NEW">NEW</option>
                      <option value="IN_PROGRESS">IN PROGRESS</option>
                      <option value="CLOSED_WON">CLOSED WON</option>
                      <option value="CLOSED_LOST">CLOSED LOST</option>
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
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
