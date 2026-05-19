'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  Mail,
  Phone,
  Building2,
  Briefcase,
  DollarSign,
  Calendar,
  Save,
  Loader2,
  ExternalLink,
} from 'lucide-react';
import { toast } from 'sonner';
import { adminApi } from '@/lib/admin-client';
import type { Lead, LeadEvent } from '@tizimla/types';
import { cn } from '@/lib/utils';

const STATUS_OPTIONS: Lead['status'][] = ['NEW', 'IN_PROGRESS', 'CLOSED_WON', 'CLOSED_LOST'];

const STATUS_LABELS: Record<Lead['status'], string> = {
  NEW: 'Yangi',
  IN_PROGRESS: 'Jarayonda',
  CLOSED_WON: 'Yopilgan',
  CLOSED_LOST: 'Rad etilgan',
};

const STATUS_COLORS: Record<string, string> = {
  NEW: 'bg-flame/10 text-flame border-flame/30',
  IN_PROGRESS: 'bg-sea/10 text-sea border-sea/30',
  CLOSED_WON: 'bg-success/10 text-success border-success/30',
  CLOSED_LOST: 'bg-line text-ink-dim border-line-strong',
};

export default function AdminLeadDetailPage() {
  const router = useRouter();
  const { id } = useParams<{ id: string }>();
  const [lead, setLead] = useState<Lead | null>(null);
  const [events, setEvents] = useState<LeadEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notes, setNotes] = useState('');
  const [status, setStatus] = useState<string>('NEW');
  const [savedAt, setSavedAt] = useState<Date | null>(null);

  const loadEvents = () => {
    adminApi
      .leadEvents(id)
      .then((res) => {
        const data = (res as { data?: LeadEvent[] }) ?? {};
        setEvents((data.data ?? (res as LeadEvent[])) ?? []);
      })
      .catch(() => setEvents([]));
  };

  useEffect(() => {
    if (typeof window !== 'undefined' && !localStorage.getItem('tz-admin-access')) {
      router.push('/admin/login');
      return;
    }
    adminApi
      .getLead(id)
      .then((res) => {
        const data = (res as { data?: Lead }) ?? {};
        const l = (data.data ?? (res as Lead)) as Lead & { notes?: string };
        setLead(l);
        setNotes(l.notes ?? '');
        setStatus(l.status);
        setLoading(false);
      })
      .catch(() => setLoading(false));
    loadEvents();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, router]);

  const handleSave = async () => {
    setSaving(true);
    try {
      await adminApi.updateLead(id, { status, notes });
      setSavedAt(new Date());
      toast.success('Saqlandi');
      loadEvents();
    } catch {
      toast.error('Saqlashda xato');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-3xl space-y-4">
        <div className="h-10 w-32 skeleton rounded-2xl" />
        <div className="h-32 skeleton rounded-3xl" />
        <div className="h-64 skeleton rounded-3xl" />
      </div>
    );
  }

  if (!lead) {
    return (
      <div className="mx-auto max-w-3xl rounded-3xl border border-line bg-bg-card p-16 text-center">
        <p className="font-serif text-h3 italic text-ink-paper">Murojaat topilmadi</p>
        <Link href="/admin/leads" className="mt-4 inline-block text-flame hover:underline">
          ← Murojaatlar ro'yxatiga qaytish
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      <Link
        href="/admin/leads"
        className="mb-6 inline-flex items-center gap-2 text-[13px] text-ink-muted hover:text-ink-paper transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Murojaatlar ro'yxati
      </Link>

      {/* Sarlavha */}
      <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="font-serif text-h1 italic text-ink-paper">{lead.name}</h1>
          <p className="mt-1 text-[13px] text-ink-dim font-mono">{lead.id}</p>
        </div>
        <span className={cn(
          'inline-block self-start rounded-full border px-3 py-1 text-[11px] font-medium uppercase tracking-wider',
          STATUS_COLORS[lead.status] ?? STATUS_COLORS.NEW,
        )}>
          {STATUS_LABELS[lead.status] ?? lead.status}
        </span>
      </div>

      {/* Kontakt kartochkasi */}
      <section className="rounded-3xl border border-line bg-bg-card p-6 mb-6">
        <h2 className="mb-4 text-[11px] font-medium uppercase tracking-wider text-ink-dim">Kontakt</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Field icon={Phone} label="Telefon">
            <a href={`tel:${lead.phone}`} className="font-mono text-[14px] text-ink-paper hover:text-flame">
              {lead.phone}
            </a>
          </Field>
          {lead.email && (
            <Field icon={Mail} label="Email">
              <a href={`mailto:${lead.email}`} className="font-mono text-[14px] text-ink-paper hover:text-flame inline-flex items-center gap-1">
                {lead.email}
                <ExternalLink className="h-3 w-3 opacity-50" />
              </a>
            </Field>
          )}
          {(lead as Lead & { company?: string | null }).company && (
            <Field icon={Building2} label="Kompaniya">
              <span className="text-[14px] text-ink-paper">{(lead as Lead & { company?: string | null }).company}</span>
            </Field>
          )}
          {(lead as Lead & { projectType?: string | null }).projectType && (
            <Field icon={Briefcase} label="Loyiha turi">
              <span className="text-[14px] text-ink-paper">{(lead as Lead & { projectType?: string | null }).projectType}</span>
            </Field>
          )}
          {lead.budget && (
            <Field icon={DollarSign} label="Byudjet">
              <span className="text-[14px] text-ink-paper">{lead.budget}</span>
            </Field>
          )}
          <Field icon={Calendar} label="Yaratilgan">
            <span className="text-[14px] text-ink-paper">
              {new Date(lead.createdAt).toLocaleString('en-GB', {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </span>
          </Field>
        </div>
      </section>

      {/* Xabar */}
      {lead.message && (
        <section className="rounded-3xl border border-line bg-bg-card p-6 mb-6">
          <h2 className="mb-3 text-[11px] font-medium uppercase tracking-wider text-ink-dim">Xabar</h2>
          <p className="whitespace-pre-line text-[15px] text-ink-paper leading-relaxed">
            {lead.message}
          </p>
        </section>
      )}

      {/* Holat va eslatmalar */}
      <section className="rounded-3xl border border-line bg-bg-card p-6 mb-6 space-y-4">
        <div>
          <label className="block mb-2 text-[11px] font-medium uppercase tracking-wider text-ink-dim">
            Holat
          </label>
          <div className="flex flex-wrap gap-2">
            {STATUS_OPTIONS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStatus(s)}
                className={cn(
                  'rounded-full border px-4 py-1.5 text-[12px] font-medium uppercase tracking-wider transition-colors',
                  status === s
                    ? STATUS_COLORS[s] ?? STATUS_COLORS.NEW
                    : 'border-line bg-bg-raised text-ink-dim hover:text-ink-paper',
                )}
              >
                {STATUS_LABELS[s]}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block mb-2 text-[11px] font-medium uppercase tracking-wider text-ink-dim">
            Eslatmalar
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={6}
            placeholder="Ichki eslatmalar, qo'ng'iroq tafsilotlari, keyingi qadamlar..."
            className="admin-input resize-y"
          />
        </div>

        <div className="flex items-center justify-between">
          {savedAt && (
            <span className="text-[12px] text-ink-dim">
              Saqlangan: {savedAt.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}
            </span>
          )}
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="btn-flame ml-auto text-sm flex items-center gap-2"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            Saqlash
          </button>
        </div>
      </section>

      {/* Qo'shimcha ma'lumotlar */}
      <section className="rounded-3xl border border-line bg-bg-raised p-6 text-[12px] text-ink-dim">
        <div className="grid gap-2 md:grid-cols-3">
          <div>
            <span className="text-ink-dim">Manba: </span>
            <span className="font-mono text-ink-muted">{lead.source}</span>
          </div>
          {lead.ipAddress && (
            <div>
              <span className="text-ink-dim">IP: </span>
              <span className="font-mono text-ink-muted">{lead.ipAddress}</span>
            </div>
          )}
          <div>
            <span className="text-ink-dim">Yangilangan: </span>
            <span className="font-mono text-ink-muted">
              {new Date(lead.updatedAt).toLocaleDateString('en-GB')}
            </span>
          </div>
        </div>
      </section>

      {/* Timeline */}
      {events.length > 0 && (
        <section className="mt-6 rounded-3xl border border-line bg-bg-card p-6">
          <h2 className="mb-5 text-[11px] font-medium uppercase tracking-wider text-ink-dim">
            Tarix ({events.length})
          </h2>
          <ol className="space-y-4">
            {events.map((ev) => (
              <li key={ev.id} className="flex gap-3">
                <div className="flex-shrink-0 flex flex-col items-center">
                  <span
                    className={cn(
                      'mt-1 h-2 w-2 rounded-full',
                      ev.type === 'STATUS_CHANGED'
                        ? 'bg-sea'
                        : ev.type === 'NOTE_ADDED'
                        ? 'bg-ink-muted'
                        : 'bg-flame',
                    )}
                  />
                  <span className="mt-1 w-px flex-1 bg-line" />
                </div>
                <div className="flex-1 pb-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[13px] text-ink-paper">
                      {ev.type === 'CREATED' && `Yaratildi (${ev.toValue ?? '—'})`}
                      {ev.type === 'STATUS_CHANGED' && (
                        <>
                          Holat:{' '}
                          <span className="text-ink-dim">{ev.fromValue}</span> →{' '}
                          <span className="font-medium text-flame">{ev.toValue}</span>
                        </>
                      )}
                      {ev.type === 'NOTE_ADDED' && 'Eslatma yangilandi'}
                      {ev.type === 'CONTACTED' && 'Bog\'lanildi'}
                    </span>
                    <time className="flex-shrink-0 font-mono text-[11px] text-ink-dim tabular-nums">
                      {new Date(ev.createdAt).toLocaleString('en-GB', {
                        day: '2-digit',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </time>
                  </div>
                  {ev.note && (
                    <p className="mt-1 line-clamp-2 text-[12px] italic text-ink-muted">
                      "{ev.note}"
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}
    </div>
  );
}

function Field({
  icon: Icon,
  label,
  children,
}: {
  icon: typeof Mail;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-1 flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-ink-dim">
        <Icon className="h-3 w-3" />
        {label}
      </div>
      {children}
    </div>
  );
}
