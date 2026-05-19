import { unstable_setRequestLocale, getTranslations } from 'next-intl/server';
import LegalPage from '../_components/LegalPage';

const SECTIONS = ['services', 'use', 'submit', 'liability', 'changes', 'jurisdiction'];
const EFFECTIVE_DATE = '2026-05-17';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  const t = await getTranslations({ locale, namespace: 'terms' });
  return { title: t('title'), description: t('intro') };
}

export default function TermsPage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  return (
    <LegalPage
      locale={locale}
      namespace="terms"
      sections={SECTIONS}
      effectiveDate={EFFECTIVE_DATE}
    />
  );
}
