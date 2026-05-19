'use client';

import { useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';
import { Bell, BellOff } from 'lucide-react';
import { adminApi } from '@/lib/admin-client';

const STORAGE_KEY = 'tz-admin-last-lead-id';
const POLL_MS = 30_000;

type LeadLite = { id: string; name: string; phone: string; createdAt: string };

export default function LeadWatcher() {
  const [permission, setPermission] = useState<NotificationPermission>('default');
  const lastIdRef = useRef<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !('Notification' in window)) return;
    setPermission(Notification.permission);
    lastIdRef.current = localStorage.getItem(STORAGE_KEY);

    const tick = async () => {
      if (!localStorage.getItem('tz-admin-access')) return;
      try {
        const res = await adminApi.listLeads({ limit: 5 });
        const items =
          (res as { items?: LeadLite[]; data?: { items?: LeadLite[] } })?.items ??
          (res as { data?: { items?: LeadLite[] } })?.data?.items ??
          [];
        if (items.length === 0) return;

        const newest = items[0];
        if (!newest) return;

        // Birinchi marta: faqat ID'ni saqlaymiz, ogohlantirmaymiz
        if (lastIdRef.current === null) {
          lastIdRef.current = newest.id;
          localStorage.setItem(STORAGE_KEY, newest.id);
          return;
        }

        if (newest.id === lastIdRef.current) return;

        // Yangi lead — eskirgan emas, eski ID'dan keyin kelganlarni topamiz
        const fresh = items.slice(0, items.findIndex((l) => l.id === lastIdRef.current));
        const newOnes = fresh.length > 0 ? fresh : [newest];

        for (const lead of newOnes) {
          toast.success(`Yangi murojaat: ${lead.name} (${lead.phone})`, {
            action: {
              label: "Ko'rish",
              onClick: () => {
                window.location.href = `/admin/leads/${lead.id}`;
              },
            },
          });

          if (Notification.permission === 'granted') {
            try {
              const n = new Notification('Yangi murojaat — Tizimla', {
                body: `${lead.name} · ${lead.phone}`,
                tag: lead.id,
                icon: '/favicon.ico',
              });
              n.onclick = () => {
                window.focus();
                window.location.href = `/admin/leads/${lead.id}`;
                n.close();
              };
            } catch {
              // Notification yaratishda xato bo'lsa, jim o'tib ketamiz
            }
          }
        }

        lastIdRef.current = newest.id;
        localStorage.setItem(STORAGE_KEY, newest.id);
      } catch {
        // Tarmoq xatosi — keyingi tick'da qaytadan urinish
      }
    };

    // Boshlanishida ham ishlatish
    void tick();
    timerRef.current = setInterval(tick, POLL_MS);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const requestPermission = async () => {
    if (!('Notification' in window)) return;
    const p = await Notification.requestPermission();
    setPermission(p);
    if (p === 'granted') {
      toast.success("Bildirishnomalar yoqildi");
    }
  };

  if (typeof window === 'undefined' || !('Notification' in window)) return null;
  if (permission === 'granted') {
    return (
      <span
        title="Bildirishnomalar yoqilgan"
        className="inline-flex items-center gap-1 text-[11px] text-flame"
      >
        <Bell className="h-3.5 w-3.5" />
      </span>
    );
  }
  if (permission === 'denied') {
    return (
      <span
        title="Brauzer sozlamalarida bildirishnomalar bloklangan"
        className="inline-flex items-center gap-1 text-[11px] text-ink-dim"
      >
        <BellOff className="h-3.5 w-3.5" />
      </span>
    );
  }
  return (
    <button
      type="button"
      onClick={requestPermission}
      title="Yangi murojaatlar uchun bildirishnomalarni yoqing"
      className="inline-flex items-center gap-1 rounded-full border border-line bg-bg-raised px-2 py-1 text-[11px] text-ink-muted hover:text-flame hover:border-flame/30 transition-colors"
    >
      <Bell className="h-3 w-3" />
      Bildirish
    </button>
  );
}
