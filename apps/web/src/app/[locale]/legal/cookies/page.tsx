import { unstable_setRequestLocale } from 'next-intl/server';
import { LegalLayout } from '@/components/shared/LegalLayout';

export const metadata = { title: 'Cookie Policy' };

export default function CookiesPage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);

  return (
    <LegalLayout
      eyebrow="Legal"
      title="Cookie siyosati"
      updatedAt="2026-05-14"
      sections={[
        {
          heading: '1. Cookie nima?',
          body: [
            'Cookie — saytlar tomonidan brauzeringizda saqlanadigan kichik matn fayllari. Ular tajribangizni yaxshilash uchun ishlatiladi.',
          ],
        },
        {
          heading: '2. Qanday cookie\'lardan foydalanamiz',
          body: [
            'Zarur cookies — sayt ishlashi uchun majburiy (sessiya, til tanlovi).',
            'Analitik cookies — Plausible orqali anonim foydalanish statistikasi.',
            'Marketing cookies — agar siz rozilik bersangiz (Hotjar heatmap).',
          ],
        },
        {
          heading: '3. Boshqarish',
          body: [
            'Birinchi tashrifda banner orqali rozilik so\'raymiz. Tanlovingiz brauzeringizda saqlanadi.',
            'Brauzer sozlamalarida cookie\'larni o\'chirib qo\'yishingiz mumkin — ammo sayt to\'liq ishlamasligi mumkin.',
          ],
        },
      ]}
    />
  );
}
