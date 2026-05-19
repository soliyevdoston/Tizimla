'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { adminServicesApi } from '@/lib/admin-client';
import { cn } from '@/lib/utils';
import { Trash2, ToggleLeft, ToggleRight, GripVertical, Plus, X, Check } from 'lucide-react';

type Service = {
  id: string;
  slug: string;
  icon: string;
  title_uz: string;
  priceFrom: number | null;
  order: number;
  published: boolean;
};

const EMPTY_FORM = {
  slug: '',
  icon: '⚙️',
  title_uz: '',
  title_ru: '',
  title_en: '',
  description_uz: '',
  description_ru: '',
  description_en: '',
  content_uz: '',
  content_ru: '',
  content_en: '',
  features: [] as string[],
  priceFrom: 0,
  order: 0,
  published: true,
};

export default function AdminServicesPage() {
  const router = useRouter();
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [featureInput, setFeatureInput] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined' && !localStorage.getItem('tz-admin-access')) {
      router.push('/admin/login');
      return;
    }
    load();
  }, [router]);

  function load() {
    adminServicesApi
      .list()
      .then((res) => {
        const items = res ?? [];
        setServices(Array.isArray(items) ? items : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }

  const togglePublish = async (svc: Service) => {
    const updated = { ...svc, published: !svc.published };
    setServices((prev) => prev.map((s) => (s.id === svc.id ? updated : s)));
    try {
      await adminServicesApi.update(svc.id, { published: !svc.published });
    } catch {
      setServices((prev) => prev.map((s) => (s.id === svc.id ? svc : s)));
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Xizmatni o'chirishni tasdiqlaysizmi?")) return;
    setDeleting(id);
    try {
      await adminServicesApi.delete(id);
      setServices((prev) => prev.filter((s) => s.id !== id));
      toast.success("Xizmat o'chirildi");
    } catch {
      toast.error("O'chirib bo'lmadi");
    } finally {
      setDeleting(null);
    }
  };

  const addFeature = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const val = featureInput.trim();
      if (val && !form.features.includes(val)) {
        setForm((f) => ({ ...f, features: [...f.features, val] }));
      }
      setFeatureInput('');
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await adminServicesApi.create({ ...form, priceFrom: Number(form.priceFrom), order: Number(form.order) });
      setShowForm(false);
      setForm(EMPTY_FORM);
      setFeatureInput('');
      load();
      toast.success('Xizmat yaratildi');
    } catch (err) {
      const message = (err as { message?: string })?.message ?? 'Yaratib bo\'lmadi';
      toast.error(message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl">
      <header className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="font-serif text-h1 text-ink-paper">Xizmatlar</h1>
          <p className="mt-2 text-[15px] text-ink-muted">
            {services.length} ta xizmat · {services.filter((s) => s.published).length} ta faol
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className={cn('btn-flame text-sm gap-2', showForm && 'bg-line text-ink-paper shadow-none')}
        >
          {showForm ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {showForm ? 'Bekor qilish' : 'Yangi xizmat'}
        </button>
      </header>

      {showForm && (
        <form onSubmit={handleCreate} className="mb-8 rounded-3xl border border-line bg-bg-card p-8 space-y-6">
          <h2 className="font-serif text-h3 italic text-ink-paper">Yangi xizmat</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex flex-col gap-1">
              <label className="text-[11px] uppercase tracking-wider text-ink-dim">Slug</label>
              <input required value={form.slug} onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))} className="admin-input" placeholder="restaurant-pos" />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[11px] uppercase tracking-wider text-ink-dim">Icon (emoji yoki URL)</label>
              <input value={form.icon} onChange={(e) => setForm((f) => ({ ...f, icon: e.target.value }))} className="admin-input" placeholder="⚙️" />
            </div>
            {(['uz', 'ru', 'en'] as const).map((lang) => (
              <div key={`title_${lang}`} className="flex flex-col gap-1">
                <label className="text-[11px] uppercase tracking-wider text-ink-dim">Sarlavha ({lang.toUpperCase()})</label>
                <input required value={(form as any)[`title_${lang}`]} onChange={(e) => setForm((f) => ({ ...f, [`title_${lang}`]: e.target.value }))} className="admin-input" />
              </div>
            ))}
            {(['uz', 'ru', 'en'] as const).map((lang) => (
              <div key={`desc_${lang}`} className="flex flex-col gap-1 md:col-span-2">
                <label className="text-[11px] uppercase tracking-wider text-ink-dim">Tavsif ({lang.toUpperCase()})</label>
                <input required value={(form as any)[`description_${lang}`]} onChange={(e) => setForm((f) => ({ ...f, [`description_${lang}`]: e.target.value }))} className="admin-input" />
              </div>
            ))}
            {(['uz', 'ru', 'en'] as const).map((lang) => (
              <div key={`content_${lang}`} className="flex flex-col gap-1 md:col-span-2">
                <label className="text-[11px] uppercase tracking-wider text-ink-dim">Kontent ({lang.toUpperCase()})</label>
                <textarea rows={3} value={(form as any)[`content_${lang}`]} onChange={(e) => setForm((f) => ({ ...f, [`content_${lang}`]: e.target.value }))} className="admin-input resize-none" />
              </div>
            ))}
            <div className="flex flex-col gap-1">
              <label className="text-[11px] uppercase tracking-wider text-ink-dim">Narx (dan, $)</label>
              <input type="number" value={form.priceFrom} onChange={(e) => setForm((f) => ({ ...f, priceFrom: Number(e.target.value) }))} className="admin-input" />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[11px] uppercase tracking-wider text-ink-dim">Tartib</label>
              <input type="number" value={form.order} onChange={(e) => setForm((f) => ({ ...f, order: Number(e.target.value) }))} className="admin-input" />
            </div>
            <div className="flex flex-col gap-2 md:col-span-2">
              <label className="text-[11px] uppercase tracking-wider text-ink-dim">Xususiyatlar (Enter bilan qo'shing)</label>
              <input value={featureInput} onChange={(e) => setFeatureInput(e.target.value)} onKeyDown={addFeature} className="admin-input" placeholder="POS, Inventory, Reports…" />
              {form.features.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {form.features.map((f) => (
                    <span key={f} className="inline-flex items-center gap-1 rounded-full bg-bg-surface border border-line px-3 py-1 text-[12px] text-ink-muted">
                      {f}
                      <button type="button" onClick={() => setForm((prev) => ({ ...prev, features: prev.features.filter((x) => x !== f) }))} className="hover:text-flame"><X className="h-3 w-3" /></button>
                    </span>
                  ))}
                </div>
              )}
            </div>
            <label className="flex items-center gap-2 cursor-pointer text-[14px] text-ink-muted">
              <input type="checkbox" checked={form.published} onChange={(e) => setForm((f) => ({ ...f, published: e.target.checked }))} className="accent-flame" />
              Chop etish
            </label>
          </div>
          <div className="flex justify-end gap-3">
            <button type="button" onClick={() => setShowForm(false)} className="btn-ghost text-sm">Bekor</button>
            <button type="submit" disabled={saving} className="btn-flame text-sm gap-2 disabled:opacity-50">
              {saving ? 'Saqlanmoqda…' : <><Check className="h-4 w-4" /> Saqlash</>}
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
      ) : services.length === 0 ? (
        <div className="rounded-3xl border border-line bg-bg-raised p-16 text-center">
          <p className="font-serif text-h3 italic text-ink-paper">Hali xizmat yo'q</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-3xl border border-line bg-bg-card">
          <table className="w-full text-[14px]">
            <thead>
              <tr className="border-b border-line text-ink-dim">
                <th className="px-5 py-3 text-left text-[11px] font-medium uppercase tracking-wider w-6" />
                <th className="px-5 py-3 text-left text-[11px] font-medium uppercase tracking-wider">Xizmat</th>
                <th className="px-5 py-3 text-left text-[11px] font-medium uppercase tracking-wider">Narx</th>
                <th className="px-5 py-3 text-left text-[11px] font-medium uppercase tracking-wider">Tartib</th>
                <th className="px-5 py-3 text-left text-[11px] font-medium uppercase tracking-wider">Holat</th>
                <th className="px-5 py-3 text-right text-[11px] font-medium uppercase tracking-wider">Amallar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {services.map((svc) => (
                <tr key={svc.id} className="transition-colors hover:bg-bg-elevated">
                  <td className="px-3 py-4 text-ink-dim">
                    <GripVertical className="h-4 w-4" />
                  </td>
                  <td className="px-5 py-4 max-w-xs">
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{svc.icon}</span>
                      <div>
                        <div className="font-serif text-[16px] italic text-ink-paper">{svc.title_uz}</div>
                        <div className="font-mono text-[11px] text-ink-dim">{svc.slug}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 tabular-nums text-ink-muted">
                    {svc.priceFrom ? `$${svc.priceFrom.toLocaleString()} dan` : '—'}
                  </td>
                  <td className="px-5 py-4 tabular-nums text-ink-muted">{svc.order}</td>
                  <td className="px-5 py-4">
                    <button
                      type="button"
                      onClick={() => togglePublish(svc)}
                      className={cn(
                        'flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium transition-colors',
                        svc.published
                          ? 'border-flame/30 bg-flame/10 text-flame'
                          : 'border-line bg-bg-raised text-ink-dim',
                      )}
                    >
                      {svc.published ? <ToggleRight className="h-3.5 w-3.5" /> : <ToggleLeft className="h-3.5 w-3.5" />}
                      {svc.published ? 'Faol' : 'Nofaol'}
                    </button>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => handleDelete(svc.id)}
                      disabled={deleting === svc.id}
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
