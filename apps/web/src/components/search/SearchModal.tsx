'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';
import { Search, X, Loader2, FileText, FolderOpen, Wrench } from 'lucide-react';
import { searchApi, type SearchResultItem } from '@/lib/api-client';
import { track } from '@/lib/track';
import { cn } from '@/lib/utils';
import type { Locale } from '@tizimla/types';

const TYPE_ICON = {
  project: FolderOpen,
  blog: FileText,
  service: Wrench,
} as const;

const TYPE_LABEL: Record<string, Record<string, string>> = {
  project: { uz: 'Loyiha', ru: 'Проект', en: 'Project' },
  blog: { uz: 'Maqola', ru: 'Статья', en: 'Post' },
  service: { uz: 'Xizmat', ru: 'Услуга', en: 'Service' },
};

const TYPE_PATH: Record<string, string> = {
  project: 'work',
  blog: 'journal',
  service: 'services',
};

const PLACEHOLDER: Record<string, string> = {
  uz: "Qidirish... (loyihalar, maqolalar, xizmatlar)",
  ru: "Поиск... (проекты, статьи, услуги)",
  en: "Search... (projects, posts, services)",
};

type Props = {
  onClose: () => void;
};

export default function SearchModal({ onClose }: Props) {
  const router = useRouter();
  const locale = useLocale() as Locale;
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResultItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [active, setActive] = useState(0);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const doSearch = useCallback(
    (q: string) => {
      if (q.length < 2) {
        setResults([]);
        return;
      }
      setLoading(true);
      searchApi
        .query(q, locale)
        .then((res) => {
          const items = Array.isArray(res) ? res : [];
          setResults(items);
          setActive(0);
          setLoading(false);
          track('Search Performed', { query: q, results: items.length });
        })
        .catch(() => setLoading(false));
    },
    [locale],
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => doSearch(val), 300);
  };

  const navigate = (item: SearchResultItem) => {
    router.push(`/${locale}/${TYPE_PATH[item.type]}/${item.slug}`);
    onClose();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === 'Enter' && results[active]) {
      navigate(results[active]!);
    }
  };

  return (
    <>
      <div
        className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden
      />
      <div
        role="dialog"
        aria-modal
        aria-label="Qidirish"
        className="fixed left-1/2 top-[15vh] z-50 w-full max-w-xl -translate-x-1/2 overflow-hidden rounded-3xl border border-line bg-bg-card shadow-2xl"
      >
        {/* Kirish maydoni */}
        <div className="flex items-center gap-3 border-b border-line px-5 py-4">
          {loading ? (
            <Loader2 className="h-5 w-5 flex-shrink-0 animate-spin text-ink-dim" />
          ) : (
            <Search className="h-5 w-5 flex-shrink-0 text-ink-dim" />
          )}
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            placeholder={PLACEHOLDER[locale] ?? PLACEHOLDER.uz}
            className="flex-1 bg-transparent text-[15px] text-ink-paper placeholder:text-ink-dim outline-none"
          />
          <button type="button" onClick={onClose} className="text-ink-dim hover:text-ink-paper transition-colors">
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Natijalar */}
        {results.length > 0 && (
          <ul className="max-h-80 overflow-y-auto py-2">
            {results.map((item, i) => {
              const Icon = TYPE_ICON[item.type];
              return (
                <li key={`${item.type}-${item.slug}`}>
                  <button
                    type="button"
                    onClick={() => navigate(item)}
                    onMouseEnter={() => setActive(i)}
                    className={cn(
                      'flex w-full items-start gap-3 px-5 py-3 text-left transition-colors',
                      active === i ? 'bg-bg-elevated' : 'hover:bg-bg-elevated',
                    )}
                  >
                    <div className="mt-0.5 flex-shrink-0 rounded-lg bg-bg-raised p-1.5 border border-line">
                      <Icon className="h-3.5 w-3.5 text-ink-dim" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[14px] font-medium text-ink-paper truncate">{item.title}</div>
                      {item.excerpt && (
                        <div className="mt-0.5 text-[12px] text-ink-muted line-clamp-1">{item.excerpt}</div>
                      )}
                    </div>
                    <span className="flex-shrink-0 rounded-full border border-line bg-bg-raised px-2 py-0.5 text-[10px] uppercase tracking-wider text-ink-dim">
                      {TYPE_LABEL[item.type]?.[locale] ?? item.type}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}

        {/* Bo'sh holat */}
        {query.length >= 2 && !loading && results.length === 0 && (
          <div className="px-5 py-8 text-center text-[14px] text-ink-dim">
            {locale === 'ru' ? 'Ничего не найдено' : locale === 'en' ? 'No results' : 'Natija topilmadi'}
          </div>
        )}

        {/* Klaviatura yordami */}
        <div className="border-t border-line px-5 py-2.5 flex gap-4 text-[11px] text-ink-dim">
          <span><kbd className="font-mono">↑↓</kbd> Navigatsiya</span>
          <span><kbd className="font-mono">↵</kbd> Ochish</span>
          <span><kbd className="font-mono">Esc</kbd> Yopish</span>
        </div>
      </div>
    </>
  );
}
