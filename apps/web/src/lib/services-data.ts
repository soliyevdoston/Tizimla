import type { Locale } from '@/i18n';

export type ServiceFull = {
  slug: string;
  icon: 'restaurant' | 'shop' | 'school' | 'mobile' | 'web' | 'erp';
  title: string;
  summary: string;
  overview: string;
  features: string[];
  tech: string[];
  priceFrom: string;
  duration: string;
};

const data: Record<Locale, ServiceFull[]> = {
  uz: [
    {
      slug: 'restaurant',
      icon: 'restaurant',
      title: 'Oshxona/Restoran tizimi',
      summary: 'Buyurtma, ombor, kassa, menyu — bitta interfeysda.',
      overview: 'Oshpaz, ofitsiant, kassir va menejer uchun alohida ekranlar — birgalikda bitta tizim. Real-time hisobotlar va hisob-kitob.',
      features: ['POS kassa terminali', 'Ofitsiant mobil ilovasi', 'Oshpaz ekrani (KDS)', 'Ombor va arzonchilik', 'Online buyurtma + delivery', 'Hisobot va analitika'],
      tech: ['Next.js', 'NestJS', 'Postgres', 'React Native'],
      priceFrom: '$3,000',
      duration: '2–4 oy',
    },
    {
      slug: 'shop',
      icon: 'shop',
      title: 'Do\'kon avtomatlashtirish',
      summary: 'POS, ombor, sotuv tahlili, sodiqlik dasturi.',
      overview: 'Bir filialdan boshlab tarmoq darajasigacha — kassadan boshlab markaziy boshqaruvgacha bitta platforma.',
      features: ['POS + skaner', 'Ombor + barcode', 'Sodiqlik kartalari', 'Markaziy dashboard', 'Mijozlar bazasi (CRM)', 'Hisobot va prognoz'],
      tech: ['Next.js', 'NestJS', 'Postgres', 'Redis'],
      priceFrom: '$2,500',
      duration: '2–3 oy',
    },
    {
      slug: 'school',
      icon: 'school',
      title: 'Ta\'lim platformasi',
      summary: 'O\'quvchi, dars, davomat, ota-ona ilovasi.',
      overview: 'Maktab, kollej va o\'quv markazlari uchun to\'liq platforma. Ota-onalar bilan onlayn aloqa, baholash va to\'lov.',
      features: ['O\'quvchi profili', 'Dars jadvali', 'Davomat va baholash', 'Ota-ona mobil ilovasi', 'To\'lov integratsiyasi', 'Hisobot va statistika'],
      tech: ['Next.js', 'NestJS', 'Postgres', 'Flutter'],
      priceFrom: '$4,000',
      duration: '3–5 oy',
    },
    {
      slug: 'mobile',
      icon: 'mobile',
      title: 'Mobil ilovalar',
      summary: 'iOS va Android — native yoki cross-platform.',
      overview: 'Mahsulotingiz uchun foydalanuvchi tajribasini birinchi qiluvchi mobil ilovalar.',
      features: ['UX/UI dizayn', 'Native (Swift / Kotlin)', 'Cross-platform (Flutter)', 'Push notification', 'In-app purchase', 'App Store launch'],
      tech: ['Flutter', 'Swift', 'Kotlin', 'Firebase'],
      priceFrom: '$5,000',
      duration: '3–6 oy',
    },
    {
      slug: 'web',
      icon: 'web',
      title: 'Veb saytlar',
      summary: 'Landing, e-commerce, korporativ, portfolio.',
      overview: 'Lighthouse 95+ va SEO-optimallashtirilgan saytlar. Tezlik va dizayn — bizning prinsipimiz.',
      features: ['Landing + funnel', 'E-commerce', 'Korporativ sayt', 'Portfolio', 'CMS (Sanity / Strapi)', 'SEO + analytics'],
      tech: ['Next.js', 'TypeScript', 'Tailwind', 'Sanity'],
      priceFrom: '$500',
      duration: '2 hafta – 2 oy',
    },
    {
      slug: 'erp',
      icon: 'erp',
      title: 'Maxsus ERP/CRM',
      summary: 'Biznes jarayonlaringiz uchun maxsus tizim.',
      overview: 'Sizning ish oqimingizga to\'liq mos keladigan tizim. Hech qanday "qutidagi" yechim mos kelmasa — biz quramiz.',
      features: ['Business analysis', 'Custom workflow', 'Role-based access', 'API integratsiyalar', 'Reporting', 'On-premise yoki bulut'],
      tech: ['Next.js', 'NestJS', 'Postgres', 'Redis'],
      priceFrom: '$10,000',
      duration: '4–8 oy',
    },
  ],
  ru: [
    { slug: 'restaurant', icon: 'restaurant', title: 'Система для ресторана', summary: 'Заказы, склад, касса, меню — в одном интерфейсе.', overview: 'Отдельные экраны для повара, официанта, кассира и менеджера — одна система. Отчёты и расчёт в реальном времени.', features: ['POS кассовый терминал', 'Приложение официанта', 'Экран повара (KDS)', 'Склад и инвентаризация', 'Онлайн-заказ и доставка', 'Отчёты и аналитика'], tech: ['Next.js', 'NestJS', 'Postgres', 'React Native'], priceFrom: '$3,000', duration: '2–4 мес.' },
    { slug: 'shop', icon: 'shop', title: 'Автоматизация магазина', summary: 'POS, склад, аналитика, лояльность.', overview: 'От одного магазина до сети — единая платформа от кассы до центрального управления.', features: ['POS + сканер', 'Склад + штрих-коды', 'Карты лояльности', 'Центральный дашборд', 'CRM', 'Отчёты и прогноз'], tech: ['Next.js', 'NestJS', 'Postgres', 'Redis'], priceFrom: '$2,500', duration: '2–3 мес.' },
    { slug: 'school', icon: 'school', title: 'Образовательная платформа', summary: 'Ученики, уроки, посещаемость, приложение для родителей.', overview: 'Полная платформа для школ, колледжей и учебных центров. Связь с родителями, оценки и оплата онлайн.', features: ['Профиль ученика', 'Расписание', 'Посещаемость и оценки', 'Мобильное приложение для родителей', 'Платежи', 'Отчёты и статистика'], tech: ['Next.js', 'NestJS', 'Postgres', 'Flutter'], priceFrom: '$4,000', duration: '3–5 мес.' },
    { slug: 'mobile', icon: 'mobile', title: 'Мобильные приложения', summary: 'iOS и Android — native или cross-platform.', overview: 'Мобильные приложения, ставящие пользовательский опыт на первое место.', features: ['UX/UI дизайн', 'Native (Swift / Kotlin)', 'Cross-platform (Flutter)', 'Push-уведомления', 'In-app покупки', 'Запуск в App Store'], tech: ['Flutter', 'Swift', 'Kotlin', 'Firebase'], priceFrom: '$5,000', duration: '3–6 мес.' },
    { slug: 'web', icon: 'web', title: 'Веб-сайты', summary: 'Landing, e-commerce, корпоративные, портфолио.', overview: 'Сайты с Lighthouse 95+ и SEO. Скорость и дизайн — наш принцип.', features: ['Landing + воронка', 'E-commerce', 'Корпоративный сайт', 'Портфолио', 'CMS (Sanity / Strapi)', 'SEO + аналитика'], tech: ['Next.js', 'TypeScript', 'Tailwind', 'Sanity'], priceFrom: '$500', duration: '2 нед – 2 мес.' },
    { slug: 'erp', icon: 'erp', title: 'Custom ERP/CRM', summary: 'Система под ваши бизнес-процессы.', overview: 'Система, полностью соответствующая вашему рабочему процессу. Когда коробочное решение не подходит — мы строим.', features: ['Бизнес-анализ', 'Кастомный workflow', 'Ролевой доступ', 'API интеграции', 'Отчётность', 'On-premise или облако'], tech: ['Next.js', 'NestJS', 'Postgres', 'Redis'], priceFrom: '$10,000', duration: '4–8 мес.' },
  ],
  en: [
    { slug: 'restaurant', icon: 'restaurant', title: 'Restaurant system', summary: 'Orders, inventory, POS, menu — one interface.', overview: 'Separate screens for chefs, waiters, cashiers and managers — one shared system. Real-time reports and reconciliation.', features: ['POS terminal', 'Waiter mobile app', 'Kitchen display (KDS)', 'Inventory & stocktake', 'Online orders + delivery', 'Reporting & analytics'], tech: ['Next.js', 'NestJS', 'Postgres', 'React Native'], priceFrom: '$3,000', duration: '2–4 months' },
    { slug: 'shop', icon: 'shop', title: 'Retail automation', summary: 'POS, stock, analytics, loyalty.', overview: 'From a single shop to a chain — a unified platform from the till to central management.', features: ['POS + scanner', 'Stock + barcodes', 'Loyalty cards', 'Central dashboard', 'CRM', 'Reports & forecasting'], tech: ['Next.js', 'NestJS', 'Postgres', 'Redis'], priceFrom: '$2,500', duration: '2–3 months' },
    { slug: 'school', icon: 'school', title: 'Education platform', summary: 'Students, classes, attendance, parent app.', overview: 'A full platform for schools, colleges and training centers. Online parent communication, grading and payments.', features: ['Student profiles', 'Schedule', 'Attendance & grading', 'Parent mobile app', 'Payments', 'Reports & stats'], tech: ['Next.js', 'NestJS', 'Postgres', 'Flutter'], priceFrom: '$4,000', duration: '3–5 months' },
    { slug: 'mobile', icon: 'mobile', title: 'Mobile apps', summary: 'iOS and Android — native or cross-platform.', overview: 'Mobile apps that put user experience first.', features: ['UX/UI design', 'Native (Swift / Kotlin)', 'Cross-platform (Flutter)', 'Push notifications', 'In-app purchases', 'App Store launch'], tech: ['Flutter', 'Swift', 'Kotlin', 'Firebase'], priceFrom: '$5,000', duration: '3–6 months' },
    { slug: 'web', icon: 'web', title: 'Web sites', summary: 'Landing, e-commerce, corporate, portfolio.', overview: 'Sites that hit Lighthouse 95+ and rank in search. Speed and design are our default.', features: ['Landing + funnel', 'E-commerce', 'Corporate site', 'Portfolio', 'CMS (Sanity / Strapi)', 'SEO + analytics'], tech: ['Next.js', 'TypeScript', 'Tailwind', 'Sanity'], priceFrom: '$500', duration: '2 weeks – 2 months' },
    { slug: 'erp', icon: 'erp', title: 'Custom ERP/CRM', summary: 'A bespoke system for your business processes.', overview: 'A system shaped to your workflow. When an off-the-shelf solution will not do — we build.', features: ['Business analysis', 'Custom workflow', 'Role-based access', 'API integrations', 'Reporting', 'On-premise or cloud'], tech: ['Next.js', 'NestJS', 'Postgres', 'Redis'], priceFrom: '$10,000', duration: '4–8 months' },
  ],
};

export function getServices(locale: Locale): ServiceFull[] {
  return data[locale] ?? data.uz;
}

export function getService(slug: string, locale: Locale): ServiceFull | null {
  return getServices(locale).find((s) => s.slug === slug) ?? null;
}

export function getServiceSlugs(): string[] {
  return data.uz.map((s) => s.slug);
}
