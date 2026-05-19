'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { toast } from 'sonner';
import { adminBlogApi } from '@/lib/admin-client';
import { cn } from '@/lib/utils';
import { Eye, Trash2, ToggleLeft, ToggleRight, Plus, Pencil } from 'lucide-react';

import type { AdminBlogRow as Post } from '@tizimla/types';

export default function AdminBlogPage() {
  const router = useRouter();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && !localStorage.getItem('tz-admin-access')) {
      router.push('/admin/login');
      return;
    }
    adminBlogApi
      .list()
      .then((res) => {
        const items = res ?? [];
        setPosts(Array.isArray(items) ? items : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [router]);

  const togglePublish = async (post: Post) => {
    const updated = { ...post, published: !post.published };
    setPosts((prev) => prev.map((p) => (p.id === post.id ? updated : p)));
    try {
      await adminBlogApi.update(post.id, { published: !post.published });
    } catch {
      setPosts((prev) => prev.map((p) => (p.id === post.id ? post : p)));
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Maqolani o'chirishni tasdiqlaysizmi?")) return;
    setDeleting(id);
    try {
      await adminBlogApi.delete(id);
      setPosts((prev) => prev.filter((p) => p.id !== id));
      toast.success('Maqola o\'chirildi');
    } catch {
      toast.error('O\'chirib bo\'lmadi');
    } finally {
      setDeleting(null);
    }
  };

  return (
    <div className="mx-auto max-w-6xl">
      <header className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="font-serif text-h1 text-ink-paper">Maqolalar</h1>
          <p className="mt-2 text-[15px] text-ink-muted">
            {posts.length} ta maqola · {posts.filter((p) => p.published).length} ta chop etilgan
          </p>
        </div>
        <Link
          href="/admin/blog/new"
          className="btn-flame text-sm gap-2 flex items-center"
        >
          <Plus className="h-4 w-4" />
          Yangi maqola
        </Link>
      </header>

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-16 skeleton rounded-2xl" />
          ))}
        </div>
      ) : posts.length === 0 ? (
        <div className="rounded-3xl border border-line bg-bg-raised p-16 text-center">
          <p className="font-serif text-h3 italic text-ink-paper">Hali maqola yo'q</p>
          <p className="mt-2 text-[14px] text-ink-muted">Birinchi maqolani qo'shing.</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-3xl border border-line bg-bg-card">
          <table className="w-full text-[14px]">
            <thead>
              <tr className="border-b border-line text-ink-dim">
                <th className="px-5 py-3 text-left text-[11px] font-medium uppercase tracking-wider">Sarlavha</th>
                <th className="px-5 py-3 text-left text-[11px] font-medium uppercase tracking-wider">Kategoriya</th>
                <th className="px-5 py-3 text-left text-[11px] font-medium uppercase tracking-wider">Ko'rishlar</th>
                <th className="px-5 py-3 text-left text-[11px] font-medium uppercase tracking-wider">Holat</th>
                <th className="px-5 py-3 text-left text-[11px] font-medium uppercase tracking-wider">Sana</th>
                <th className="px-5 py-3 text-right text-[11px] font-medium uppercase tracking-wider">Amallar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {posts.map((post) => (
                <tr key={post.id} className="transition-colors hover:bg-bg-elevated">
                  <td className="px-5 py-4 max-w-xs">
                    <div className="font-serif text-[16px] italic text-ink-paper truncate">
                      {post.title_uz}
                    </div>
                    <div className="font-mono text-[11px] text-ink-dim">{post.slug}</div>
                  </td>
                  <td className="px-5 py-4">
                    <span className="rounded-full bg-bg-raised border border-line px-3 py-1 text-[11px] uppercase tracking-wider text-ink-muted">
                      {post.category}
                    </span>
                  </td>
                  <td className="px-5 py-4 tabular-nums text-ink-muted">
                    <span className="flex items-center gap-1.5">
                      <Eye className="h-3.5 w-3.5" />
                      {post.viewCount}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <button
                      type="button"
                      onClick={() => togglePublish(post)}
                      className={cn(
                        'flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium uppercase tracking-wider transition-colors',
                        post.published
                          ? 'border-flame/30 bg-flame/10 text-flame'
                          : 'border-line bg-bg-raised text-ink-dim',
                      )}
                    >
                      {post.published ? (
                        <ToggleRight className="h-3.5 w-3.5" />
                      ) : (
                        <ToggleLeft className="h-3.5 w-3.5" />
                      )}
                      {post.published ? 'Chop etilgan' : 'Qoralama'}
                    </button>
                  </td>
                  <td className="px-5 py-4 text-[12px] text-ink-muted tabular-nums">
                    {new Date(post.publishedAt ?? post.createdAt).toLocaleDateString('en-GB', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </td>
                  <td className="px-5 py-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Link
                        href={`/admin/blog/${post.id}/edit`}
                        className="rounded-full p-2 text-ink-dim hover:bg-bg-elevated hover:text-ink-paper transition-colors"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleDelete(post.id)}
                        disabled={deleting === post.id}
                        className="rounded-full p-2 text-ink-dim hover:bg-flame/10 hover:text-flame transition-colors disabled:opacity-40"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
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
