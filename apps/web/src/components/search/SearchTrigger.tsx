'use client';

import { useEffect, useState, lazy, Suspense } from 'react';
import { Search } from 'lucide-react';

const SearchModal = lazy(() => import('./SearchModal'));

export default function SearchTrigger() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Qidirish"
        className="flex items-center gap-1.5 rounded-full border border-line bg-bg-raised px-3 py-1.5 text-[12px] text-ink-muted hover:text-ink-paper transition-colors"
      >
        <Search className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">Qidirish</span>
        <kbd className="hidden sm:inline font-mono text-[10px] rounded border border-line bg-bg-elevated px-1 ml-1">⌘K</kbd>
      </button>

      {open && (
        <Suspense fallback={null}>
          <SearchModal onClose={() => setOpen(false)} />
        </Suspense>
      )}
    </>
  );
}
