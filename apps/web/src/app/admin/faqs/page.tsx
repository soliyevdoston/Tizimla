'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { adminFaqsApi } from '@/lib/admin-client';
import { cn } from '@/lib/utils';
import { Trash2, ToggleLeft, ToggleRight, Plus, X, Check, ChevronDown, ChevronUp } from 'lucide-react';

type Faq = {
  id: string;
  question_uz: string;
  category: string | null;
  published: boolean;
  order: number;
};

const EMPTY = {
  question_uz: '', question_ru: '', question_en: '',
  answer_uz: '', answer_ru: '', answer_en: '',
  category: '', order: 0, published: true,
};

export default function AdminFaqsPage() {
  const router = useRouter();
  const [items, setItems] = useState<Faq[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && !localStorage.getItem('tz-admin-access')) {
      router.push('/admin/login'); return;
    }
    load();
  }, [router]);

  function load() {
    adminFaqsApi.list()
      .then((res) => { setItems(Array.isArray(res) ? res : []); setLoading(false); })
      .catch(() => setLoading(false));
  }

  const togglePublish = async (item: Faq) => {
    const updated = { ...item, published: !item.published };
    setItems((prev) => prev.map((f) => (f.id === item.id ? updated : f)));
    try { await adminFaqsApi.update(item.id, { published: !item.published }); }
    catch { setItems((prev) => prev.map((f) => (f.id === item.id ? item : f))); }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Savolni o'chirishni tasdiqlaysizmi?")) return;
    setDeleting(id);
    try {
      await adminFaqsApi.delete(id);
      setItems((prev) => prev.filter((f) => f.id !== id));
      toast.success("Savol o'chirildi");
    } catch {
      toast.error("O'chirib bo'lmadi");
    } finally { setDeleting(null); }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await adminFaqsApi.create({ ...form, order: Number(form.order) });
      setShowForm(false); setForm(EMPTY); load();
      toast.success("Savol qo'shildi");
    } catch (err) {
      toast.error((err as { message?: string })?.message ?? "Yaratib bo'lmadi");
    } finally { setSaving(false); }
  };

  const tf = (key: keyof typeof EMPTY) => ({
    value: String(form[key]),
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value })),
  });

  return (
    <div className="mx-auto max-w-5xl">
      <header className="mb-8 flex items-end justify-between">
        <div>
          <h1 className="font-serif text-h1 text-ink-paper">Savol-javoblar</h1>
          <p className="mt-2 text-[15px] text-ink-muted">{items.length} ta savol</p>
        </div>
        <button type="button" onClick={() => setShowForm((v) => !v)}
          className={cn('btn-flame text-sm gap-2', showForm && 'bg-line text-ink-paper shadow-none')}>
          {showForm ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {showForm ? 'Bekor' : 'Yangi savol'}
        </button>
      </header>

      {showForm && (
        <form onSubmit={handleCreate} className="mb-8 rounded-3xl border border-line bg-bg-card p-8 space-y-4">
          <h2 className="font-serif text-h3 italic text-ink-paper">Yangi FAQ</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {[['question_uz','Savol (UZ)'],['question_ru','Savol (RU)'],['question_en','Savol (EN)']].map(([k,l]) => (
              <div key={k} className="flex flex-col gap-1 md:col-span-2">
                <label className="text-[11px] uppercase tracking-wider text-ink-dim">{l}</label>
                <input required className="admin-input" {...tf(k as keyof typeof EMPTY)} />
              </div>
            ))}
            {[['answer_uz','Javob (UZ)'],['answer_ru','Javob (RU)'],['answer_en','Javob (EN)']].map(([k,l]) => (
              <div key={k} className="flex flex-col gap-1 md:col-span-2">
                <label className="text-[11px] uppercase tracking-wider text-ink-dim">{l}</label>
                <textarea required rows={3} className="admin-input resize-none" {...tf(k as keyof typeof EMPTY)} />
              </div>
            ))}
            <div className="flex flex-col gap-1">
              <label className="text-[11px] uppercase tracking-wider text-ink-dim">Kategoriya</label>
              <input className="admin-input" placeholder="general / pricing / tech…" {...tf('category')} />
            </div>
            <div className="flex items-end gap-6">
              <div className="flex flex-col gap-1">
                <label className="text-[11px] uppercase tracking-wider text-ink-dim">Tartib</label>
                <input type="number" className="admin-input w-20" {...tf('order')} />
              </div>
              <label className="flex items-center gap-2 cursor-pointer text-[14px] text-ink-muted pb-2">
                <input type="checkbox" checked={form.published} onChange={(e) => setForm((f) => ({ ...f, published: e.target.checked }))} className="accent-flame" />
                Chop etish
              </label>
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={() => setShowForm(false)} className="btn-ghost text-sm">Bekor</button>
            <button type="submit" disabled={saving} className="btn-flame text-sm gap-2 disabled:opacity-50">
              {saving ? 'Saqlanmoqda…' : <><Check className="h-4 w-4" />Saqlash</>}
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-14 skeleton rounded-2xl" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-3xl border border-line bg-bg-raised p-16 text-center">
          <p className="font-serif text-h3 italic text-ink-paper">Hali savol yo'q</p>
        </div>
      ) : (
        <div className="space-y-2">
          {items.map((item) => (
            <div key={item.id} className="rounded-2xl border border-line bg-bg-card overflow-hidden">
              <div
                className="flex cursor-pointer items-center gap-4 px-6 py-4 hover:bg-bg-elevated transition-colors"
                onClick={() => setExpanded(expanded === item.id ? null : item.id)}
              >
                <span className="flex-1 font-serif text-[16px] italic text-ink-paper truncate">
                  {item.question_uz}
                </span>
                {item.category && (
                  <span className="rounded-full bg-bg border border-line px-2 py-0.5 text-[11px] text-ink-dim">{item.category}</span>
                )}
                <span className="tabular-nums text-[12px] text-ink-dim w-6 text-center">{item.order}</span>
                <button type="button" onClick={(e) => { e.stopPropagation(); togglePublish(item); }}
                  className={cn('rounded-full border px-3 py-1 text-[11px] transition-colors',
                    item.published ? 'border-flame/30 bg-flame/10 text-flame' : 'border-line bg-bg-raised text-ink-dim')}>
                  {item.published ? <ToggleRight className="h-3.5 w-3.5 inline" /> : <ToggleLeft className="h-3.5 w-3.5 inline" />}
                </button>
                <button type="button" onClick={(e) => { e.stopPropagation(); handleDelete(item.id); }}
                  disabled={deleting === item.id}
                  className="rounded-full p-1.5 text-ink-dim hover:bg-flame/10 hover:text-flame transition-colors disabled:opacity-40">
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
                {expanded === item.id ? <ChevronUp className="h-4 w-4 text-ink-dim shrink-0" /> : <ChevronDown className="h-4 w-4 text-ink-dim shrink-0" />}
              </div>
              {expanded === item.id && (
                <div className="border-t border-line px-6 py-4 text-[14px] text-ink-muted bg-bg">
                  {item.question_uz}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
