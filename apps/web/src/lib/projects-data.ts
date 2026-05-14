import type { Locale } from '@/i18n';

export type ProjectFull = {
  slug: string;
  title: string;
  category: string;
  year: string;
  duration: string;
  client: string;
  summary: string;
  tech: string[];
  palette: string;
  challenge: string;
  solution: string;
  result: { label: string; value: string }[];
};

const data: Record<Locale, ProjectFull[]> = {
  uz: [
    {
      slug: 'oshxonapro',
      title: 'OshxonaPro',
      category: 'Sistema',
      year: '2025',
      duration: '3 oy',
      client: 'Toshkent Plov',
      summary: 'Restoran tarmog\'i uchun raqamli oshxona ekotizimi.',
      tech: ['Next.js', 'NestJS', 'Postgres', 'React Native'],
      palette: 'from-flame/30 via-flame/10 to-transparent',
      challenge: '3 ta filialdagi buyurtmalar qog\'ozda yozilardi. Ombor hisobi noaniq, sotuv tahlili yo\'q.',
      solution: 'Kassa terminali, ofitsiant ilovasi, oshpaz ekrani, ombor boshqaruvi va real-time hisobotlar — barchasi bir tizimda.',
      result: [{ label: 'Buyurtma xatolari', value: '−85%' }, { label: 'Daromad', value: '+40%' }, { label: 'Ombor isrofi', value: '−30%' }],
    },
    {
      slug: 'markethub',
      title: 'MarketHub',
      category: 'Sistema',
      year: '2025',
      duration: '4 oy',
      client: 'Bobolik',
      summary: '12 filial uchun POS, ombor va sodiqlik tizimi.',
      tech: ['Next.js', 'Express', 'Postgres', 'Redis'],
      palette: 'from-sea/30 via-sea/10 to-transparent',
      challenge: 'Har bir filialda alohida hisobot, markaziy ko\'rinish yo\'q, sodiqlik tizimi qog\'ozda.',
      solution: 'POS + ombor + CRM + sodiqlik kartalari. Markaziy dashboard barcha filiallar uchun.',
      result: [{ label: 'Sotuv', value: '+40%' }, { label: 'Mijozlar bazasi', value: '15,000+' }, { label: 'Filiallar', value: '12' }],
    },
    {
      slug: 'schoolboard',
      title: 'SchoolBoard',
      category: 'Platforma',
      year: '2024',
      duration: '5 oy',
      client: 'Future School',
      summary: 'Maktab boshqaruvi va ota-ona mobil ilovasi.',
      tech: ['Next.js', 'NestJS', 'Postgres', 'Flutter'],
      palette: 'from-flame-light/20 via-flame-deep/10 to-transparent',
      challenge: 'Ota-ona aloqasi WhatsApp guruhlarda chalkash, jurnal qog\'ozda.',
      solution: 'Web platforma (o\'qituvchi/admin) + ota-ona mobil ilovasi. Davomat, baho, dars jadvali, to\'lov.',
      result: [{ label: 'Ota-ona qoniqishi', value: '9.2/10' }, { label: 'Ma\'muriy ish', value: '−60%' }, { label: 'O\'quvchilar', value: '300+' }],
    },
    {
      slug: 'taxigo',
      title: 'TaxiGo',
      category: 'Mobile',
      year: '2024',
      duration: '4 oy',
      client: 'Local startup',
      summary: 'Mahalliy taksi xizmati uchun mobil ilova.',
      tech: ['Flutter', 'NestJS', 'WebSockets', 'Mapbox'],
      palette: 'from-ink-base/15 via-ink-dim/10 to-transparent',
      challenge: 'Telefon orqali buyurtma, haydovchini topish qiyin, narx noaniq.',
      solution: 'iOS + Android ilovalar, real-time xarita, dinamik narx, to\'lov integratsiyasi.',
      result: [{ label: 'Yuklab olishlar', value: '12k+' }, { label: 'Buyurtma/kun', value: '500+' }, { label: 'Haydovchilar', value: '120' }],
    },
  ],
  ru: [
    {
      slug: 'oshxonapro',
      title: 'OshxonaPro',
      category: 'Система',
      year: '2025',
      duration: '3 месяца',
      client: 'Toshkent Plov',
      summary: 'Цифровая экосистема для сети ресторанов.',
      tech: ['Next.js', 'NestJS', 'Postgres', 'React Native'],
      palette: 'from-flame/30 via-flame/10 to-transparent',
      challenge: 'В 3 филиалах заказы записывались на бумаге. Учёт склада неточный, аналитики не было.',
      solution: 'Кассовый терминал, приложение официанта, экран повара, управление складом и отчёты в реальном времени.',
      result: [{ label: 'Ошибки в заказах', value: '−85%' }, { label: 'Доход', value: '+40%' }, { label: 'Потери склада', value: '−30%' }],
    },
    {
      slug: 'markethub',
      title: 'MarketHub',
      category: 'Система',
      year: '2025',
      duration: '4 месяца',
      client: 'Bobolik',
      summary: 'POS, склад и лояльность для 12 филиалов.',
      tech: ['Next.js', 'Express', 'Postgres', 'Redis'],
      palette: 'from-sea/30 via-sea/10 to-transparent',
      challenge: 'У каждого филиала свой отчёт, центрального вида нет, лояльность на бумаге.',
      solution: 'POS + склад + CRM + карты лояльности. Центральный дашборд для всех филиалов.',
      result: [{ label: 'Продажи', value: '+40%' }, { label: 'База клиентов', value: '15,000+' }, { label: 'Филиалы', value: '12' }],
    },
    {
      slug: 'schoolboard',
      title: 'SchoolBoard',
      category: 'Платформа',
      year: '2024',
      duration: '5 месяцев',
      client: 'Future School',
      summary: 'Управление школой и мобильное приложение для родителей.',
      tech: ['Next.js', 'NestJS', 'Postgres', 'Flutter'],
      palette: 'from-flame-light/20 via-flame-deep/10 to-transparent',
      challenge: 'Связь с родителями через WhatsApp-группы, журнал на бумаге.',
      solution: 'Веб-платформа (учитель/админ) + мобильное приложение для родителей. Посещаемость, оценки, расписание, оплата.',
      result: [{ label: 'Удовлетворённость родителей', value: '9.2/10' }, { label: 'Админ. работа', value: '−60%' }, { label: 'Учеников', value: '300+' }],
    },
    {
      slug: 'taxigo',
      title: 'TaxiGo',
      category: 'Mobile',
      year: '2024',
      duration: '4 месяца',
      client: 'Local startup',
      summary: 'Мобильное приложение для местного такси.',
      tech: ['Flutter', 'NestJS', 'WebSockets', 'Mapbox'],
      palette: 'from-ink-base/15 via-ink-dim/10 to-transparent',
      challenge: 'Заказ только по телефону, водителя найти сложно, цена непредсказуема.',
      solution: 'Приложения iOS + Android, карта в реальном времени, динамические тарифы, оплата.',
      result: [{ label: 'Загрузки', value: '12k+' }, { label: 'Заказов/день', value: '500+' }, { label: 'Водители', value: '120' }],
    },
  ],
  en: [
    {
      slug: 'oshxonapro',
      title: 'OshxonaPro',
      category: 'System',
      year: '2025',
      duration: '3 months',
      client: 'Toshkent Plov',
      summary: 'A digital kitchen ecosystem for a restaurant chain.',
      tech: ['Next.js', 'NestJS', 'Postgres', 'React Native'],
      palette: 'from-flame/30 via-flame/10 to-transparent',
      challenge: 'Orders across 3 branches were tracked on paper. Inventory was foggy and sales analytics did not exist.',
      solution: 'POS terminal, waiter app, kitchen display, inventory management and real-time reporting — one system.',
      result: [{ label: 'Order errors', value: '−85%' }, { label: 'Revenue', value: '+40%' }, { label: 'Waste', value: '−30%' }],
    },
    {
      slug: 'markethub',
      title: 'MarketHub',
      category: 'System',
      year: '2025',
      duration: '4 months',
      client: 'Bobolik',
      summary: 'POS, stock and loyalty across 12 branches.',
      tech: ['Next.js', 'Express', 'Postgres', 'Redis'],
      palette: 'from-sea/30 via-sea/10 to-transparent',
      challenge: 'Each branch had its own reporting, no central view, loyalty was on paper.',
      solution: 'POS + stock + CRM + loyalty cards. A central dashboard for every branch.',
      result: [{ label: 'Sales', value: '+40%' }, { label: 'Customers', value: '15,000+' }, { label: 'Branches', value: '12' }],
    },
    {
      slug: 'schoolboard',
      title: 'SchoolBoard',
      category: 'Platform',
      year: '2024',
      duration: '5 months',
      client: 'Future School',
      summary: 'School management with a parent mobile app.',
      tech: ['Next.js', 'NestJS', 'Postgres', 'Flutter'],
      palette: 'from-flame-light/20 via-flame-deep/10 to-transparent',
      challenge: 'Parent communication was a maze of WhatsApp groups; the journal was on paper.',
      solution: 'A web platform for teachers and admins, plus a parent app. Attendance, grades, schedule, and payment in one place.',
      result: [{ label: 'Parent satisfaction', value: '9.2/10' }, { label: 'Admin work', value: '−60%' }, { label: 'Students', value: '300+' }],
    },
    {
      slug: 'taxigo',
      title: 'TaxiGo',
      category: 'Mobile',
      year: '2024',
      duration: '4 months',
      client: 'Local startup',
      summary: 'A mobile app for a local taxi service.',
      tech: ['Flutter', 'NestJS', 'WebSockets', 'Mapbox'],
      palette: 'from-ink-base/15 via-ink-dim/10 to-transparent',
      challenge: 'Phone-only ordering, hard to find a driver, opaque pricing.',
      solution: 'iOS + Android apps, a real-time map, dynamic fares, payment integration.',
      result: [{ label: 'Downloads', value: '12k+' }, { label: 'Orders/day', value: '500+' }, { label: 'Drivers', value: '120' }],
    },
  ],
};

export function getProjects(locale: Locale): ProjectFull[] {
  return data[locale] ?? data.uz;
}

export function getProject(slug: string, locale: Locale): ProjectFull | null {
  return getProjects(locale).find((p) => p.slug === slug) ?? null;
}

export function getProjectSlugs(): string[] {
  return data.uz.map((p) => p.slug);
}
