'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { adminBlogApi } from '@/lib/admin-client';
import BlogEditor from '../../_components/BlogEditor';

type RawPost = Record<string, unknown>;

export default function EditBlogPostPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [post, setPost] = useState<RawPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (typeof window !== 'undefined' && !localStorage.getItem('tz-admin-access')) {
      router.push('/admin/login');
      return;
    }

    adminBlogApi
      .list()
      .then((res) => {
        const items = (res as { data?: RawPost[] })?.data ?? (res as RawPost[]) ?? [];
        const found = (Array.isArray(items) ? items : []).find(
          (p: RawPost) => p.id === id,
        );
        setPost(found ?? null);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id, router]);

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl">
        <div className="h-10 w-40 skeleton rounded-2xl mb-8" />
        <div className="space-y-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-12 skeleton rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="mx-auto max-w-4xl rounded-3xl border border-line bg-bg-card p-16 text-center">
        <p className="font-serif text-h3 italic text-ink-paper">Maqola topilmadi</p>
      </div>
    );
  }

  return (
    <BlogEditor
      id={id}
      initial={post as Parameters<typeof BlogEditor>[0]['initial']}
    />
  );
}
