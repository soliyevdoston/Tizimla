import { unstable_setRequestLocale } from 'next-intl/server';
import { LegalLayout } from '@/components/shared/LegalLayout';

export const metadata = { title: 'Privacy Policy' };

export default function PrivacyPage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);

  return (
    <LegalLayout
      eyebrow="Legal"
      title="Maxfiylik siyosati"
      updatedAt="2026-05-14"
      sections={[
        {
          heading: '1. Umumiy',
          body: [
            'Tizimla ("biz", "kompaniya") sayt foydalanuvchilarining maxfiyligini hurmat qiladi. Ushbu siyosat — qanday ma\'lumotlarni yig\'ishimiz, saqlashimiz va ishlatishimiz haqida.',
          ],
        },
        {
          heading: '2. Yig\'iladigan ma\'lumotlar',
          body: [
            'Aloqa formasi orqali: ism, email, telefon, kompaniya nomi va sizning xabaringiz.',
            'Texnik ma\'lumotlar: IP-manzil, brauzer turi, qurilma haqida ma\'lumot (analitika uchun).',
          ],
        },
        {
          heading: '3. Ma\'lumotlardan foydalanish',
          body: [
            'Sizga bog\'lanish va xizmat ko\'rsatish uchun.',
            'Saytni yaxshilash uchun (anonim agregirlangan analitika).',
            'Hech qachon uchinchi tomonlarga sotmaymiz.',
          ],
        },
        {
          heading: '4. Cookies',
          body: [
            'Saytda zarur (sessiya) va analitik cookie\'lar ishlatiladi. Birinchi tashrifda sizdan rozilik so\'raymiz.',
          ],
        },
        {
          heading: '5. Sizning huquqlaringiz',
          body: [
            'Ma\'lumotlaringizga kirish, ularni o\'zgartirish yoki o\'chirish huquqiga egasiz. Murojaat: hello@tizimla.uz',
          ],
        },
      ]}
    />
  );
}
