'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { adminTestimonialsApi } from '@/lib/admin-client';
import { cn } from '@/lib/utils';
import { Trash2, ToggleLeft, ToggleRight, Plus, X, Check, Star } from 'lucide-react';

type Testimonial = {
  id: string;
  name: string;
  position: string;
  company: string;
  rating: number;
  published: boolean;
  order: number;
};

const EMPTY = {
  name: '', position: '', company: '',
  content_uz: '', content_ru: '', content_en: '',
  rating: 5, order: 0, published: true,
};

export default function AdminTestimonialsPage() {
  const router = useRouter();
  const [items, setItems] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && !localStorage.getItem('tz-admin-access')) {
      router.push('/admin/login'); return;
    }
    load();
  }, [router]);

  function load() {
    adminTestimonialsApi.list()
      .then((res) => { setItems(Array.isArray(res) ? res : []); setLoading(false); })
      .catch(() => setLoading(false));
  }

  const togglePublish = async (item: Testimonial) => {
    const updated = { ...item, published: !item.published };
    setItems((prev) => prev.map((t) => (t.id === item.id ? updated : t)));
    try { await adminTestimonialsApi.update(item.id, { published: !item.published }); }
    catch { setItems((prev) => prev.map((t) => (t.id === item.id ? item : t))); }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Fikrni o'chirishni tasdiqlaysizmi?")) return;
    setDeleting(id);
    try {
      await adminTestimonialsApi.delete(id);
      setItems((prev) => prev.filter((t) => t.id !== id));
      toast.success("Fikr o'chirildi");
    } catch {
      toast.error("O'chirib bo'lmadi");
    } finally { setDeleting(null); }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await adminTestimonialsApi.create({ ...form, rating: Number(form.rating), order: Number(form.order) });
      setShowForm(false); setForm(EMPTY); load();
      toast.success("Fikr qo'shildi");
    } catch (err) {
      toast.error((err as { message?: string })?.message ?? "Yaratib bo'lmadi");
    } finally { setSaving(false); }
  };

  const field = (key: keyof typeof EMPTY) => ({
    value: String(form[key]),
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value })),
  });

  return (
    <div className="mx-auto max-w-5xl">
      <header className="mb-8 flex items-end justify-between">
        <div>
          <h1 className="font-serif text-h1 text-ink-paper">Mijoz fikrlari</h1>
          <p className="mt-2 text-[15px] text-ink-muted">{items.length} ta sharh</p>
        </div>
        <button type="button" onClick={() => setShowForm((v) => !v)}
          className={cn('btn-flame text-sm gap-2', showForm && 'bg-line text-ink-paper shadow-none')}>
          {showForm ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {showForm ? 'Bekor' : 'Yangi sharh'}
        </button>
      </header>

      {showForm && (
        <form onSubmit={handleCreate} className="mb-8 rounded-3xl border border-line bg-bg-card p-8 space-y-4">
          <h2 className="font-serif text-h3 italic text-ink-paper">Yangi mijoz fikri</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {[['name', 'Ism'], ['position', 'Lavozim'], ['company', 'Kompaniya']] .map(([k, label]) => (
              <div key={k} className="flex flex-col gap-1">
                <label className="text-[11px] uppercase tracking-wider text-ink-dim">{label}</label>
                <input required className="admin-input" {...field(k as keyof typeof EMPTY)} />
              </div>
            ))}
            <div className="flex flex-col gap-1">
              <label className="text-[11px] uppercase tracking-wider text-ink-dim">Reyting (1–5)</label>
              <input type="number" min="1" max="5" className="admin-input" {...field('rating')} />
            </div>
            {[['content_uz', 'Sharh (UZ)'], ['content_ru', 'Sharh (RU)'], ['content_en', 'Sharh (EN)']] .map(([k, label]) => (
              <div key={k} className="flex flex-col gap-1 md:col-span-2">
                <label className="text-[11px] uppercase tracking-wider text-ink-dim">{label}</label>
                <textarea required rows={3} className="admin-input resize-none" {...field(k as keyof typeof EMPTY)} />
              </div>
            ))}
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 cursor-pointer text-[14px] text-ink-muted">
                <input type="checkbox" checked={form.published} onChange={(e) => setForm((f) => ({ ...f, published: e.target.checked }))} className="accent-flame" />
                Chop etish
              </label>
              <div className="flex flex-col gap-1">
                <label className="text-[11px] uppercase tracking-wider text-ink-dim">Tartib</label>
                <input type="number" className="admin-input w-20" {...field('order')} />
              </div>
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
            <div key={i} className="h-16 skeleton rounded-2xl" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-3xl border border-line bg-bg-raised p-16 text-center">
          <p className="font-serif text-h3 italic text-ink-paper">Hali fikr yo'q</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-3xl border border-line bg-bg-card">
          <table className="w-full text-[14px]">
            <thead>
              <tr className="border-b border-line text-ink-dim">
                {['Mijoz', 'Lavozim', 'Reyting', 'Tartib', 'Holat', ''].map((h) => (
                  <th key={h} className="px-5 py-3 text-left text-[11px] font-medium uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {items.map((item) => (
                <tr key={item.id} className="transition-colors hover:bg-bg-elevated">
                  <td className="px-5 py-4">
                    <div className="font-serif text-[16px] italic text-ink-paper">{item.name}</div>
                    <div className="text-[11px] text-ink-dim">{item.company}</div>
                  </td>
                  <td className="px-5 py-4 text-ink-muted">{item.position}</td>
                  <td className="px-5 py-4">
                    <span className="flex items-center gap-1 text-amber-400">
                      <Star className="h-3.5 w-3.5 fill-current" />
                      {item.rating}
                    </span>
                  </td>
                  <td className="px-5 py-4 tabular-nums text-ink-dim">{item.order}</td>
                  <td className="px-5 py-4">
                    <button type="button" onClick={() => togglePublish(item)}
                      className={cn('flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium transition-colors',
                        item.published ? 'border-flame/30 bg-flame/10 text-flame' : 'border-line bg-bg-raised text-ink-dim')}>
                      {item.published ? <ToggleRight className="h-3.5 w-3.5" /> : <ToggleLeft className="h-3.5 w-3.5" />}
                      {item.published ? 'Faol' : 'Yashirin'}
                    </button>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <button type="button" onClick={() => handleDelete(item.id)} disabled={deleting === item.id}
                      className="rounded-full p-2 text-ink-dim hover:bg-flame/10 hover:text-flame transition-colors disabled:opacity-40">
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
