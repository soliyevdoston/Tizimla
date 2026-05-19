import { PrismaClient, ProjectStatus, UserRole } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  // ─── Admin user ──────────────────────────────────────────
  const adminEmail = process.env.ADMIN_EMAIL ?? 'admin@tizimla.uz';
  const adminPassword = process.env.ADMIN_PASSWORD ?? 'changeme123';
  const hash = await bcrypt.hash(adminPassword, 10);

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: { email: adminEmail, password: hash, name: 'Admin', role: UserRole.ADMIN },
  });

  // ─── Projects ────────────────────────────────────────────
  const projects = [
    {
      slug: 'oshxonapro',
      title_uz: 'OshxonaPro',
      title_ru: 'OshxonaPro',
      title_en: 'OshxonaPro',
      description_uz: "Restoran tarmog'i uchun raqamli oshxona ekotizimi.",
      description_ru: 'Цифровая экосистема для сети ресторанов.',
      description_en: 'A digital kitchen ecosystem for a restaurant chain.',
      content_uz: '## Muammo\n3 ta filialdagi buyurtmalar qog\'ozda...\n\n## Yechim\nKassa terminali, ofitsiant ilovasi...',
      content_ru: '## Проблема\nВ 3 филиалах заказы на бумаге...\n\n## Решение\nКассовый терминал, приложение официанта...',
      content_en: '## Problem\nOrders across 3 branches on paper...\n\n## Solution\nPOS terminal, waiter app...',
      category: 'system',
      cover: '/images/projects/oshxonapro.jpg',
      images: [],
      techStack: ['Next.js', 'NestJS', 'Postgres', 'React Native'],
      client: 'Toshkent Plov',
      duration: '3 months',
      year: 2025,
      featured: true,
      published: true,
    },
    {
      slug: 'markethub',
      title_uz: 'MarketHub',
      title_ru: 'MarketHub',
      title_en: 'MarketHub',
      description_uz: "12 filial uchun POS, ombor va sodiqlik tizimi.",
      description_ru: 'POS, склад и лояльность для 12 филиалов.',
      description_en: 'POS, stock and loyalty across 12 branches.',
      content_uz: '## Muammo\nMarkaziy ko\'rinish yo\'q edi...\n\n## Yechim\nMarkaziy dashboard + POS...',
      content_ru: '## Проблема\nЦентральный вид отсутствовал...\n\n## Решение\nЦентральный дашборд + POS...',
      content_en: '## Problem\nNo central view...\n\n## Solution\nCentral dashboard + POS...',
      category: 'system',
      cover: '/images/projects/markethub.jpg',
      images: [],
      techStack: ['Next.js', 'Express', 'Postgres', 'Redis'],
      client: 'Bobolik',
      duration: '4 months',
      year: 2025,
      featured: true,
      published: true,
    },
  ];

  for (const p of projects) {
    await prisma.project.upsert({ where: { slug: p.slug }, update: {}, create: { ...p, status: ProjectStatus.ACTIVE } });
  }

  // ─── Services ────────────────────────────────────────────
  const services = [
    {
      slug: 'restaurant',
      icon: 'restaurant',
      title_uz: 'Oshxona/Restoran tizimi',
      title_ru: 'Система для ресторана',
      title_en: 'Restaurant system',
      description_uz: 'Buyurtma, ombor, kassa, menyu — bitta interfeysda.',
      description_ru: 'Заказы, склад, касса, меню — в одном интерфейсе.',
      description_en: 'Orders, inventory, POS, menu — one interface.',
      content_uz: 'Restoran tizimi haqida batafsil...',
      content_ru: 'Подробно о системе для ресторана...',
      content_en: 'Details about the restaurant system...',
      features: ['POS', 'Ombor', 'KDS', 'Hisobotlar'],
      priceFrom: 3000,
      order: 1,
    },
    {
      slug: 'shop',
      icon: 'shop',
      title_uz: "Do'kon avtomatlashtirish",
      title_ru: 'Автоматизация магазина',
      title_en: 'Retail automation',
      description_uz: 'POS, ombor, tahlil, sodiqlik.',
      description_ru: 'POS, склад, аналитика, лояльность.',
      description_en: 'POS, stock, analytics, loyalty.',
      content_uz: '...',
      content_ru: '...',
      content_en: '...',
      features: ['POS', 'Ombor', 'Sodiqlik', 'CRM'],
      priceFrom: 2500,
      order: 2,
    },
  ];

  for (const s of services) {
    await prisma.service.upsert({ where: { slug: s.slug }, update: s, create: s });
  }

  // ─── FAQs ────────────────────────────────────────────────
  const faqs = [
    {
      question_uz: "Loyiha qancha vaqt ichida tayyor bo'ladi?",
      question_ru: 'Сколько времени занимает проект?',
      question_en: 'How long does a project take?',
      answer_uz: 'Murakkabligiga qarab 1 oydan 6 oygacha. MVP — 4-8 hafta.',
      answer_ru: 'От 1 до 6 месяцев. MVP — 4-8 недель.',
      answer_en: 'From 1 to 6 months. MVP — 4-8 weeks.',
      order: 1,
    },
    {
      question_uz: 'Narxi qancha?',
      question_ru: 'Сколько стоит?',
      question_en: 'How much does it cost?',
      answer_uz: 'Landing — $500 dan. Web — $3,000 dan. ERP — $10,000 dan.',
      answer_ru: 'Landing — от $500. Web — от $3,000. ERP — от $10,000.',
      answer_en: 'Landing — from $500. Web — from $3,000. ERP — from $10,000.',
      order: 2,
    },
    {
      question_uz: 'Manba kodi menga beriladi?',
      question_ru: 'Передаёте исходный код?',
      question_en: 'Do we get the source code?',
      answer_uz: "Ha. To'liq to'lov amalga oshirilgandan keyin barcha kodlar siznikidir.",
      answer_ru: 'Да. После полной оплаты весь код — ваш.',
      answer_en: 'Yes. After full payment, all code is yours.',
      order: 3,
    },
  ];

  for (const [i, f] of faqs.entries()) {
    await prisma.faq.upsert({
      where: { id: `seed-faq-${i + 1}` },
      update: {},
      create: { id: `seed-faq-${i + 1}`, ...f },
    });
  }

  // ─── Testimonials ────────────────────────────────────────
  const testimonials = [
    {
      name: 'Sardor Karimov',
      position: 'Restoran egasi',
      company: 'Toshkent Plov',
      content_uz: "Tizimla bizning oshxonamizni butunlay o'zgartirdi.",
      content_ru: 'Tizimla полностью изменила нашу кухню.',
      content_en: 'Tizimla rebuilt our kitchen entirely.',
      order: 1,
    },
    {
      name: 'Madina Yusupova',
      position: 'Direktor',
      company: 'Bobolik',
      content_uz: "Sotuvlarimiz 3 oy ichida 40% ga oshdi.",
      content_ru: 'Продажи выросли на 40% за 3 месяца.',
      content_en: 'Sales grew 40% in three months.',
      order: 2,
    },
  ];

  for (const [i, t] of testimonials.entries()) {
    await prisma.testimonial.upsert({
      where: { id: `seed-testimonial-${i + 1}` },
      update: {},
      create: { id: `seed-testimonial-${i + 1}`, ...t },
    });
  }

  // ─── Blog posts ─────────────────────────────────────────
  const blogPosts = [
    {
      slug: 'mvp-dan-erp-gacha',
      title_uz: "MVP dan ERP gacha: Nima, qachon va qanday?",
      title_ru: 'От MVP до ERP: Что, когда и как?',
      title_en: 'From MVP to ERP: What, When and How?',
      excerpt_uz: "Ko'p startaplar tezkor MVP bilan boshlaydi. Lekin o'sish jarayonida qachon to'liq ERP ga o'tish kerak? Tajribamizdan saboqlar.",
      excerpt_ru: 'Многие стартапы начинают с быстрого MVP. Но в процессе роста когда стоит перейти на полноценную ERP? Уроки из опыта.',
      excerpt_en: 'Many startups begin with a fast MVP. But when should you graduate to a full ERP? Lessons from experience.',
      content_uz: `## MVP bilan boshlash to'g'ri qaror

Har qanday mahsulot uchun birinchi qadam — bu ishlaydigan minimal versiya. Biz mijozlarimizga doim shuni tavsiya qilamiz: avval muammo yechilsin, keyin polishlansin.

## Qachon ERP kerak bo'ladi?

Quyidagi belgilardan biri paydo bo'lsa, ERP haqida o'ylash vaqti kelgan:

- Filiallar soni 3 tadan oshsa
- Kunlik tranzaksiyalar 500 tadan ko'p bo'lsa
- Excel fayllar boshqaruvni to'sib qo'ysa
- Ma'lumotlar bir nechta tizimda tarqoq bo'lsa

## O'tish jarayoni

O'tish bir kunda bo'lmaydi. Bizning yondashuvimiz: parallel ishlash → migratsiya → eski tizimni o'chirish.`,
      content_ru: `## Начать с MVP — правильное решение

Для любого продукта первый шаг — работающая минимальная версия. Мы всегда советуем клиентам: сначала решите проблему, потом полируйте.

## Когда нужна ERP?

Если появляется один из следующих признаков, пора думать об ERP:

- Количество филиалов превысило 3
- Ежедневные транзакции более 500
- Excel файлы мешают управлению
- Данные разбросаны по нескольким системам

## Процесс перехода

Переход не происходит за один день. Наш подход: параллельная работа → миграция → отключение старой системы.`,
      content_en: `## Starting with MVP is the right call

For any product, the first step is a working minimal version. We always advise clients: solve the problem first, then polish.

## When do you need an ERP?

If any of these signs appear, it's time to think about ERP:

- Number of branches exceeds 3
- Daily transactions over 500
- Excel files blocking management
- Data scattered across multiple systems

## The transition process

The transition doesn't happen in one day. Our approach: parallel operation → migration → shutting down the old system.`,
      cover: '/images/blog/mvp-erp.jpg',
      category: 'insights',
      tags: ['mvp', 'erp', 'strategy'],
      author: 'Tizimla jamoasi',
      readingTime: 5,
      published: true,
      publishedAt: new Date('2026-04-01'),
    },
    {
      slug: 'oshxona-raqamlashtirish',
      title_uz: "Oshxonani raqamlashtirish: 3 oyda nima o'zgardi",
      title_ru: 'Цифровизация кухни: что изменилось за 3 месяца',
      title_en: "Digitizing the kitchen: what changed in 3 months",
      excerpt_uz: "OshxonaPro loyihasida biz Toshkent Plov tarmog'ini qog'oz buyurtmalardan to'liq raqamli tizimga o'tkazdik. Natijalar kutilganidan ham yaxshi chiqdi.",
      excerpt_ru: 'В проекте OshxonaPro мы перевели сеть Toshkent Plov с бумажных заказов на полностью цифровую систему. Результаты оказались лучше ожидаемых.',
      excerpt_en: 'In the OshxonaPro project we moved Toshkent Plov from paper orders to a fully digital system. Results exceeded expectations.',
      content_uz: `## Muammo

Toshkent Plov 3 ta filialga ega, lekin har biri o'z qog'oz tizimida ishlardi. Hisobotlar 2 kun kechikib chiqardi. Oshpazlar buyurtmalarni tez-tez yo'qotishardi.

## Yechim

Biz 4 haftada MVP qurdik: KDS (Kitchen Display System), ofitsiant ilovasi va markaziy dashboard.

## Natijalar (3 oydan keyin)

- Buyurtma vaqti: 12 min → 6 min
- Xato buyurtmalar: 8% → 0.3%
- Oylik daromad: +23%`,
      content_ru: `## Проблема

У Toshkent Plov 3 филиала, но каждый работал в своей бумажной системе. Отчёты выходили с задержкой 2 дня. Повара часто теряли заказы.

## Решение

За 4 недели мы построили MVP: KDS (Kitchen Display System), приложение официанта и центральный дашборд.

## Результаты (через 3 месяца)

- Время заказа: 12 мин → 6 мин
- Ошибочные заказы: 8% → 0.3%
- Месячный доход: +23%`,
      content_en: `## The problem

Toshkent Plov has 3 branches, but each operated in its own paper system. Reports came out 2 days late. Chefs frequently lost orders.

## The solution

In 4 weeks we built an MVP: KDS (Kitchen Display System), waiter app, and central dashboard.

## Results (after 3 months)

- Order time: 12 min → 6 min
- Error orders: 8% → 0.3%
- Monthly revenue: +23%`,
      cover: '/images/blog/kitchen-digital.jpg',
      category: 'case-study',
      tags: ['case-study', 'restaurant', 'automation'],
      author: 'Tizimla jamoasi',
      readingTime: 4,
      published: true,
      publishedAt: new Date('2026-03-15'),
    },
    {
      slug: 'nextjs-nestjs-stack',
      title_uz: "Nega Next.js + NestJS? Bizning stack tanlovi haqida",
      title_ru: 'Почему Next.js + NestJS? О нашем выборе стека',
      title_en: 'Why Next.js + NestJS? On our stack choice',
      excerpt_uz: "Har bir loyiha uchun texnologiya tanlovi muhim qaror. Biz Next.js va NestJS ni nega tanlaganimizni va bu kombinatsiya qanday afzalliklar berishini tushuntiramiz.",
      excerpt_ru: 'Выбор технологии для каждого проекта — важное решение. Объясняем, почему мы выбрали Next.js и NestJS, и какие преимущества даёт эта комбинация.',
      excerpt_en: 'Technology choice for every project is an important decision. We explain why we chose Next.js and NestJS, and what advantages this combination provides.',
      content_uz: `## Frontend: Next.js

Next.js App Router bizga SSR, SSG va Edge Computing imkoniyatlarini beradi. SEO muhim bo'lgan B2B loyihalar uchun bu kritik.

## Backend: NestJS

NestJS — Angular-inspired, TypeScript-first framework. Modul tuzilishi katta jamoalarda kodni tartibda saqlaydi.

## Birgalikda

- Umumiy TypeScript types (monorepo)
- Zod/class-validator bilan validatsiya
- Prisma ORM — type-safe DB queries
- Docker Compose — lokal muhit`,
      content_ru: `## Frontend: Next.js

Next.js App Router даёт нам возможности SSR, SSG и Edge Computing. Для B2B проектов, где важно SEO, это критично.

## Backend: NestJS

NestJS — Angular-inspired, TypeScript-first фреймворк. Модульная структура поддерживает порядок в коде в больших командах.

## В связке

- Общие TypeScript types (монорепо)
- Валидация с Zod/class-validator
- Prisma ORM — type-safe DB queries
- Docker Compose — локальная среда`,
      content_en: `## Frontend: Next.js

Next.js App Router gives us SSR, SSG and Edge Computing capabilities. For B2B projects where SEO matters, this is critical.

## Backend: NestJS

NestJS is an Angular-inspired, TypeScript-first framework. Its module structure keeps code organised in large teams.

## Together

- Shared TypeScript types (monorepo)
- Validation with Zod/class-validator
- Prisma ORM — type-safe DB queries
- Docker Compose — local environment`,
      cover: '/images/blog/nextjs-nestjs.jpg',
      category: 'tech',
      tags: ['nextjs', 'nestjs', 'typescript', 'stack'],
      author: 'Tizimla jamoasi',
      readingTime: 6,
      published: true,
      publishedAt: new Date('2026-02-20'),
    },
  ];

  for (const post of blogPosts) {
    await prisma.blogPost.upsert({
      where: { slug: post.slug },
      update: {},
      create: post,
    });
  }

  console.log('✅ Seed complete');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
