'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { adminBlogApi, uploadsApi } from '@/lib/admin-client';
import { cn } from '@/lib/utils';
import { X, Loader2, ArrowLeft, Upload } from 'lucide-react';
import Link from 'next/link';

type Locale = 'uz' | 'ru' | 'en';

type FormData = {
  slug: string;
  title_uz: string; title_ru: string; title_en: string;
  excerpt_uz: string; excerpt_ru: string; excerpt_en: string;
  content_uz: string; content_ru: string; content_en: string;
  cover: string;
  category: string;
  tags: string[];
  author: string;
  readingTime: number;
  published: boolean;
};

type Props = {
  id?: string;
  initial?: Partial<FormData>;
};

const LOCALES: { key: Locale; label: string }[] = [
  { key: 'uz', label: "O'zbek" },
  { key: 'ru', label: 'Русский' },
  { key: 'en', label: 'English' },
];

const CATEGORIES = ['insights', 'case-study', 'tech', 'news'];

export default function BlogEditor({ id, initial }: Props) {
  const router = useRouter();
  const [form, setForm] = useState<FormData>({
    slug: initial?.slug ?? '',
    title_uz: initial?.title_uz ?? '',
    title_ru: initial?.title_ru ?? '',
    title_en: initial?.title_en ?? '',
    excerpt_uz: initial?.excerpt_uz ?? '',
    excerpt_ru: initial?.excerpt_ru ?? '',
    excerpt_en: initial?.excerpt_en ?? '',
    content_uz: initial?.content_uz ?? '',
    content_ru: initial?.content_ru ?? '',
    content_en: initial?.content_en ?? '',
    cover: initial?.cover ?? '',
    category: initial?.category ?? 'insights',
    tags: initial?.tags ?? [],
    author: initial?.author ?? 'Tizimla jamoasi',
    readingTime: initial?.readingTime ?? 5,
    published: initial?.published ?? false,
  });
  const [locale, setLocale] = useState<Locale>('uz');
  const [tagInput, setTagInput] = useState('');
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const coverInputRef = useRef<HTMLInputElement>(null);

  const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const { url } = await uploadsApi.upload(file, 'blog');
      setForm((f) => ({ ...f, cover: url }));
    } catch {
      setError('Rasm yuklashda xato yuz berdi');
    } finally {
      setUploading(false);
    }
  };

  const field = (name: string) => ({
    value: (form as Record<string, unknown>)[name] as string ?? '',
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [name]: e.target.value })),
  });

  const addTag = (raw: string) => {
    const tag = raw.trim().toLowerCase();
    if (tag && !form.tags.includes(tag)) {
      setForm((f) => ({ ...f, tags: [...f.tags, tag] }));
    }
    setTagInput('');
  };

  const removeTag = (tag: string) =>
    setForm((f) => ({ ...f, tags: f.tags.filter((t) => t !== tag) }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const payload = {
        ...form,
        readingTime: Number(form.readingTime),
      };
      if (id) {
        await adminBlogApi.update(id, payload as Record<string, unknown>);
        toast.success('Maqola yangilandi');
      } else {
        await adminBlogApi.create(payload as Record<string, unknown>);
        toast.success('Maqola yaratildi');
      }
      router.push('/admin/blog');
    } catch (err: unknown) {
      const message = (err as { message?: string })?.message ?? 'Saqlashda xato yuz berdi';
      setError(message);
      toast.error(message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-8 flex items-center gap-4">
        <Link
          href="/admin/blog"
          className="flex items-center gap-2 text-[13px] text-ink-muted hover:text-ink-paper transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Orqaga
        </Link>
        <h1 className="font-serif text-h2 text-ink-paper">
          {id ? 'Maqolani tahrirlash' : 'Yangi maqola'}
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Asosiy ma'lumotlar */}
        <section className="rounded-3xl border border-line bg-bg-card p-6 space-y-4">
          <h2 className="text-[11px] font-medium uppercase tracking-wider text-ink-dim">Asosiy</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-[12px] text-ink-muted mb-1">Slug *</label>
              <input
                {...field('slug')}
                required
                placeholder="maqola-slugi"
                className="admin-input font-mono text-[13px]"
              />
            </div>
            <div>
              <label className="block text-[12px] text-ink-muted mb-1">Asosiy rasm</label>
              <div className="flex gap-2">
                <input
                  {...field('cover')}
                  placeholder="https://cdn.tizimla.uz/blog/..."
                  className="admin-input flex-1"
                />
                <input
                  ref={coverInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleCoverUpload}
                />
                <button
                  type="button"
                  onClick={() => coverInputRef.current?.click()}
                  disabled={uploading}
                  className="flex items-center gap-1.5 rounded-2xl border border-line bg-bg-raised px-3 py-2 text-[12px] text-ink-muted hover:text-ink-paper transition-colors disabled:opacity-50"
                >
                  {uploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5" />}
                  Yuklash
                </button>
              </div>
            </div>
            <div>
              <label className="block text-[12px] text-ink-muted mb-1">Kategoriya *</label>
              <select {...field('category')} required className="admin-input">
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[12px] text-ink-muted mb-1">Muallif *</label>
              <input
                {...field('author')}
                required
                placeholder="Tizimla jamoasi"
                className="admin-input"
              />
            </div>
            <div>
              <label className="block text-[12px] text-ink-muted mb-1">O'qish vaqti (daqiqa)</label>
              <input
                type="number"
                value={form.readingTime}
                min={1}
                max={120}
                onChange={(e) => setForm((f) => ({ ...f, readingTime: Number(e.target.value) }))}
                className="admin-input"
              />
            </div>
            <div className="flex items-end gap-3">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.published}
                  onChange={(e) => setForm((f) => ({ ...f, published: e.target.checked }))}
                  className="h-4 w-4 rounded accent-flame"
                />
                <span className="text-[14px] text-ink-paper">Chop etilsin</span>
              </label>
            </div>
          </div>

          {/* Teglar */}
          <div>
            <label className="block text-[12px] text-ink-muted mb-1">Teglar</label>
            <div className="flex flex-wrap gap-2 rounded-2xl border border-line bg-bg-raised px-3 py-2 min-h-[42px]">
              {form.tags.map((tag) => (
                <span
                  key={tag}
                  className="flex items-center gap-1 rounded-full bg-bg-elevated border border-line px-3 py-0.5 text-[12px] text-ink-muted"
                >
                  {tag}
                  <button type="button" onClick={() => removeTag(tag)}>
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
              <input
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ',') {
                    e.preventDefault();
                    addTag(tagInput);
                  }
                }}
                placeholder="Teg qo'shing (Enter)"
                className="flex-1 min-w-[120px] bg-transparent outline-none text-[13px] text-ink-paper placeholder:text-ink-dim"
              />
            </div>
          </div>
        </section>

        {/* Til almashtirgich */}
        <section className="rounded-3xl border border-line bg-bg-card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-[11px] font-medium uppercase tracking-wider text-ink-dim">Kontent</h2>
            <div className="flex gap-1 rounded-full border border-line bg-bg-raised p-1">
              {LOCALES.map(({ key, label }) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setLocale(key)}
                  className={cn(
                    'rounded-full px-3 py-1 text-[12px] font-medium transition-colors',
                    locale === key
                      ? 'bg-flame text-white'
                      : 'text-ink-muted hover:text-ink-paper',
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-[12px] text-ink-muted mb-1">Sarlavha *</label>
              <input
                {...field(`title_${locale}`)}
                required={locale === 'uz'}
                placeholder={`Maqola sarlavhasi (${locale})`}
                className="admin-input font-serif text-[16px] italic"
              />
            </div>
            <div>
              <label className="block text-[12px] text-ink-muted mb-1">Qisqacha</label>
              <textarea
                {...field(`excerpt_${locale}`)}
                rows={2}
                placeholder={`Qisqacha tavsif (${locale})`}
                className="admin-input resize-none"
              />
            </div>
            <div>
              <label className="block text-[12px] text-ink-muted mb-1">
                Kontent (Markdown)
              </label>
              <textarea
                {...field(`content_${locale}`)}
                required={locale === 'uz'}
                rows={20}
                placeholder={`## Sarlavha\n\nMatn...\n\n**Kuchli matn** va \`kod\``}
                className="admin-input resize-y font-mono text-[13px] leading-relaxed"
              />
            </div>
          </div>
        </section>

        {error && (
          <p className="rounded-2xl border border-red-900/30 bg-red-950/20 px-4 py-3 text-[13px] text-red-400">
            {error}
          </p>
        )}

        <div className="flex justify-end gap-3">
          <Link
            href="/admin/blog"
            className="rounded-full border border-line px-6 py-2 text-[14px] text-ink-muted hover:text-ink-paper transition-colors"
          >
            Bekor qilish
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="btn-flame text-sm min-w-[120px] flex items-center justify-center gap-2"
          >
            {saving && <Loader2 className="h-4 w-4 animate-spin" />}
            {saving ? 'Saqlanmoqda...' : id ? 'Saqlash' : 'Yaratish'}
          </button>
        </div>
      </form>
    </div>
  );
}
