'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeft, Send, Loader2, AlertTriangle, Mail } from 'lucide-react';
import { toast } from 'sonner';
import { newsletterAdminApi } from '@/lib/admin-client';
import { cn } from '@/lib/utils';

const schema = z.object({
  subject: z.string().min(4, "Mavzu kamida 4 ta belgi").max(200),
  body: z.string().min(20, "Matn kamida 20 ta belgi").max(20000),
  locale: z.enum(['uz', 'ru', 'en', 'all']),
});

type FormData = z.infer<typeof schema>;

const LOCALE_LABELS: Record<FormData['locale'], string> = {
  all: 'Hammasi',
  uz: "O'zbekcha",
  ru: 'Русский',
  en: 'English',
};

export default function BroadcastPage() {
  const router = useRouter();
  const [result, setResult] = useState<{ sent: number; failed: number; total: number } | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [testEmail, setTestEmail] = useState('');
  const [testing, setTesting] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { locale: 'all' },
  });

  const locale = watch('locale');

  const handleTestSend = async () => {
    const values = getValues();
    if (!testEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(testEmail)) {
      toast.error("Email manzilni to'g'ri kiriting");
      return;
    }
    if (!values.subject || values.subject.length < 4) {
      toast.error("Mavzu kamida 4 ta belgi");
      return;
    }
    if (!values.body || values.body.length < 20) {
      toast.error("Matn kamida 20 ta belgi");
      return;
    }
    setTesting(true);
    try {
      await newsletterAdminApi.testSend({
        to: testEmail,
        subject: values.subject,
        body: values.body,
      });
      toast.success(`Test xat yuborildi: ${testEmail}`);
    } catch (err) {
      toast.error((err as { message?: string })?.message ?? "Yuborib bo'lmadi");
    } finally {
      setTesting(false);
    }
  };

  const onSubmit = async (data: FormData) => {
    if (!confirmed) {
      toast.warning("Yuborishni tasdiqlang");
      return;
    }
    try {
      const res = await newsletterAdminApi.broadcast(data);
      setResult(res);
      toast.success(`${res.sent} ta xat yuborildi`);
    } catch (err) {
      toast.error((err as { message?: string })?.message ?? "Yuborib bo'lmadi");
    }
  };

  return (
    <div className="mx-auto max-w-3xl">
      <Link
        href="/admin/newsletter"
        className="mb-6 inline-flex items-center gap-2 text-[13px] text-ink-muted hover:text-ink-paper transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Obunachilar
      </Link>

      <header className="mb-8">
        <h1 className="font-serif text-h1 text-ink-paper">Yangilik yuborish</h1>
        <p className="mt-2 text-[15px] text-ink-muted">
          Tasdiqlangan obunachilarga elektron xat yuboring.
        </p>
      </header>

      {result ? (
        <section className="rounded-3xl border border-flame/30 bg-flame/10 p-8 text-center">
          <p className="font-serif text-h2 italic text-flame">Yuborildi</p>
          <p className="mt-3 text-[15px] text-ink-paper">
            <span className="font-mono">{result.sent}</span> ta muvaffaqiyatli ·{' '}
            <span className="font-mono">{result.failed}</span> ta xato ·{' '}
            <span className="font-mono">{result.total}</span> jami
          </p>
          <Link
            href="/admin/newsletter"
            className="mt-6 inline-block btn-flame text-sm"
          >
            Obunachilar ro'yxatiga qaytish
          </Link>
        </section>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <section className="rounded-3xl border border-line bg-bg-card p-6 space-y-4">
            <div>
              <label className="block text-[12px] text-ink-muted mb-1.5">Til</label>
              <div className="flex gap-2">
                {(Object.keys(LOCALE_LABELS) as Array<FormData['locale']>).map((l) => (
                  <label
                    key={l}
                    className={cn(
                      "cursor-pointer rounded-full border px-4 py-1.5 text-[12px] font-medium transition-colors",
                      locale === l
                        ? 'bg-flame border-flame text-white'
                        : 'border-line bg-bg-raised text-ink-muted hover:text-ink-paper',
                    )}
                  >
                    <input type="radio" {...register('locale')} value={l} className="sr-only" />
                    {LOCALE_LABELS[l]}
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[12px] text-ink-muted mb-1.5">Mavzu *</label>
              <input
                {...register('subject')}
                placeholder="Yangi maqola: ..."
                className={cn('admin-input', errors.subject && 'border-error')}
              />
              {errors.subject && (
                <p className="mt-1 text-[12px] text-error">{errors.subject.message}</p>
              )}
            </div>

            <div>
              <label className="block text-[12px] text-ink-muted mb-1.5">Matn *</label>
              <textarea
                {...register('body')}
                rows={14}
                placeholder={"Salom!\n\nBugun siz bilan...\n\nHurmat bilan,\nTizimla jamoasi"}
                className={cn('admin-input resize-y leading-relaxed', errors.body && 'border-error')}
              />
              {errors.body && (
                <p className="mt-1 text-[12px] text-error">{errors.body.message}</p>
              )}
              <p className="mt-2 text-[11px] text-ink-dim">
                Oddiy matn. Har bir xatga "Obunadan chiqish" havolasi avtomatik qo'shiladi.
              </p>
            </div>
          </section>

          {/* Test yuborish bloki */}
          <section className="rounded-3xl border border-line bg-bg-raised p-5">
            <div className="mb-3 flex items-center gap-2 text-[12px] uppercase tracking-wider text-ink-dim">
              <Mail className="h-3.5 w-3.5" />
              Test yuborish
            </div>
            <p className="mb-3 text-[13px] text-ink-muted">
              Asosiy yuborish oldidan o'z emailingizga test xat oling — formatlash va matnni tekshirish uchun.
            </p>
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                type="email"
                value={testEmail}
                onChange={(e) => setTestEmail(e.target.value)}
                placeholder="you@tizimla.uz"
                className="admin-input flex-1"
              />
              <button
                type="button"
                onClick={handleTestSend}
                disabled={testing}
                className="flex items-center gap-2 rounded-full border border-line bg-bg px-5 py-2.5 text-[13px] text-ink-paper hover:border-flame hover:text-flame transition-colors disabled:opacity-50"
              >
                {testing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Mail className="h-4 w-4" />}
                Test yuborish
              </button>
            </div>
          </section>

          <section className="rounded-3xl border border-flame/30 bg-flame/5 p-5 flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 flex-shrink-0 text-flame mt-0.5" />
            <label className="flex items-start gap-2 cursor-pointer text-[14px] text-ink-paper">
              <input
                type="checkbox"
                checked={confirmed}
                onChange={(e) => setConfirmed(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded accent-flame"
              />
              <span>
                Men ushbu xatni{' '}
                <span className="font-medium text-flame">
                  {locale === 'all' ? 'barcha tillardagi' : LOCALE_LABELS[locale]}
                </span>{' '}
                tasdiqlangan obunachilarga yuborishni xohlayman. Bu amalni bekor qilib bo'lmaydi.
              </span>
            </label>
          </section>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => router.push('/admin/newsletter')}
              className="rounded-full border border-line px-6 py-2 text-[14px] text-ink-muted hover:text-ink-paper transition-colors"
            >
              Bekor qilish
            </button>
            <button
              type="submit"
              disabled={isSubmitting || !confirmed}
              className="btn-flame flex items-center gap-2 text-sm disabled:opacity-50"
            >
              {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              {isSubmitting ? "Yuborilmoqda..." : "Yuborish"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
