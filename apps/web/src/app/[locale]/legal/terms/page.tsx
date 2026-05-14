import { unstable_setRequestLocale } from 'next-intl/server';
import { LegalLayout } from '@/components/shared/LegalLayout';

export const metadata = { title: 'Terms of Service' };

export default function TermsPage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);

  return (
    <LegalLayout
      eyebrow="Legal"
      title="Foydalanish shartlari"
      updatedAt="2026-05-14"
      sections={[
        {
          heading: '1. Saytdan foydalanish',
          body: [
            'Tizimla.uz saytidan foydalanib, ushbu shartlarga rozilik bildirasiz.',
          ],
        },
        {
          heading: '2. Intellektual mulk',
          body: [
            'Saytdagi barcha kontent, logotip, dizayn — Tizimla mulki. Ruxsatsiz nusxa olish taqiqlanadi.',
          ],
        },
        {
          heading: '3. Xizmatlar va loyihalar',
          body: [
            'Loyihaning aniq shartlari alohida shartnomada belgilanadi. Sayt — faqat boshlang\'ich axborot manbai.',
            'Loyihaning manba kodi to\'liq to\'lov amalga oshirilgandan keyin mijozga topshiriladi.',
          ],
        },
        {
          heading: '4. Javobgarlik',
          body: [
            'Saytdagi ma\'lumotlar to\'g\'ri bo\'lishiga harakat qilamiz, ammo 100% kafolat berolmaymiz.',
          ],
        },
        {
          heading: '5. O\'zgarishlar',
          body: [
            'Ushbu shartlar har qachon yangilanishi mumkin. So\'nggi versiya ushbu sahifada.',
          ],
        },
      ]}
    />
  );
}
