'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { adminProjectsApi } from '@/lib/admin-client';
import { cn } from '@/lib/utils';
import {
  Eye,
  Trash2,
  ToggleLeft,
  ToggleRight,
  Plus,
  Star,
  StarOff,
  X,
  Check,
} from 'lucide-react';

type Project = {
  id: string;
  slug: string;
  title_uz: string;
  category: string;
  status: 'ACTIVE' | 'COMPLETED' | 'ARCHIVED';
  published: boolean;
  featured: boolean;
  viewCount: number;
  year: number;
};

const STATUS_COLORS: Record<Project['status'], string> = {
  ACTIVE: 'border-flame/30 bg-flame/10 text-flame',
  COMPLETED: 'border-sea/30 bg-sea/10 text-sea',
  ARCHIVED: 'border-line bg-bg-raised text-ink-dim',
};

const EMPTY_FORM = {
  slug: '',
  title_uz: '',
  title_ru: '',
  title_en: '',
  description_uz: '',
  description_ru: '',
  description_en: '',
  content_uz: '',
  content_ru: '',
  content_en: '',
  category: 'web',
  cover: '/images/projects/placeholder.jpg',
  images: [] as string[],
  techStack: [] as string[],
  year: new Date().getFullYear(),
  featured: false,
  published: false,
  status: 'ACTIVE',
};

export default function AdminProjectsPage() {
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [techInput, setTechInput] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined' && !localStorage.getItem('tz-admin-access')) {
      router.push('/admin/login');
      return;
    }
    load();
  }, [router]);

  function load() {
    adminProjectsApi
      .list()
      .then((res) => {
        const items = res ?? [];
        setProjects(Array.isArray(items) ? items : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }

  const toggleField = async (project: Project, field: 'published' | 'featured') => {
    const updated = { ...project, [field]: !project[field] };
    setProjects((prev) => prev.map((p) => (p.id === project.id ? updated : p)));
    try {
      await adminProjectsApi.update(project.id, { [field]: !project[field] });
    } catch {
      setProjects((prev) => prev.map((p) => (p.id === project.id ? project : p)));
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Loyihani o'chirishni tasdiqlaysizmi?")) return;
    setDeleting(id);
    try {
      await adminProjectsApi.delete(id);
      setProjects((prev) => prev.filter((p) => p.id !== id));
      toast.success('Loyiha o\'chirildi');
    } catch {
      toast.error('O\'chirib bo\'lmadi');
    } finally {
      setDeleting(null);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await adminProjectsApi.create({
        ...form,
        year: Number(form.year),
      });
      setShowForm(false);
      setForm(EMPTY_FORM);
      setTechInput('');
      load();
      toast.success("Loyiha yaratildi");
    } catch (err) {
      toast.error((err as { message?: string })?.message ?? "Yaratib bo'lmadi");
    } finally {
      setSaving(false);
    }
  };

  const addTech = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const val = techInput.trim();
      if (val && !form.techStack.includes(val)) {
        setForm((f) => ({ ...f, techStack: [...f.techStack, val] }));
      }
      setTechInput('');
    }
  };

  const removeTech = (tech: string) => {
    setForm((f) => ({ ...f, techStack: f.techStack.filter((t) => t !== tech) }));
  };

  return (
    <div className="mx-auto max-w-6xl">
      <header className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="font-serif text-h1 text-ink-paper">Loyihalar</h1>
          <p className="mt-2 text-[15px] text-ink-muted">
            {projects.length} ta loyiha · {projects.filter((p) => p.published).length} ta chop etilgan
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className={cn('btn-flame text-sm gap-2', showForm && 'bg-line text-ink-paper shadow-none')}
        >
          {showForm ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {showForm ? 'Bekor qilish' : 'Yangi loyiha'}
        </button>
      </header>

      {/* Yaratish formasi */}
      {showForm && (
        <form
          onSubmit={handleCreate}
          className="mb-8 rounded-3xl border border-line bg-bg-card p-8 space-y-6"
        >
          <h2 className="font-serif text-h3 italic text-ink-paper">Yangi loyiha</h2>

          <div className="grid gap-4 md:grid-cols-2">
            {/* Slug va kategoriya */}
            <div className="flex flex-col gap-1">
              <label className="text-[11px] uppercase tracking-wider text-ink-dim">Slug</label>
              <input
                required
                value={form.slug}
                onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
                className="admin-input"
                placeholder="my-project"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[11px] uppercase tracking-wider text-ink-dim">Kategoriya</label>
              <input
                required
                value={form.category}
                onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                className="admin-input"
                placeholder="system / web / mobile"
              />
            </div>

            {/* Sarlavhalar */}
            <div className="flex flex-col gap-1">
              <label className="text-[11px] uppercase tracking-wider text-ink-dim">Sarlavha (UZ)</label>
              <input required value={form.title_uz} onChange={(e) => setForm((f) => ({ ...f, title_uz: e.target.value }))} className="admin-input" />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[11px] uppercase tracking-wider text-ink-dim">Sarlavha (RU)</label>
              <input required value={form.title_ru} onChange={(e) => setForm((f) => ({ ...f, title_ru: e.target.value }))} className="admin-input" />
            </div>
            <div className="flex flex-col gap-1 md:col-span-2">
              <label className="text-[11px] uppercase tracking-wider text-ink-dim">Sarlavha (EN)</label>
              <input required value={form.title_en} onChange={(e) => setForm((f) => ({ ...f, title_en: e.target.value }))} className="admin-input" />
            </div>

            {/* Tavsiflar */}
            <div className="flex flex-col gap-1 md:col-span-2">
              <label className="text-[11px] uppercase tracking-wider text-ink-dim">Tavsif (UZ)</label>
              <input required value={form.description_uz} onChange={(e) => setForm((f) => ({ ...f, description_uz: e.target.value }))} className="admin-input" />
            </div>
            <div className="flex flex-col gap-1 md:col-span-2">
              <label className="text-[11px] uppercase tracking-wider text-ink-dim">Tavsif (RU)</label>
              <input required value={form.description_ru} onChange={(e) => setForm((f) => ({ ...f, description_ru: e.target.value }))} className="admin-input" />
            </div>
            <div className="flex flex-col gap-1 md:col-span-2">
              <label className="text-[11px] uppercase tracking-wider text-ink-dim">Tavsif (EN)</label>
              <input required value={form.description_en} onChange={(e) => setForm((f) => ({ ...f, description_en: e.target.value }))} className="admin-input" />
            </div>

            {/* Kontent */}
            <div className="flex flex-col gap-1 md:col-span-2">
              <label className="text-[11px] uppercase tracking-wider text-ink-dim">Kontent (UZ) — Markdown</label>
              <textarea rows={4} value={form.content_uz} onChange={(e) => setForm((f) => ({ ...f, content_uz: e.target.value }))} className="admin-input resize-none" />
            </div>
            <div className="flex flex-col gap-1 md:col-span-2">
              <label className="text-[11px] uppercase tracking-wider text-ink-dim">Kontent (RU)</label>
              <textarea rows={4} value={form.content_ru} onChange={(e) => setForm((f) => ({ ...f, content_ru: e.target.value }))} className="admin-input resize-none" />
            </div>
            <div className="flex flex-col gap-1 md:col-span-2">
              <label className="text-[11px] uppercase tracking-wider text-ink-dim">Kontent (EN)</label>
              <textarea rows={4} value={form.content_en} onChange={(e) => setForm((f) => ({ ...f, content_en: e.target.value }))} className="admin-input resize-none" />
            </div>

            {/* Asosiy rasm va yil */}
            <div className="flex flex-col gap-1">
              <label className="text-[11px] uppercase tracking-wider text-ink-dim">Cover URL</label>
              <input value={form.cover} onChange={(e) => setForm((f) => ({ ...f, cover: e.target.value }))} className="admin-input" />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[11px] uppercase tracking-wider text-ink-dim">Yil</label>
              <input type="number" value={form.year} onChange={(e) => setForm((f) => ({ ...f, year: Number(e.target.value) }))} className="admin-input" />
            </div>

            {/* Texnologiyalar */}
            <div className="flex flex-col gap-2 md:col-span-2">
              <label className="text-[11px] uppercase tracking-wider text-ink-dim">Tech stack (Enter yoki vergul bilan qo'shing)</label>
              <input
                value={techInput}
                onChange={(e) => setTechInput(e.target.value)}
                onKeyDown={addTech}
                className="admin-input"
                placeholder="Next.js, NestJS…"
              />
              {form.techStack.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {form.techStack.map((t) => (
                    <span key={t} className="inline-flex items-center gap-1 rounded-full bg-bg-surface border border-line px-3 py-1 text-[12px] text-ink-muted">
                      {t}
                      <button type="button" onClick={() => removeTech(t)} className="hover:text-flame">
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* O'tkazgichlar */}
            <div className="flex items-center gap-6">
              <label className="flex items-center gap-2 cursor-pointer text-[14px] text-ink-muted">
                <input
                  type="checkbox"
                  checked={form.published}
                  onChange={(e) => setForm((f) => ({ ...f, published: e.target.checked }))}
                  className="accent-flame"
                />
                Chop etish
              </label>
              <label className="flex items-center gap-2 cursor-pointer text-[14px] text-ink-muted">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) => setForm((f) => ({ ...f, featured: e.target.checked }))}
                  className="accent-flame"
                />
                Tanlangan
              </label>
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <button type="button" onClick={() => setShowForm(false)} className="btn-ghost text-sm">
              Bekor
            </button>
            <button type="submit" disabled={saving} className="btn-flame text-sm gap-2 disabled:opacity-50">
              {saving ? 'Saqlanmoqda…' : <><Check className="h-4 w-4" /> Saqlash</>}
            </button>
          </div>
        </form>
      )}

      {/* Jadval */}
      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-16 skeleton rounded-2xl" />
          ))}
        </div>
      ) : projects.length === 0 ? (
        <div className="rounded-3xl border border-line bg-bg-raised p-16 text-center">
          <p className="font-serif text-h3 italic text-ink-paper">Hali loyiha yo'q</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-3xl border border-line bg-bg-card">
          <table className="w-full text-[14px]">
            <thead>
              <tr className="border-b border-line text-ink-dim">
                <th className="px-5 py-3 text-left text-[11px] font-medium uppercase tracking-wider">Loyiha</th>
                <th className="px-5 py-3 text-left text-[11px] font-medium uppercase tracking-wider">Kategoriya</th>
                <th className="px-5 py-3 text-left text-[11px] font-medium uppercase tracking-wider">Status</th>
                <th className="px-5 py-3 text-left text-[11px] font-medium uppercase tracking-wider">Ko'rishlar</th>
                <th className="px-5 py-3 text-left text-[11px] font-medium uppercase tracking-wider">Holat</th>
                <th className="px-5 py-3 text-right text-[11px] font-medium uppercase tracking-wider">Amallar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {projects.map((project) => (
                <tr key={project.id} className="transition-colors hover:bg-bg-elevated">
                  <td className="px-5 py-4 max-w-xs">
                    <div className="font-serif text-[16px] italic text-ink-paper truncate">
                      {project.title_uz}
                    </div>
                    <div className="font-mono text-[11px] text-ink-dim">{project.slug} · {project.year}</div>
                  </td>
                  <td className="px-5 py-4">
                    <span className="rounded-full bg-bg-raised border border-line px-3 py-1 text-[11px] uppercase tracking-wider text-ink-muted">
                      {project.category}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <span className={cn('rounded-full border px-3 py-1 text-[11px] font-medium uppercase tracking-wider', STATUS_COLORS[project.status])}>
                      {project.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 tabular-nums text-ink-muted">
                    <span className="flex items-center gap-1.5">
                      <Eye className="h-3.5 w-3.5" />
                      {project.viewCount}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleField(project, 'published')}
                        title={project.published ? 'Chop etilgan' : 'Qoralama'}
                        className={cn(
                          'rounded-full border p-1.5 transition-colors',
                          project.published
                            ? 'border-flame/30 bg-flame/10 text-flame'
                            : 'border-line bg-bg-raised text-ink-dim hover:text-ink-muted',
                        )}
                      >
                        {project.published ? <ToggleRight className="h-3.5 w-3.5" /> : <ToggleLeft className="h-3.5 w-3.5" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleField(project, 'featured')}
                        title={project.featured ? 'Featured' : 'Not featured'}
                        className={cn(
                          'rounded-full border p-1.5 transition-colors',
                          project.featured
                            ? 'border-amber-500/30 bg-amber-500/10 text-amber-400'
                            : 'border-line bg-bg-raised text-ink-dim hover:text-ink-muted',
                        )}
                      >
                        {project.featured ? <Star className="h-3.5 w-3.5" /> : <StarOff className="h-3.5 w-3.5" />}
                      </button>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => handleDelete(project.id)}
                      disabled={deleting === project.id}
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
