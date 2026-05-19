'use client';

import { useEffect, useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, MessageCircle, Sparkles } from 'lucide-react';
import { chatApi } from '@/lib/api-client';
import { track } from '@/lib/track';

type Role = 'user' | 'bot';
type Message = { role: Role; content: string; time: number };

const sessionKey = 'tz-chat-session';

function getOrCreateSessionId(): string {
  if (typeof window === 'undefined') return 'ssr';
  const existing = localStorage.getItem(sessionKey);
  if (existing) return existing;
  const id = `s_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
  localStorage.setItem(sessionKey, id);
  return id;
}

export function ChatWidget() {
  const t = useTranslations('chat');
  const locale = useLocale() as 'uz' | 'ru' | 'en';
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [autoOpenedOnce, setAutoOpenedOnce] = useState(false);
  const [sessionId] = useState<string>(() => getOrCreateSessionId());
  const scrollRef = useRef<HTMLDivElement>(null);

  // Boshlang'ich salomlashish
  useEffect(() => {
    if (open && messages.length === 0) {
      setTyping(true);
      const id = setTimeout(() => {
        setMessages([{ role: 'bot', content: t('greeting'), time: Date.now() }]);
        setTyping(false);
      }, 700);
      return () => clearTimeout(id);
    }
  }, [open, messages.length, t]);

  // Auto-open after 30s of inactivity
  useEffect(() => {
    if (autoOpenedOnce) return;
    const seen = typeof window !== 'undefined' && localStorage.getItem('tz-chat-seen');
    if (seen) return;
    const id = setTimeout(() => {
      setOpen(true);
      setAutoOpenedOnce(true);
      localStorage.setItem('tz-chat-seen', '1');
    }, 30_000);
    return () => clearTimeout(id);
  }, [autoOpenedOnce]);

  // Auto-scroll to bottom
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, typing]);

  const send = async (text: string) => {
    if (!text.trim() || typing) return;
    const userMsg: Message = { role: 'user', content: text, time: Date.now() };
    const next = [...messages, userMsg];
    setMessages(next);
    setInput('');
    setTyping(true);

    const history = next
      .filter((m) => m.role === 'user' || m.role === 'bot')
      .slice(-10)
      .map((m) => ({
        role: (m.role === 'bot' ? 'assistant' : 'user') as 'user' | 'assistant',
        content: m.content,
      }));

    try {
      const res = await chatApi.send({
        sessionId,
        history: history.slice(0, -1), // exclude the current message; server appends it
        message: text,
        locale,
      });
      const reply: string =
        (res as { reply?: string })?.reply ??
        (res as { data?: { reply?: string } })?.data?.reply ??
        '';
      setMessages((m) => [
        ...m,
        {
          role: 'bot',
          content: reply || "Kechirasiz, javob ololmadim. Iltimos, qaytadan urinib ko'ring.",
          time: Date.now(),
        },
      ]);
    } catch {
      setMessages((m) => [
        ...m,
        {
          role: 'bot',
          content:
            "Tarmoqda nosozlik bor. Iltimos, ozgina kutib qaytadan urinib ko'ring yoki /contact orqali yozing.",
          time: Date.now(),
        },
      ]);
    } finally {
      setTyping(false);
    }
  };

  const quickReplies = t.raw('quick') as string[];

  return (
    <>
      {/* FAB */}
      <motion.button
        type="button"
        onClick={() => {
          setOpen((v) => {
            if (!v) track('Chat Opened');
            return !v;
          });
        }}
        className="fixed bottom-6 right-6 z-[900] grid h-14 w-14 place-items-center rounded-full bg-flame text-bg shadow-flame transition-transform hover:scale-105 active:scale-95 md:bottom-8 md:right-8 md:h-16 md:w-16"
        animate={{ scale: open ? 0.9 : 1 }}
        aria-label="Chatni ochish"
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span
              key="x"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="h-6 w-6" strokeWidth={2} />
            </motion.span>
          ) : (
            <motion.span
              key="msg"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative"
            >
              <MessageCircle className="h-6 w-6" strokeWidth={2} />
              {!open && messages.length === 0 && (
                <span className="absolute -right-1 -top-1 inline-flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-bg opacity-70" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-bg" />
                </span>
              )}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25, ease: [0.25, 1, 0.5, 1] }}
            className="fixed inset-x-4 bottom-24 z-[900] flex h-[min(620px,80vh)] flex-col overflow-hidden rounded-3xl border border-line bg-bg-raised shadow-2xl md:bottom-28 md:right-8 md:left-auto md:w-[400px]"
            role="dialog"
            aria-label="Suhbat"
          >
            {/* Header */}
            <div className="flex items-center gap-3 bg-flame px-5 py-4 text-bg">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-bg/20 backdrop-blur-md">
                <Sparkles className="h-4 w-4" strokeWidth={2} />
              </span>
              <div className="flex-1">
                <div className="font-serif text-[18px] italic leading-none">{t('title')}</div>
                <div className="mt-1 flex items-center gap-1.5 text-[11px] opacity-80">
                  <span className="h-1.5 w-1.5 rounded-full bg-bg" />
                  {t('online')}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="grid h-8 w-8 place-items-center rounded-full transition-colors hover:bg-bg/20"
                aria-label="Yopish"
              >
                <X className="h-4 w-4" strokeWidth={2} />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-5 py-5">
              {messages.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className={m.role === 'bot' ? 'flex justify-start' : 'flex justify-end'}
                >
                  <div
                    className={
                      m.role === 'bot'
                        ? 'max-w-[80%] rounded-2xl rounded-bl-md border border-line-subtle bg-bg-card px-4 py-2.5 text-[14px] leading-relaxed text-ink-paper'
                        : 'max-w-[80%] rounded-2xl rounded-br-md bg-flame px-4 py-2.5 text-[14px] leading-relaxed text-bg'
                    }
                  >
                    {m.content}
                  </div>
                </motion.div>
              ))}

              {typing && (
                <div className="flex justify-start">
                  <div className="rounded-2xl rounded-bl-md border border-line-subtle bg-bg-card px-4 py-3">
                    <span className="flex gap-1">
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink-muted [animation-delay:-0.3s]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink-muted [animation-delay:-0.15s]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink-muted" />
                    </span>
                  </div>
                </div>
              )}

              {messages.length <= 1 && !typing && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {quickReplies.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => send(q)}
                      className="rounded-full border border-line bg-bg-card px-3 py-1.5 text-[12px] text-ink-muted transition-colors hover:border-flame hover:text-flame"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="border-t border-line bg-bg-card px-4 py-3"
            >
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={t('placeholder')}
                  className="flex-1 bg-transparent text-[14px] text-ink-paper placeholder:text-ink-dim focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || typing}
                  className="grid h-9 w-9 place-items-center rounded-full bg-flame text-bg transition-colors disabled:opacity-40"
                  aria-label="Yuborish"
                >
                  <Send className="h-4 w-4" strokeWidth={2} />
                </button>
              </div>
              <p className="mt-2 text-center text-[10px] text-ink-dim">
                Powered by Tizimla AI
              </p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
