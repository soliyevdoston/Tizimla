import { unstable_setRequestLocale, getTranslations } from 'next-intl/server';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import { ContactForm } from '@/components/contact/ContactForm';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  const t = await getTranslations({ locale, namespace: 'contact' });
  return { title: t('title'), description: t('subtitle') };
}

export default async function ContactPage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  const t = await getTranslations('contact');
  const info = t.raw('info') as { email: string; phone: string; address: string; hours: string };

  return (
    <section className="container-wide pt-32 pb-28 md:pt-44 md:pb-40">
      <div className="grid grid-cols-1 gap-16 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-5">
          <span className="eyebrow mb-6 block">
            <span className="mr-2 inline-block h-px w-6 align-middle bg-flame" />
            {t('eyebrow')}
          </span>
          <h1 className="font-serif text-display text-ink-paper text-balance">{t('title')}</h1>
          <p className="mt-6 max-w-md text-[18px] text-ink-muted text-pretty">{t('subtitle')}</p>

          <dl className="mt-14 flex flex-col gap-6">
            <Row icon={<Mail className="h-4 w-4" strokeWidth={1.5} />} label="Email" value={info.email} href={`mailto:${info.email}`} />
            <Row icon={<Phone className="h-4 w-4" strokeWidth={1.5} />} label="Tel" value={info.phone} href={`tel:${info.phone.replace(/\s/g, '')}`} />
            <Row icon={<MapPin className="h-4 w-4" strokeWidth={1.5} />} label="Manzil" value={info.address} />
            <Row icon={<Clock className="h-4 w-4" strokeWidth={1.5} />} label="Soatlar" value={info.hours} />
          </dl>
        </div>

        <div className="md:col-span-7">
          <div className="rounded-3xl border border-line bg-bg-raised p-8 md:p-12">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}

function Row({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const Tag: any = href ? 'a' : 'div';
  return (
    <div className="flex items-start gap-4">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line bg-bg-card text-flame">
        {icon}
      </span>
      <div>
        <dt className="text-[11px] uppercase tracking-wider text-ink-dim">{label}</dt>
        <Tag
          href={href}
          className="mt-1 block font-serif text-[20px] italic text-ink-paper hover:text-flame"
        >
          {value}
        </Tag>
      </div>
    </div>
  );
}
