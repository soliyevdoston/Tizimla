'use client';

import { useEffect, useState } from 'react';
import { adminApi } from '@/lib/admin-client';
import type { ChatSession } from '@tizimla/types';
import { X, User, Bot, Loader2, Phone, Mail } from 'lucide-react';
import { cn } from '@/lib/utils';

type Props = {
  sessionId: string;
  onClose: () => void;
};

export default function ChatSessionDrawer({ sessionId, onClose }: Props) {
  const [session, setSession] = useState<ChatSession | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminApi
      .getChatSession(sessionId)
      .then((res) => {
        setSession(res as ChatSession);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [sessionId]);

  return (
    <>
      {/* Orqa fon */}
      <div
        className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Yon panel */}
      <aside className="fixed right-0 top-0 z-50 flex h-full w-full max-w-lg flex-col bg-bg-card shadow-2xl">
        {/* Sarlavha */}
        <div className="flex items-center justify-between border-b border-line px-6 py-4">
          <div>
            <h2 className="font-serif text-[20px] italic text-ink-paper">Suhbat</h2>
            <p className="font-mono text-[11px] text-ink-dim">{sessionId}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-ink-dim hover:bg-bg-elevated hover:text-ink-paper transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {loading ? (
          <div className="flex flex-1 items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-ink-dim" />
          </div>
        ) : !session ? (
          <div className="flex flex-1 items-center justify-center">
            <p className="text-ink-muted">Ma'lumot topilmadi</p>
          </div>
        ) : (
          <>
            {/* Lead ma'lumotlari */}
            {session.lead && (
              <div className="border-b border-line bg-bg-raised px-6 py-3">
                <p className="mb-1 text-[11px] font-medium uppercase tracking-wider text-ink-dim">Mijoz</p>
                <div className="flex flex-wrap gap-x-6 gap-y-1">
                  <span className="flex items-center gap-1.5 text-[13px] text-ink-paper">
                    <User className="h-3.5 w-3.5 text-flame" />
                    {session.lead.name}
                  </span>
                  <span className="flex items-center gap-1.5 text-[13px] text-ink-muted font-mono">
                    <Phone className="h-3.5 w-3.5" />
                    {session.lead.phone}
                  </span>
                  {session.lead.email && (
                    <span className="flex items-center gap-1.5 text-[13px] text-ink-muted">
                      <Mail className="h-3.5 w-3.5" />
                      {session.lead.email}
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Xabarlar */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
              {session.messages.map((msg, i) => (
                <div
                  key={i}
                  className={cn(
                    'flex gap-2',
                    msg.role === 'user' ? 'justify-end' : 'justify-start',
                  )}
                >
                  {msg.role === 'assistant' && (
                    <div className="mt-1 flex-shrink-0 rounded-full bg-flame/10 p-1.5">
                      <Bot className="h-3.5 w-3.5 text-flame" />
                    </div>
                  )}
                  <div
                    className={cn(
                      'max-w-[80%] rounded-2xl px-4 py-2.5 text-[13px] leading-relaxed',
                      msg.role === 'user'
                        ? 'bg-flame text-white rounded-br-sm'
                        : 'bg-bg-raised text-ink-paper rounded-bl-sm border border-line',
                    )}
                  >
                    {msg.content}
                  </div>
                  {msg.role === 'user' && (
                    <div className="mt-1 flex-shrink-0 rounded-full bg-bg-elevated p-1.5">
                      <User className="h-3.5 w-3.5 text-ink-muted" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </>
        )}
      </aside>
    </>
  );
}
