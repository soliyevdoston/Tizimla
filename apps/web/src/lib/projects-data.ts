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
      slug: 'osiyo-baliqxonasi',
      title: 'Osiyo baliqxonasi',
      category: 'Restoran tizimi',
      year: '2026',
      duration: '2 oy',
      client: "Osiyo baliqxonasi · Farg'ona",
      summary:
        "Realtime restoran ekotizimi: rahbar, oshpaz, ofitsiant va mijoz panellari. Har xodim — o'z telefonida. POS terminallarga keraksiz xarajat yo'q.",
      tech: ['Next.js', 'NestJS', 'WebSockets', 'PostgreSQL', 'Web Push', 'QR'],
      palette: 'from-flame/30 via-flame/10 to-transparent',
      challenge:
        "Ofitsiantlar qog'ozda buyurtma yozardi, oshpazgacha 5–10 daqiqa yo'qotilar edi. Rahbar kunlik moliyani Excelda hisoblardi. Har xodimga POS terminal sotib olish — katta xarajat.",
      solution:
        "5 ta rolli realtime tizim — har birining vazifasi aniq:\n\n● Rahbar (kassir) paneli: jonli stollar xaritasi, har stolning aktiv hisobi, kun yakunida chek apparatdan avtomatik chek, kunlik moliya hisoboti, oylar bo'yicha buyurtma tarixi (har bir mijozning, har bir ofitsiantning), kun yakunidagi har ofitsiantga to'lanadigan haq avtomatik hisob-kitobi.\n\n● Oshpaz paneli: buyurtma ovqat turiga qarab tegishli oshpazga avtomatik bo'linadi (baliq oshpaziga baliq, sho'rva oshpaziga sho'rva). \"Tayyorlashni boshlash\" → status \"tayyorlanmoqda\". \"Tayyor\" tugmasi → ofitsiantga darhol bildirishnoma + vibratsiya.\n\n● Ofitsiant paneli: jonli stol tanlash, telefondagi menyu orqali buyurtma. O'z smenadagi xizmatdan qancha foyda olganini real vaqt rejimida kuzatadi.\n\n● Mijoz paneli (QR): stoldagi QR-kodni skanerlab, telefonida menyu ko'radi. Buyurtmadan keyin — yulduzcha (1–5) orqali xizmatga va ovqatga baho beradi.\n\n● Ovqat boshqaruvi: oshpaz yoki rahbar ovqatni \"tugab qoldi\" deb belgilasa — menyuda darhol o'chiriladi va boshqa stollar buyurtma bera olmaydi.\n\nButun tizim har bir xodimning o'z telefonida ishlaydi — POS terminallar uchun ortiqcha xarajat yo'q.",
      result: [
        { label: 'Xizmat tezligi', value: '2.4×' },
        { label: 'Buyurtma xatolari', value: '−92%' },
        { label: 'POS xarajati', value: '−100%' },
        { label: 'Mijoz qoniqishi', value: '4.8/5' },
      ],
    },
    {
      slug: 'oshxonapro',
      title: 'OshxonaPro',
      category: 'Sistema',
      year: '2025',
      duration: '3 oy',
      client: 'Toshkent Plov',
      summary: 'Restoran tarmog\'i uchun raqamli oshxona ekotizimi.',
      tech: ['Next.js', 'NestJS', 'Postgres', 'React Native'],
      palette: 'from-sea/30 via-sea/10 to-transparent',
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
      category: 'Mobil',
      year: '2024',
      duration: '4 oy',
      client: 'Mahalliy startap',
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
      slug: 'osiyo-baliqxonasi',
      title: 'Osiyo baliqxonasi',
      category: 'Ресторанная система',
      year: '2026',
      duration: '2 месяца',
      client: 'Osiyo baliqxonasi · Фергана',
      summary:
        'Real-time экосистема ресторана: панели руководителя, повара, официанта и клиента. Каждый сотрудник — на своём телефоне. Без затрат на POS-терминалы.',
      tech: ['Next.js', 'NestJS', 'WebSockets', 'PostgreSQL', 'Web Push', 'QR'],
      palette: 'from-flame/30 via-flame/10 to-transparent',
      challenge:
        'Официанты записывали заказы на бумаге, до повара уходило 5–10 минут. Руководитель считал дневную выручку в Excel. Покупать каждому сотруднику POS-терминал — большие расходы.',
      solution:
        '5-ролевая real-time система — у каждой роли своя задача:\n\n● Панель руководителя (кассир): живая карта столов, активные счета, авто-печать чека при закрытии стола, дневной финансовый отчёт, история заказов за месяцы (по клиентам и официантам), автоматический расчёт зарплаты официантов в конце дня.\n\n● Панель повара: заказы автоматически распределяются по типу блюда (рыбному — рыбному повару, супы — супниcту). «Начать готовить» → статус «готовится». «Готово» → официант получает мгновенное уведомление + вибрацию.\n\n● Панель официанта: выбор стола в реальном времени, меню на телефоне, заказ в один тап. Официант видит свою смену и сумму чаевых/процентов в реальном времени.\n\n● Панель клиента (QR): сканирует QR на столе → открывается меню в телефоне. После заказа — оценка качества и сервиса звёздами (1–5).\n\n● Управление блюдами: повар или руководитель отмечает блюдо как «закончилось» — оно мгновенно исчезает из меню для всех столов.\n\nВся система работает на личных телефонах сотрудников — без затрат на POS-терминалы.',
      result: [
        { label: 'Скорость обслуживания', value: '2.4×' },
        { label: 'Ошибки в заказах', value: '−92%' },
        { label: 'Расходы на POS', value: '−100%' },
        { label: 'Оценка клиентов', value: '4.8/5' },
      ],
    },
    {
      slug: 'oshxonapro',
      title: 'OshxonaPro',
      category: 'Система',
      year: '2025',
      duration: '3 месяца',
      client: 'Toshkent Plov',
      summary: 'Цифровая экосистема для сети ресторанов.',
      tech: ['Next.js', 'NestJS', 'Postgres', 'React Native'],
      palette: 'from-sea/30 via-sea/10 to-transparent',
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
      slug: 'osiyo-baliqxonasi',
      title: 'Osiyo Fish House',
      category: 'Restaurant system',
      year: '2026',
      duration: '2 months',
      client: 'Osiyo Fish House · Fergana',
      summary:
        "Real-time restaurant ecosystem: manager, chef, waiter and customer panels. Every staff member on their own phone. Zero POS terminal expense.",
      tech: ['Next.js', 'NestJS', 'WebSockets', 'PostgreSQL', 'Web Push', 'QR'],
      palette: 'from-flame/30 via-flame/10 to-transparent',
      challenge:
        "Waiters wrote orders on paper; 5–10 minutes lost before the kitchen saw them. The manager tracked daily revenue in Excel. Buying a POS terminal for every staff member meant a large capital expense.",
      solution:
        "A 5-role real-time system — each role has a clear job:\n\n● Manager (cashier) panel: live floor map, active checks per table, automatic receipt print on close, daily financial report, month-long order history (per customer, per waiter), automatic end-of-day tip/commission calculation per waiter.\n\n● Chef panel: orders auto-route by dish type (fish dishes → fish chef, soups → soup chef). \"Start cooking\" → status \"in preparation\". \"Ready\" → waiter receives instant notification + vibration.\n\n● Waiter panel: live table selection, menu on phone, one-tap ordering. Live view of personal earnings during the shift.\n\n● Customer panel (QR): scan table QR → menu opens on phone. After ordering — rate food and service with stars (1–5).\n\n● Item availability: chef or manager marks a dish as \"sold out\" — it disappears from every customer menu instantly.\n\nThe whole system runs on staff personal phones — no POS terminal expense.",
      result: [
        { label: 'Service speed', value: '2.4×' },
        { label: 'Order errors', value: '−92%' },
        { label: 'POS expense', value: '−100%' },
        { label: 'Customer rating', value: '4.8/5' },
      ],
    },
    {
      slug: 'oshxonapro',
      title: 'OshxonaPro',
      category: 'System',
      year: '2025',
      duration: '3 months',
      client: 'Toshkent Plov',
      summary: 'A digital kitchen ecosystem for a restaurant chain.',
      tech: ['Next.js', 'NestJS', 'Postgres', 'React Native'],
      palette: 'from-sea/30 via-sea/10 to-transparent',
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
