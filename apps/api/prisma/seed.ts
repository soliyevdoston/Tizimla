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
      features: ['POS', 'Inventory', 'KDS', 'Reports'],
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
      features: ['POS', 'Inventory', 'Loyalty', 'CRM'],
      priceFrom: 2500,
      order: 2,
    },
  ];

  for (const s of services) {
    await prisma.service.upsert({ where: { slug: s.slug }, update: {}, create: s });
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
