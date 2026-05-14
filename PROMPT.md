# 🎯 TIZIMLA.UZ — TO'LIQ TEXNIK TOPSHIRIQ (PROFESSIONAL PROMPT v2.0)

> Ushbu hujjat **Lovable, v0.dev, Bolt.new, Cursor, Claude Code** yoki professional dasturchi jamoasiga to'g'ridan-to'g'ri berilishi uchun mo'ljallangan. Har bir detal — piksel, millisekund, hex kodi darajasida yoritilgan.

---

## 📑 MUNDARIJA

1. [Loyiha brifingi va biznes konteksti](#1-loyiha-brifingi)
2. [Brending va vizual identifikatsiya](#2-brending)
3. [To'liq dizayn tizimi (Design Tokens)](#3-design-tokens)
4. [Texnik stack va arxitektura](#4-tech-stack)
5. [Fayl/papka strukturasi](#5-folder-structure)
6. [Komponentlar kutubxonasi (Atomic Design)](#6-components)
7. [Sayt strukturasi va routing](#7-routing)
8. [Bosh sahifa — har bir bo'lim detali](#8-homepage)
9. [Ichki sahifalar — pikselgacha spec](#9-inner-pages)
10. [AI Chat-bot to'liq spetsifikatsiyasi](#10-chatbot)
11. [Animatsiyalar kutubxonasi (timing & easing)](#11-animations)
12. [Ko'p tillilik (i18n) to'liq tarjima](#12-i18n)
13. [Admin panel](#13-admin)
14. [Backend, DB schema, API contractlar](#14-backend)
15. [SEO va performance](#15-seo-perf)
16. [Xavfsizlik](#16-security)
17. [Deployment, CI/CD, monitoring](#17-deployment)
18. [Kontent namunalari (3 tilda)](#18-content)
19. [Testing strategiyasi](#19-testing)
20. [Launch checklist](#20-launch)

---

## 1. 🎬 LOYIHA BRIFINGI <a id="1-loyiha-brifingi"></a>

### 1.1 Kompaniya identifikatsiyasi
| Maydon | Qiymat |
|---|---|
| Nomi | **Tizimla** |
| Domen | `tizimla.uz` |
| Sub-domen'lar | `app.tizimla.uz` (admin), `api.tizimla.uz` (backend), `staging.tizimla.uz` |
| Yo'nalish | Raqamli transformatsiya + tizim integratsiyasi + ichki startaplar |
| Geografiya | O'zbekiston (asosiy), Markaziy Osiyo (kelajak) |
| Tillar | O'zbek (default), Rus, Ingliz |
| Ish vaqti | Du-Ju 09:00–18:00 (UTC+5) |

### 1.2 Brend pozitsiyasi (Positioning Statement)
> "Tizimla — O'zbekistondagi har qanday muassasa (oshxona, do'kon, maktab, restoran, biznes) uchun maxsus moslashtirilgan **raqamli ekotizim** quruvchi kompaniya. Biz mahsulot sotmaymiz — tizim quramiz."

### 1.3 Brend xarakteri (Brand Voice)
- **Ohang:** Hurmatli, ammo do'stona. Professional, ammo issiq.
- **Tip:** Ekspert maslahatchi (Apple Genius emas, Stripe ekspert emas — *o'rtacha narsa*)
- **Tabu:** "eng yaxshi", "raqam bir", "100% kafolat" — bu so'zlar **ishlatilmasin**
- **Maqbul:** "tajribali", "ishonchli", "isbotlangan"

### 1.4 Maqsadli auditoriya (Personas)

**Persona 1: Karim, 38 yosh — oshxona egasi**
- Toshkent shahrida 2 ta restorani bor
- Hisobot Excel'da, buyurtma og'zaki
- Smartfon ishlatadi, lekin terminologiyani bilmaydi
- Maqsad: hisobotlarni avtomatlashtirish

**Persona 2: Dilbar, 42 yosh — maktab direktori**
- Xususiy maktab rahbari (300 o'quvchi)
- Ota-onalar bilan aloqa kuchli muammo
- Vatsap'da gruppalar, qog'oz jurnal
- Maqsad: ota-ona ilovasi va elektron jurnal

**Persona 3: Bekzod, 29 yosh — startap egasi**
- Yangi g'oya bor, MVP kerak
- Texnik bilim o'rtacha, byudjet cheklangan
- Tezroq ishga tushirish istagi
- Maqsad: 2 oyda MVP

### 1.5 4 ta asosiy KPI

| # | KPI | Maqsad |
|---|---|---|
| 1 | Oylik unique tashriflar | 5,000+ |
| 2 | Konversiya (tashrif → lead) | 5%+ |
| 3 | Chat-bot lead capture | 20%+ |
| 4 | Lighthouse score | 95+ |

### 1.6 Raqobat va ilhom manbalari
| Sayt | Nima uchun |
|---|---|
| linear.app | Tipografika va minimalizm |
| vercel.com | Texnik mukammallik, ranglar |
| stripe.com | Gradient, vizual estetika |
| framer.com | Animatsiyalar |
| arc.net | Futuristik tuyg'u |
| anthropic.com | Premium minimalizm |
| pitch.com | Bold tipografika |

---

## 2. 🎨 BRENDING VA VIZUAL IDENTIFIKATSIYA <a id="2-brending"></a>

### 2.1 Logo spetsifikatsiyasi

**Asosiy logo (wordmark):**
```
●  Tizimla
```
- "●" — yashil pulsatsiyalanuvchi nuqta (8px diametr, `#00FF88`)
- "Tizimla" — Inter 700, 20px, letter-spacing -0.5px, color `#F5F5F5`
- Gap nuqta va matn orasida: 10px

**Logo variantlari:**
| Variant | Foydalanish |
|---|---|
| Wordmark light | Qora fon (asosiy) |
| Wordmark dark | Oq fon (PDF, hujjatlar) |
| Logomark | Favicon, app icon, social avatar |
| Logo + tagline | Footer, prezentatsiya |

**Logomark (faqat ramz):**
- 64x64px kvadrat, rounded corner 16px
- Background: gradient `#00FF88 → #00D9FF` (135°)
- Markazda: oq "T" harfi, Inter 800, 32px

**Clear space:** Logo atrofida minimum 16px bo'sh joy.

**Minimal o'lcham:** 100px width (kichikroq qilmaslik).

### 2.2 Logo pulse animation
```css
@keyframes logo-pulse {
  0%, 100% {
    box-shadow: 0 0 0 0 rgba(0, 255, 136, 0.7);
    transform: scale(1);
  }
  50% {
    box-shadow: 0 0 0 8px rgba(0, 255, 136, 0);
    transform: scale(1.05);
  }
}
.logo-dot { animation: logo-pulse 2.5s ease-in-out infinite; }
```

### 2.3 Rang palitrasi (to'liq)

**Background:**
```css
--bg-primary:    #0A0A0A;  /* asosiy fon */
--bg-secondary:  #0F0F0F;  /* alternativ section fon */
--bg-tertiary:   #121212;  /* uchinchi qatlam */
--surface:       #161616;  /* kartochka fon */
--surface-hover: #1F1F1F;  /* kartochka hover */
--surface-elevated: #1A1A1A; /* modal, dropdown */
```

**Border:**
```css
--border-subtle:  #1A1A1A;
--border-default: #1F1F1F;
--border-strong:  #2A2A2A;
--border-accent:  rgba(0, 255, 136, 0.3);
```

**Aksent ranglar:**
```css
--accent-primary:    #00FF88;  /* neon yashil */
--accent-primary-hover: #00E67A;
--accent-secondary:  #00D9FF;  /* elektrik ko'k */
--accent-tertiary:   #B794F6;  /* binafsha (kam ishlatilsin) */

--accent-glow-strong: rgba(0, 255, 136, 0.4);
--accent-glow-medium: rgba(0, 255, 136, 0.2);
--accent-glow-soft:   rgba(0, 255, 136, 0.08);
```

**Matn ranglari:**
```css
--text-primary:    #F5F5F5;  /* asosiy oq */
--text-secondary:  #A0A0A0;  /* paragraflar */
--text-tertiary:   #666666;  /* meta, captions */
--text-disabled:   #444444;
--text-on-accent:  #000000;  /* yashil tugmadagi qora matn */
```

**Funksional:**
```css
--success: #00FF88;
--warning: #FFB800;
--error:   #FF4757;
--info:    #00D9FF;
```

**Gradientlar:**
```css
--gradient-primary:   linear-gradient(135deg, #00FF88 0%, #00D9FF 100%);
--gradient-primary-soft: linear-gradient(135deg, rgba(0,255,136,0.15) 0%, rgba(0,217,255,0.15) 100%);
--gradient-dark:      linear-gradient(180deg, #0A0A0A 0%, #161616 100%);
--gradient-radial-glow: radial-gradient(circle at 50% 50%, rgba(0,255,136,0.15) 0%, transparent 60%);
--gradient-mesh:      /* hero uchun, 3 ta orb */
  radial-gradient(at 20% 30%, rgba(0,255,136,0.15) 0px, transparent 50%),
  radial-gradient(at 80% 20%, rgba(0,217,255,0.12) 0px, transparent 50%),
  radial-gradient(at 50% 80%, rgba(183,148,246,0.10) 0px, transparent 50%);
```

### 2.4 Tipografika (to'liq spec)

**Font fayllari:**
- Asosiy: **Inter Variable** (Latin + Cyrillic + Latin-ext) — Google Fonts orqali
- Display: **Cal Sans** yoki **Satoshi Variable** — Fontshare
- Mono: **JetBrains Mono Variable** — kod bloklari uchun

**Yuklash strategiyasi:**
```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap"
  rel="stylesheet"
/>
```

**Tipografik shkala (CSS clamp() bilan responsive):**

| Token | Desktop | Mobile | Weight | Letter-spacing | Line-height | Foydalanish |
|---|---|---|---|---|---|---|
| `display-xl` | 120px | 56px | 800 | -4px | 0.9 | Mega hero |
| `display-lg` | 96px | 48px | 800 | -3px | 0.95 | Hero |
| `h1` | 72px | 40px | 700 | -2px | 1.0 | Sahifa sarlavhalari |
| `h2` | 56px | 36px | 700 | -1.5px | 1.05 | Section sarlavhalari |
| `h3` | 40px | 28px | 700 | -1px | 1.1 | Sub-section |
| `h4` | 28px | 22px | 600 | -0.5px | 1.2 | Kartochka sarlavhalari |
| `h5` | 22px | 18px | 600 | -0.3px | 1.3 | Mini sarlavhalar |
| `body-lg` | 20px | 17px | 400 | 0 | 1.6 | Lead paragraflar |
| `body-md` | 16px | 15px | 400 | 0 | 1.6 | Default tana matn |
| `body-sm` | 14px | 13px | 400 | 0 | 1.5 | Yordamchi matn |
| `caption` | 12px | 11px | 500 | 0.5px | 1.4 | Uppercase yorliqlar |
| `code` | 14px | 13px | 500 | 0 | 1.5 | Kod, mono |

**CSS implementation:**
```css
.text-display-xl {
  font-size: clamp(56px, 9vw, 120px);
  font-weight: 800;
  letter-spacing: -0.04em;
  line-height: 0.9;
}
```

### 2.5 Iconografiya

- **Asosiy:** Lucide Icons (1.5px stroke)
- **Qo'shimcha:** Phosphor Icons (regular variant)
- **Maxsus:** custom SVG (gradient bilan, xizmat ikonlari)
- **O'lcham shkalasi:** 14, 16, 20, 24, 28, 32, 40, 48, 64px
- **Rang:** `currentColor` (parent matn rangiga moslashadi)

### 2.6 Spacing tizimi (4px-grid)

```css
--space-0:    0;
--space-px:   1px;
--space-0.5:  2px;
--space-1:    4px;
--space-2:    8px;
--space-3:    12px;
--space-4:    16px;
--space-5:    20px;
--space-6:    24px;
--space-8:    32px;
--space-10:   40px;
--space-12:   48px;
--space-16:   64px;
--space-20:   80px;
--space-24:   96px;
--space-32:   128px;
--space-40:   160px;
--space-48:   192px;
```

### 2.7 Border radius

```css
--radius-xs:    4px;
--radius-sm:    8px;
--radius-md:    12px;
--radius-lg:    16px;
--radius-xl:    20px;
--radius-2xl:   24px;
--radius-3xl:   32px;
--radius-full:  9999px;
```

### 2.8 Shadow tizimi

```css
--shadow-xs:    0 1px 2px rgba(0, 0, 0, 0.3);
--shadow-sm:    0 2px 4px rgba(0, 0, 0, 0.3);
--shadow-md:    0 4px 12px rgba(0, 0, 0, 0.4);
--shadow-lg:    0 10px 30px rgba(0, 0, 0, 0.5);
--shadow-xl:    0 20px 60px rgba(0, 0, 0, 0.6);
--shadow-2xl:   0 30px 80px rgba(0, 0, 0, 0.7);

--shadow-glow-sm:  0 0 20px rgba(0, 255, 136, 0.2);
--shadow-glow-md:  0 0 40px rgba(0, 255, 136, 0.3);
--shadow-glow-lg:  0 0 80px rgba(0, 255, 136, 0.4);

--shadow-card:  0 8px 32px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.05);
--shadow-card-hover: 0 20px 60px rgba(0, 255, 136, 0.1), 0 0 0 1px rgba(0, 255, 136, 0.3);
```

### 2.9 Z-index shkalasi

```css
--z-base:      0;
--z-dropdown:  100;
--z-sticky:    200;
--z-overlay:   300;
--z-modal:     400;
--z-popover:   500;
--z-toast:     600;
--z-tooltip:   700;
--z-chat:      900;
```

---

## 3. 🎨 TO'LIQ DIZAYN TIZIMI <a id="3-design-tokens"></a>

### 3.1 Breakpoint'lar (Tailwind config'da)

```js
screens: {
  'xs':  '375px',
  'sm':  '640px',
  'md':  '768px',
  'lg':  '1024px',
  'xl':  '1280px',
  '2xl': '1440px',
  '3xl': '1920px',
}
```

### 3.2 Layout container

```css
.container-default {
  width: 100%;
  max-width: 1400px;
  margin: 0 auto;
  padding-left: clamp(20px, 5vw, 40px);
  padding-right: clamp(20px, 5vw, 40px);
}
```

### 3.3 Grid sistem

- Desktop (≥1280px): 12 column, 24px gap
- Tablet (768–1279px): 8 column, 20px gap
- Mobile (<768px): 4 column, 16px gap

### 3.4 Section padding (vertikal)

```css
.section-padding {
  padding-top: clamp(64px, 12vw, 160px);
  padding-bottom: clamp(64px, 12vw, 160px);
}
.section-padding-sm {
  padding-top: clamp(48px, 8vw, 96px);
  padding-bottom: clamp(48px, 8vw, 96px);
}
```

### 3.5 Cursor (custom)

```css
* { cursor: none; }
.custom-cursor {
  position: fixed;
  width: 16px; height: 16px;
  border-radius: 50%;
  background: #00FF88;
  pointer-events: none;
  mix-blend-mode: difference;
  transition: transform 0.15s ease-out;
  z-index: 9999;
}
.custom-cursor-trail {
  position: fixed;
  width: 40px; height: 40px;
  border: 1px solid rgba(0, 255, 136, 0.3);
  border-radius: 50%;
  pointer-events: none;
  transition: transform 0.3s ease-out;
}
```

**Eslatma:** Mobile'da custom cursor o'chiriladi (touch device).

---

## 4. 🛠 TEXNIK STACK <a id="4-tech-stack"></a>

> **Arxitektura:** ikki alohida ilova — `apps/web` (Next.js — frontend + SSR) va `apps/api` (NestJS — backend REST/WebSocket). Bitta monorepo (Turborepo yoki pnpm workspace).
> Frontend faqat **render** qiladi; barcha biznes-logika, DB, AI, integratsiyalar **NestJS** ilovasida.

### 4.1 Frontend (Next.js — aniq versiyalar)

```json
{
  "next": "14.2.x",
  "react": "18.3.x",
  "typescript": "5.4.x",
  "tailwindcss": "3.4.x",
  "framer-motion": "11.x",
  "gsap": "3.12.x",
  "@studio-freight/lenis": "1.0.x",
  "lucide-react": "latest",
  "@radix-ui/react-*": "latest",
  "class-variance-authority": "latest",
  "tailwind-merge": "latest",
  "clsx": "latest",
  "zustand": "4.5.x",
  "@tanstack/react-query": "5.x",
  "react-hook-form": "7.x",
  "zod": "3.x",
  "@hookform/resolvers": "3.x",
  "next-intl": "3.x",
  "next-themes": "latest",
  "sonner": "latest"
}
```

### 4.2 Backend (NestJS — aniq versiyalar)

```json
{
  "@nestjs/core": "10.x",
  "@nestjs/common": "10.x",
  "@nestjs/platform-express": "10.x",
  "@nestjs/config": "3.x",
  "@nestjs/swagger": "7.x",
  "@nestjs/throttler": "5.x",
  "@nestjs/jwt": "10.x",
  "@nestjs/passport": "10.x",
  "@nestjs/websockets": "10.x",
  "@nestjs/platform-socket.io": "10.x",
  "@nestjs/schedule": "4.x",
  "@nestjs/cache-manager": "2.x",
  "@nestjs/terminus": "10.x",
  "passport": "0.7.x",
  "passport-jwt": "4.x",
  "passport-local": "1.x",
  "bcrypt": "5.x",
  "class-validator": "0.14.x",
  "class-transformer": "0.5.x",
  "@prisma/client": "5.x",
  "prisma": "5.x",
  "openai": "4.x",
  "@pinecone-database/pinecone": "2.x",
  "telegraf": "4.x",
  "resend": "3.x",
  "@upstash/redis": "latest",
  "@upstash/ratelimit": "latest",
  "ioredis": "5.x",
  "helmet": "7.x",
  "compression": "1.x",
  "cookie-parser": "1.x",
  "multer": "1.x",
  "@aws-sdk/client-s3": "3.x",
  "winston": "3.x",
  "nest-winston": "1.x",
  "@sentry/node": "7.x"
}
```

**NestJS arxitektura prinsiplari:**
- **Modular monolith** — har domain alohida `Module` (Projects, Services, Leads, Chat, Blog, Auth, Admin, Health)
- **Layering:** `Controller → Service → Repository (Prisma)`
- **DTO + class-validator** — har endpoint kirish validatsiyasi
- **Global pipes:** `ValidationPipe({ whitelist: true, transform: true })`
- **Global filters:** `HttpExceptionFilter` (standart error response)
- **Global interceptors:** `LoggingInterceptor`, `TransformInterceptor`, `TimeoutInterceptor`
- **Guards:** `JwtAuthGuard`, `AdminGuard`, `ThrottleGuard`
- **Swagger** — `/api/docs` (dev/staging'da yoqilgan)
- **Health check** — `/health` (DB, Redis, OpenAI ping)
- **WebSocket** — chat-bot stream (Socket.io)

### 4.3 Servislar

| Servis | Foydalanish | Plan |
|---|---|---|
| Vercel | Frontend hosting (Next.js) | Pro |
| Railway / Render / Fly.io | Backend hosting (NestJS) | Pro |
| Supabase | DB (Postgres) + Storage | Pro |
| Cloudflare | DNS + CDN + R2 | Free + R2 |
| Resend | Transactional email | Pro |
| Upstash Redis | Rate limit + cache | Free |
| Pinecone | Vector DB (chat-bot) | Free starter |
| OpenAI | GPT-4 Turbo + embeddings | Pay-as-go |
| Sentry | Error tracking (web + api) | Team |
| BetterStack | Uptime + logs | Free |
| Hotjar | Heatmap | Free |
| Plausible | Analytics (GDPR) | $9/mo |

### 4.4 Frontend ↔ Backend aloqasi

| Joy | Mexanizm |
|---|---|
| SSR sahifalar (loyiha, blog) | `apps/web` → `fetch(API_URL/...)` ISR bilan (`revalidate: 3600`) |
| Client komponentlar | TanStack Query → axios/fetch → NestJS |
| Chat-bot real-time | Socket.io (NestJS Gateway) yoki SSE stream |
| Admin panel | JWT (Clerk yoki o'z auth) + REST |
| File upload | Frontend → presigned URL (NestJS issued) → Cloudflare R2 direct |
| Webhooks (Telegram, Stripe) | NestJS controller'lari qabul qiladi |

**API base URL:**
- Production: `https://api.tizimla.uz`
- Staging: `https://api-staging.tizimla.uz`
- Local: `http://localhost:3001` (web — 3000, api — 3001)

**CORS:** NestJS'da faqat `tizimla.uz`, `staging.tizimla.uz`, `localhost:3000` ga ruxsat.

---

## 5. 📁 FAYL/PAPKA STRUKTURASI <a id="5-folder-structure"></a>

**Monorepo (Turborepo + pnpm workspaces):**

```
tizimla/
├── .env.example
├── package.json
├── pnpm-workspace.yaml
├── turbo.json
├── tsconfig.base.json
├── .github/workflows/
│   ├── ci-web.yml
│   ├── ci-api.yml
│   └── deploy.yml
│
├── apps/
│   ├── web/                              # ─── NEXT.JS (frontend) ───
│   │   ├── next.config.mjs
│   │   ├── tailwind.config.ts
│   │   ├── tsconfig.json
│   │   ├── package.json
│   │   ├── public/
│   │   │   ├── fonts/
│   │   │   ├── images/
│   │   │   ├── icons/
│   │   │   ├── favicon.ico
│   │   │   ├── robots.txt
│   │   │   └── site.webmanifest
│   │   ├── src/
│   │   │   ├── app/
│   │   │   │   ├── [locale]/
│   │   │   │   │   ├── layout.tsx
│   │   │   │   │   ├── page.tsx
│   │   │   │   │   ├── projects/
│   │   │   │   │   │   ├── page.tsx
│   │   │   │   │   │   └── [slug]/page.tsx
│   │   │   │   │   ├── services/
│   │   │   │   │   │   ├── page.tsx
│   │   │   │   │   │   └── [slug]/page.tsx
│   │   │   │   │   ├── about/page.tsx
│   │   │   │   │   ├── contact/page.tsx
│   │   │   │   │   ├── blog/
│   │   │   │   │   │   ├── page.tsx
│   │   │   │   │   │   └── [slug]/page.tsx
│   │   │   │   │   └── legal/
│   │   │   │   │       ├── privacy/page.tsx
│   │   │   │   │       └── terms/page.tsx
│   │   │   │   ├── admin/                    # admin shell (auth + UI)
│   │   │   │   │   ├── layout.tsx
│   │   │   │   │   ├── page.tsx
│   │   │   │   │   ├── projects/
│   │   │   │   │   ├── leads/
│   │   │   │   │   └── settings/
│   │   │   │   ├── not-found.tsx
│   │   │   │   └── error.tsx
│   │   │   ├── components/                   # (komponentlar — quyida)
│   │   │   ├── lib/
│   │   │   │   ├── api-client.ts             # axios instance → NestJS
│   │   │   │   ├── auth.ts
│   │   │   │   ├── utils.ts
│   │   │   │   ├── constants.ts
│   │   │   │   ├── seo.ts
│   │   │   │   └── validations/              # frontend zod schemalari
│   │   │   ├── hooks/
│   │   │   ├── store/                        # zustand
│   │   │   ├── styles/
│   │   │   ├── messages/                     # i18n JSON
│   │   │   │   ├── uz.json
│   │   │   │   ├── ru.json
│   │   │   │   └── en.json
│   │   │   └── middleware.ts                 # i18n routing
│   │   └── tests/
│   │
│   └── api/                              # ─── NESTJS (backend) ───
│       ├── nest-cli.json
│       ├── tsconfig.json
│       ├── tsconfig.build.json
│       ├── package.json
│       ├── prisma/
│       │   ├── schema.prisma
│       │   ├── migrations/
│       │   └── seed.ts
│       ├── src/
│       │   ├── main.ts                       # bootstrap (helmet, CORS, swagger)
│       │   ├── app.module.ts
│       │   ├── common/
│       │   │   ├── decorators/
│       │   │   │   ├── current-user.decorator.ts
│       │   │   │   ├── public.decorator.ts
│       │   │   │   └── roles.decorator.ts
│       │   │   ├── guards/
│       │   │   │   ├── jwt-auth.guard.ts
│       │   │   │   ├── admin.guard.ts
│       │   │   │   └── roles.guard.ts
│       │   │   ├── filters/
│       │   │   │   └── http-exception.filter.ts
│       │   │   ├── interceptors/
│       │   │   │   ├── logging.interceptor.ts
│       │   │   │   ├── transform.interceptor.ts
│       │   │   │   └── timeout.interceptor.ts
│       │   │   ├── pipes/
│       │   │   │   └── parse-cuid.pipe.ts
│       │   │   ├── dto/
│       │   │   │   ├── pagination.dto.ts
│       │   │   │   └── locale.dto.ts
│       │   │   └── types/
│       │   ├── config/
│       │   │   ├── configuration.ts
│       │   │   ├── validation.schema.ts      # Joi env validation
│       │   │   ├── database.config.ts
│       │   │   ├── jwt.config.ts
│       │   │   ├── openai.config.ts
│       │   │   └── throttler.config.ts
│       │   ├── prisma/
│       │   │   ├── prisma.module.ts
│       │   │   └── prisma.service.ts
│       │   ├── modules/
│       │   │   ├── auth/
│       │   │   │   ├── auth.module.ts
│       │   │   │   ├── auth.controller.ts
│       │   │   │   ├── auth.service.ts
│       │   │   │   ├── strategies/
│       │   │   │   │   ├── jwt.strategy.ts
│       │   │   │   │   └── local.strategy.ts
│       │   │   │   └── dto/
│       │   │   │       ├── login.dto.ts
│       │   │   │       └── refresh.dto.ts
│       │   │   ├── projects/
│       │   │   │   ├── projects.module.ts
│       │   │   │   ├── projects.controller.ts
│       │   │   │   ├── projects.service.ts
│       │   │   │   ├── projects.repository.ts
│       │   │   │   └── dto/
│       │   │   │       ├── create-project.dto.ts
│       │   │   │       ├── update-project.dto.ts
│       │   │   │       └── query-projects.dto.ts
│       │   │   ├── services/
│       │   │   ├── leads/
│       │   │   │   ├── leads.module.ts
│       │   │   │   ├── leads.controller.ts
│       │   │   │   ├── leads.service.ts
│       │   │   │   └── dto/
│       │   │   │       └── create-lead.dto.ts
│       │   │   ├── contact/
│       │   │   │   ├── contact.module.ts
│       │   │   │   ├── contact.controller.ts
│       │   │   │   ├── contact.service.ts
│       │   │   │   └── dto/
│       │   │   ├── chat/
│       │   │   │   ├── chat.module.ts
│       │   │   │   ├── chat.controller.ts
│       │   │   │   ├── chat.service.ts
│       │   │   │   ├── chat.gateway.ts       # WebSocket (Socket.io)
│       │   │   │   ├── rag.service.ts
│       │   │   │   └── dto/
│       │   │   │       └── chat-message.dto.ts
│       │   │   ├── blog/
│       │   │   ├── testimonials/
│       │   │   ├── faqs/
│       │   │   ├── uploads/
│       │   │   │   ├── uploads.module.ts
│       │   │   │   ├── uploads.controller.ts
│       │   │   │   └── uploads.service.ts    # R2 presigned URLs
│       │   │   ├── webhooks/
│       │   │   │   ├── webhooks.module.ts
│       │   │   │   └── telegram.controller.ts
│       │   │   ├── admin/
│       │   │   │   ├── admin.module.ts
│       │   │   │   ├── admin.controller.ts   # /admin/* endpointlar
│       │   │   │   └── analytics.service.ts
│       │   │   └── health/
│       │   │       ├── health.module.ts
│       │   │       └── health.controller.ts  # /health
│       │   ├── integrations/
│       │   │   ├── openai/
│       │   │   │   ├── openai.module.ts
│       │   │   │   └── openai.service.ts
│       │   │   ├── pinecone/
│       │   │   │   ├── pinecone.module.ts
│       │   │   │   └── pinecone.service.ts
│       │   │   ├── telegram/
│       │   │   │   ├── telegram.module.ts
│       │   │   │   └── telegram.service.ts
│       │   │   ├── email/
│       │   │   │   ├── email.module.ts
│       │   │   │   ├── email.service.ts      # Resend
│       │   │   │   └── templates/
│       │   │   ├── storage/
│       │   │   │   ├── storage.module.ts
│       │   │   │   └── r2.service.ts
│       │   │   └── redis/
│       │   │       ├── redis.module.ts
│       │   │       └── redis.service.ts
│       │   └── utils/
│       │       └── ...
│       └── test/
│           ├── unit/
│           ├── e2e/
│           └── fixtures/
│
├── packages/                             # ─── SHARED CODE ───
│   ├── types/                            # @tizimla/types
│   │   ├── package.json
│   │   └── src/
│   │       ├── project.ts                # Project, ProjectStatus
│   │       ├── service.ts
│   │       ├── lead.ts
│   │       ├── chat.ts
│   │       ├── api.ts                    # ApiResponse, ApiError
│   │       └── index.ts
│   ├── validations/                      # @tizimla/validations (Zod)
│   │   ├── package.json
│   │   └── src/
│   │       ├── contact.ts
│   │       ├── lead.ts
│   │       └── index.ts
│   ├── ui/                               # @tizimla/ui (ixtiyoriy — Button, Card)
│   ├── eslint-config/
│   └── tsconfig/
│
└── docs/
    ├── DESIGN_SYSTEM.md
    ├── API.md                            # NestJS endpoint contractlar
    ├── DEPLOYMENT.md
    └── DR.md                             # disaster recovery
```

**Eslatma:** `apps/web/src/app/api/*` Next.js API route'lari **YO'Q** — barcha API NestJS'da. Faqat ikkita istisno mumkin:
1. `apps/web/src/app/sitemap.ts` — sitemap generatsiya (Next built-in)
2. `apps/web/src/app/robots.ts` — robots (Next built-in)

`web` ilovasidagi `components/` papka tuzilishi (oldingicha):
│   ├── components/
│   │   ├── ui/                              # shadcn primitives
│   │   │   ├── button.tsx
│   │   │   ├── input.tsx
│   │   │   ├── textarea.tsx
│   │   │   ├── select.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── dropdown-menu.tsx
│   │   │   ├── accordion.tsx
│   │   │   ├── tabs.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── card.tsx
│   │   │   ├── avatar.tsx
│   │   │   ├── tooltip.tsx
│   │   │   ├── toast.tsx
│   │   │   └── skeleton.tsx
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── MobileMenu.tsx
│   │   │   └── LangSwitcher.tsx
│   │   ├── home/
│   │   │   ├── Hero.tsx
│   │   │   ├── WhoWeAre.tsx
│   │   │   ├── Services.tsx
│   │   │   ├── Projects.tsx
│   │   │   ├── Process.tsx
│   │   │   ├── TechStack.tsx
│   │   │   ├── Testimonials.tsx
│   │   │   ├── FAQ.tsx
│   │   │   ├── CTA.tsx
│   │   │   └── Stats.tsx
│   │   ├── projects/
│   │   │   ├── ProjectCard.tsx
│   │   │   ├── ProjectGrid.tsx
│   │   │   ├── ProjectDetail.tsx
│   │   │   └── ProjectFilter.tsx
│   │   ├── services/
│   │   │   ├── ServiceCard.tsx
│   │   │   └── ServiceGrid.tsx
│   │   ├── contact/
│   │   │   ├── ContactForm.tsx
│   │   │   └── ContactInfo.tsx
│   │   ├── chat/
│   │   │   ├── ChatWidget.tsx
│   │   │   ├── ChatWindow.tsx
│   │   │   ├── ChatMessage.tsx
│   │   │   ├── ChatInput.tsx
│   │   │   ├── QuickReplies.tsx
│   │   │   └── TypingIndicator.tsx
│   │   ├── shared/
│   │   │   ├── AnimatedText.tsx
│   │   │   ├── GradientOrb.tsx
│   │   │   ├── GridBackground.tsx
│   │   │   ├── Marquee.tsx
│   │   │   ├── Counter.tsx
│   │   │   ├── MagneticButton.tsx
│   │   │   ├── CustomCursor.tsx
│   │   │   ├── ScrollProgress.tsx
│   │   │   └── SectionEyebrow.tsx
│   │   └── icons/
│   │       └── *.tsx (custom SVG ikonlar)
│   ├── lib/
│   │   ├── prisma.ts
│   │   ├── openai.ts
│   │   ├── pinecone.ts
│   │   ├── telegram.ts
│   │   ├── email.ts
│   │   ├── ratelimit.ts
│   │   ├── utils.ts
│   │   ├── constants.ts
│   │   ├── seo.ts
│   │   └── validations/
│   │       ├── contact.ts
│   │       ├── lead.ts
│   │       └── project.ts
│   ├── hooks/
│   │   ├── useScrollProgress.ts
│   │   ├── useMousePosition.ts
│   │   ├── useMediaQuery.ts
│   │   ├── useChatStore.ts
│   │   ├── useLocale.ts
│   │   └── useInView.ts
│   ├── store/
│   │   ├── chatStore.ts
│   │   └── uiStore.ts
│   ├── styles/
│   │   ├── globals.css
│   │   └── animations.css
│   ├── types/
│   │   ├── project.ts
│   │   ├── service.ts
│   │   ├── lead.ts
│   │   └── chat.ts
│   ├── messages/                           # i18n tarjimalar
│   │   ├── uz.json
│   │   ├── ru.json
│   │   └── en.json
│   └── middleware.ts
├── tests/
│   ├── e2e/
│   ├── unit/
│   └── fixtures/
└── docs/
    ├── DESIGN_SYSTEM.md
    ├── API.md
    └── DEPLOYMENT.md
```

---

## 6. 🧱 KOMPONENTLAR KUTUBXONASI <a id="6-components"></a>

### 6.1 Button — to'liq variant'lar

**Props:**
```ts
type ButtonProps = {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline' | 'link' | 'destructive';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  loading?: boolean;
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
  magnetic?: boolean;   // magnetik hover effekt
}
```

**CSS (Primary):**
```css
.btn-primary {
  background: #00FF88;
  color: #000000;
  padding: 16px 32px;
  border-radius: 100px;
  font: 600 15px/1 Inter;
  letter-spacing: -0.01em;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
}
.btn-primary::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, #00FF88, #00D9FF);
  opacity: 0;
  transition: opacity 0.3s;
}
.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 40px rgba(0, 255, 136, 0.4);
}
.btn-primary:hover::before { opacity: 1; }
.btn-primary:active { transform: translateY(0) scale(0.98); }
.btn-primary:disabled { opacity: 0.5; pointer-events: none; }
```

**O'lchamlar:**
| Size | Padding | Font | Height |
|---|---|---|---|
| xs | 8px 14px | 13px | 32px |
| sm | 10px 18px | 14px | 38px |
| md | 14px 24px | 15px | 44px (default) |
| lg | 16px 32px | 16px | 52px |
| xl | 20px 40px | 17px | 60px |

### 6.2 Input

```css
.input {
  width: 100%;
  background: #161616;
  border: 1px solid #1F1F1F;
  border-radius: 12px;
  padding: 14px 18px;
  font: 400 15px Inter;
  color: #F5F5F5;
  transition: all 0.2s;
}
.input::placeholder { color: #666666; }
.input:hover { border-color: #2A2A2A; }
.input:focus {
  border-color: #00FF88;
  box-shadow: 0 0 0 4px rgba(0, 255, 136, 0.1);
  outline: none;
}
.input.error {
  border-color: #FF4757;
  box-shadow: 0 0 0 4px rgba(255, 71, 87, 0.1);
}
```

### 6.3 Card

```tsx
<Card variant="default | elevated | bordered | glow" hover={true|false}>
  {children}
</Card>
```

```css
.card {
  background: #161616;
  border: 1px solid #1F1F1F;
  border-radius: 24px;
  padding: 32px;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
}
.card[data-hover="true"]:hover {
  transform: translateY(-6px);
  border-color: rgba(0, 255, 136, 0.3);
  box-shadow: 0 20px 60px rgba(0, 255, 136, 0.1), 0 0 0 1px rgba(0, 255, 136, 0.3);
}
.card[data-hover="true"]::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, transparent, rgba(0, 255, 136, 0.05));
  opacity: 0;
  transition: opacity 0.4s;
  pointer-events: none;
}
.card[data-hover="true"]:hover::before { opacity: 1; }
```

### 6.4 Badge

| Variant | Stil |
|---|---|
| `success` | bg `rgba(0,255,136,0.1)`, border `rgba(0,255,136,0.2)`, text `#00FF88` |
| `info` | bg `rgba(0,217,255,0.1)`, text `#00D9FF` |
| `warning` | bg `rgba(255,184,0,0.1)`, text `#FFB800` |
| `error` | bg `rgba(255,71,87,0.1)`, text `#FF4757` |
| `neutral` | bg `#1F1F1F`, text `#A0A0A0` |

Padding: `6px 14px`, border-radius: `100px`, font: `500 12px`, letter-spacing: `0.5px`, uppercase.

### 6.5 SectionEyebrow

```tsx
<SectionEyebrow icon="🚀" color="green">
  LOYIHALAR
</SectionEyebrow>
```

```css
.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  background: rgba(0, 255, 136, 0.1);
  border: 1px solid rgba(0, 255, 136, 0.2);
  border-radius: 100px;
  font: 500 12px Inter;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: #00FF88;
}
```

### 6.6 GradientOrb (hero background)

```tsx
<GradientOrb
  color="#00FF88"
  size={600}
  blur={120}
  opacity={0.15}
  position={{ x: '20%', y: '30%' }}
  animationDelay={0}
/>
```

```css
.orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(120px);
  pointer-events: none;
  animation: orb-float 20s ease-in-out infinite;
}
@keyframes orb-float {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(30px, -30px) scale(1.1); }
  66% { transform: translate(-20px, 20px) scale(0.95); }
}
```

### 6.7 GridBackground

```css
.grid-bg {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(to right, rgba(255, 255, 255, 0.02) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255, 255, 255, 0.02) 1px, transparent 1px);
  background-size: 60px 60px;
  mask-image: radial-gradient(ellipse at center, black 0%, transparent 70%);
}
```

### 6.8 Marquee (cheksiz aylanuvchi)

```tsx
<Marquee direction="left" speed={30} pauseOnHover>
  {items.map(item => <TechBadge key={item} {...item} />)}
</Marquee>
```

### 6.9 Counter (animatsion raqam)

```tsx
<Counter from={0} to={50} suffix="+" duration={2} />
```

Texnika: `useInView` + Framer Motion's `useMotionValue` + `animate()`.

### 6.10 MagneticButton

```tsx
<MagneticButton strength={0.3}>
  {/* button content */}
</MagneticButton>
```

Logika:
- mouse harakatini eshitadi
- markazdan masofani hisoblaydi
- tugmani mouse tomon `translate` qiladi (max ±15px)
- Spring physics (Framer Motion `useSpring`)

---

## 7. 🗺 SAYT STRUKTURASI VA ROUTING <a id="7-routing"></a>

### 7.1 Sahifalar ro'yxati (to'liq)

| URL | Sahifa | Maqsad | Auth |
|---|---|---|---|
| `/` | Bosh sahifa | Asosiy konversiya | — |
| `/projects` | Loyihalar katalogi | Portfolio | — |
| `/projects/[slug]` | Loyiha detali | Tafsilot | — |
| `/services` | Xizmatlar | Xizmatlar ro'yxati | — |
| `/services/[slug]` | Xizmat detali | Aniq xizmat | — |
| `/about` | Biz haqimizda | Ishonch | — |
| `/contact` | Aloqa | Forma | — |
| `/blog` | Blog | SEO | — |
| `/blog/[slug]` | Maqola | Kontent | — |
| `/careers` | Vakansiyalar | HR | — |
| `/legal/privacy` | Maxfiylik | Huquqiy | — |
| `/legal/terms` | Shartlar | Huquqiy | — |
| `/legal/cookies` | Cookie | Huquqiy | — |
| `/404` | Topilmadi | Xato | — |
| `/admin` | Admin dashboard | Boshqaruv | ✅ |
| `/admin/projects` | Loyihalar CRUD | Boshqaruv | ✅ |
| `/admin/leads` | Lead'lar | CRM | ✅ |
| `/admin/settings` | Sozlamalar | Konfig | ✅ |

### 7.2 URL strukturasi (i18n)

```
tizimla.uz/             → UZ (default, locale prefix yo'q)
tizimla.uz/ru/          → RU
tizimla.uz/en/          → EN
tizimla.uz/projects/oshxonapro
tizimla.uz/ru/projects/oshxonapro
tizimla.uz/en/projects/oshxonapro
```

### 7.3 Header navigatsiyasi

**Desktop layout:**
```
[● Tizimla]      [Xizmatlar | Loyihalar | Jarayon | Blog]      [UZ|RU|EN] [Bog'lanish →]
```

**Spec:**
- Balandlik: `72px`
- Background: `rgba(10, 10, 10, 0.7)` + `backdrop-filter: blur(20px)`
- Border-bottom: `1px solid #1F1F1F`
- Z-index: `200`
- Scroll behavior: 100px+ da yana qoraroq, pastga scroll'da yashirin, yuqoriga scroll'da paydo bo'ladi

**Mobile menu:**
- Hamburger (24x24px ikon)
- Bosilganda — full-screen overlay (yuqoridan slide down)
- Tarkib: link'lar (katta, 32px), til switcher, social ikonlar, CTA tugma
- Close: X ikon yuqori o'ngda

### 7.4 Footer (to'liq)

```
┌─────────────────────────────────────────────────────────────┐
│  ● Tizimla                                                    │
│  Sistema yaratamiz,           XIZMATLAR    KOMPANIYA  ALOQA  │
│  muammolarni hal qilamiz.     - Oshxona    - About    Tel    │
│  [Lorem 2 line desc]          - Do'kon     - Projects Email  │
│                               - Maktab     - Blog     Manzil │
│  [IG][TG][YT][LI][TT]         - Mobil      - Careers  Hours  │
│                               - Web        - Press           │
│                               - ERP                          │
├─────────────────────────────────────────────────────────────┤
│  © 2026 Tizimla   |   Developed by Tizimla   |   Privacy    │
└─────────────────────────────────────────────────────────────┘
```

---

## 8. 🏠 BOSH SAHIFA — BO'LIM-BO'LIM <a id="8-homepage"></a>

### 8.1 [SECTION-01] Header (Sticky)

> Yuqorida 7.3-da batafsil.

### 8.2 [SECTION-02] Hero

**Layout:**
- Balandlik: `min(100vh, 900px)`
- Padding top: `120px` (header uchun)
- Padding bottom: `80px`

**Background qatlamlari (z-index past → yuqori):**
1. `#0A0A0A` — asosiy
2. Grid pattern (60x60px, opacity 0.02)
3. 3 ta gradient orb (yashil, ko'k, binafsha — blur 120px, opacity 0.15, slow rotate)
4. Cursor radial gradient (600px, mouse'ni kuzatadi, opacity 0.1)
5. Noise texture (subtle, opacity 0.03)

**Tarkib (vertikal, gap 32px):**

**1. Top tag (animation: fade-up 0.3s delay):**
```
┌───────────────────────────────────────┐
│ ● Yangi loyihalar qabul qilinmoqda    │
└───────────────────────────────────────┘
```
- `<SectionEyebrow>` komponenti, yashil

**2. Asosiy sarlavha (H1):**
```
Sistemalar yaratamiz.
Muammolarni hal qilamiz.
```
- Font: 800 weight, clamp(48px, 8vw, 120px)
- Letter-spacing: -3px
- "Muammolarni" — gradient (yashil → ko'k)
- Animation: word-by-word fade-up, stagger 80ms

**3. Subtitle:**
```
Tizimla — biznes va muassasalarni avtomatlashtirilgan
ekotizimga aylantiruvchi raqamli platforma.
```
- Font: 400 weight, 20px, color `#A0A0A0`
- Max-width: 600px
- Animation: fade-up 0.6s delay

**4. CTA tugmalar (gorizontal, gap 16px):**
- Primary: "Loyihalarimizni ko'rish →" (yashil, large)
- Secondary: "▶ Video tanishuv" (outline, large) — bosilganda modal'da video

**5. Sotsial proof (kichik, kulrang):**
```
🏆 50+ loyihalar  •  ⭐ 4.9/5 reyting  •  🚀 5 yil bozorda
```

**6. Typing animation (pastda):**
```
Biz tizim quramiz: [Oshxonalar...]
```
- Har 2.5 soniyada so'z almashinadi
- So'zlar: `Oshxonalar`, `Do'konlar`, `Maktablar`, `Bizneslar`, `Startaplar`
- Typewriter effect (har harf 50ms)

**7. Scroll indicator:**
```
Pastga ↓
```
- Markazda, pastda 40px
- Bouncing animation (1.5s loop)

**Hero pastida: STATS BAR**

Layout: 4 ustun, gap 0 (chiziqcha bilan ajratilgan)
Border-top: `1px solid #1F1F1F`
Padding: 48px top, 0 bottom
Margin-top: 96px

```
┌─────────┬─────────┬─────────┬─────────┐
│   50+   │   30+   │   5+    │  24/7   │
│ Loyiha  │ Mijoz   │ Yil     │ Yordam  │
└─────────┴─────────┴─────────┴─────────┘
```

- Raqamlar: 64px, weight 800, gradient
- Label: 14px, color `#A0A0A0`, uppercase
- Counter animation: scroll'da 0 dan ko'tariladi

---

### 8.3 [SECTION-03] "Biz kim?"

**Background:** `#0F0F0F`
**Padding:** 160px top/bottom (desktop), 80px (mobile)

**Section header (chap tomonda):**
```
🟢 BIZ HAQIMIZDA

Tizimla — bu nima?

Biz uchta yo'nalishda ishlaymiz va har birida
mukammallikka intilamiz.
```

**3 ta katta kartochka (grid 3 ustun, gap 24px):**

| # | Ikon | Sarlavha | Tavsif |
|---|---|---|---|
| 1 | 🏗 | Ekotizim quramiz | Sizning biznesingizning har bir jarayonini bir-biriga bog'langan, avtomatlashtirilgan ekotizimga aylantirib beramiz. |
| 2 | 🚀 | O'z loyihalarimiz | Bozordagi muammolarni hal qiluvchi mustaqil startaplar va platformalarni ishlab chiqamiz. |
| 3 | 🤝 | Uzoq muddatli hamkorlik | Loyihani topshirib qo'yib ketmaymiz. Doimiy yangilanish va qo'llab-quvvatlash. |

**Kartochka stili:**
- Background: `#161616`
- Border: 1px solid `#1F1F1F`
- Border-radius: 24px
- Padding: 40px
- Ikon: 56x56px (yashil gradient soft fon, rounded 16px)
- Sarlavha: H4
- Tavsif: 16px, color `#A0A0A0`
- Hover: translateY(-6px), border yashil, glow shadow

---

### 8.4 [SECTION-04] Xizmatlar

**Background:** `#0A0A0A`

**Section header (markazda):**
```
⚙️ XIZMATLAR

Sizning sohangiz uchun tizim

Har bir muassasa — alohida yondashuv.
```

**6 ta xizmat kartochkasi (grid 3x2, gap 16px):**

| # | Ikon | Nom | Tavsif | Tag'lar |
|---|---|---|---|---|
| 1 | 🍽 | Oshxona/Restoran tizimi | Buyurtma, ombor, kassa, menyu va hisobotlar — barchasi bitta tizimda | `POS` `Ombor` `Menyu` |
| 2 | 🛒 | Do'kon avtomatlashtirish | Kassa apparati, ombor boshqaruvi, sotuv tahlili va sodiqlik tizimi | `Kassa` `CRM` `Loyalty` |
| 3 | 🎓 | Ta'lim platformasi | O'quvchi, dars jadvali, davomat, baholash va ota-ona ilovasi | `LMS` `App` `Parent` |
| 4 | 📱 | Mobil ilovalar | iOS va Android uchun native yoki cross-platform ilovalar | `iOS` `Android` `Flutter` |
| 5 | 🌐 | Web saytlar | Landing, e-commerce, korporativ va portfolio saytlar | `Next.js` `SEO` |
| 6 | ⚙️ | Maxsus ERP/CRM | Sizning biznes jarayonlaringiz uchun maxsus tizim | `Custom` `API` |

**Kartochka spec:**
- Background: `#161616`
- Border: 1px solid `#1F1F1F`
- Border-radius: 24px
- Padding: 32px
- Min-height: 320px
- Ikon: 56x56px, yashil soft fon
- Sarlavha: H4 (22px, 700)
- Tavsif: 14px, `#A0A0A0`
- Tag'lar: `<Badge variant="neutral">`
- "Batafsil →" link: pastda, yashil rangda, hover'da `translateX(4px)`
- **Hover effekti:**
  - translateY(-4px)
  - Yuqorida 1px yashil gradient chiziq paydo bo'ladi (animation)
  - Background biroz yorqinroq

---

### 8.5 [SECTION-05] LOYIHALAR (eng muhim)

**Background:** `#0F0F0F`

**Section header (chapda + o'ngda CTA):**
```
🚀 LOYIHALAR                          [Barcha loyihalar →]

Biz yaratgan tizimlar

Har bir loyiha — alohida hikoya, alohida muammo va alohida yechim.
```

**Filter tab'lar (gorizontal):**
```
[ Barchasi ] [ Web ] [ Mobile ] [ Tizim ] [ Platform ] [ Startup ]
```
- Aktiv: yashil fon (`#00FF88`), qora matn
- Boshqalari: transparent, border `#1F1F1F`, hover yashil border
- Mobile: horizontal scroll

**Loyihalar grid (3 ustun desktop, 2 tablet, 1 mobile):**

**Loyiha kartochkasi spec:**

```
┌──────────────────────────────┐
│                              │
│   [Loyiha cover image]       │   ← 220px height
│                              │
├──────────────────────────────┤
│ ● FAOL LOYIHA                │   ← Status badge
│                              │
│ Loyiha nomi                  │   ← H3 (24px, 700)
│                              │
│ 2 qatorli loyiha tavsifi     │   ← 14px, #A0A0A0
│                              │
│ [React] [Node.js] [Postgres] │   ← Tech tag'lar
│                              │
│ Loyihani ko'rish →           │   ← Link (pastda, yashil)
└──────────────────────────────┘
```

- Border-radius: 28px (top), 24px (bottom)
- Padding: 0 (image) + 28px (content)
- Background: `#161616`
- Border: 1px solid `#1F1F1F`

**Hover:**
- translateY(-8px)
- Border yashil, glow shadow
- Image: scale 1.05 (smooth)

**Image fallback** (real screenshot yo'q bo'lsa):
- Gradient background (har xil tasodifiy yashil-ko'k kombinatsiya)
- Markazda katta emoji (96px)
- Loyiha nomi (oq, 48px, weight 700, padding 24px)

**Pastida CTA:**
- Markazda: `<Button size="lg">Barcha 50+ loyihalarni ko'rish →</Button>`

---

### 8.6 [SECTION-06] Jarayon

**Background:** `#0A0A0A`

**Section header (markazda):**
```
📋 JARAYON

Biz qanday ishlaymiz

5 qadamdan iborat aniq va shaffof jarayon.
```

**5 qadamli timeline (gorizontal desktop, vertikal mobile):**

| # | Bosqich | Tavsif | Vaqt | Ikon |
|---|---|---|---|---|
| 01 | Tahlil | Sizning muammoingiz va ehtiyojlaringizni chuqur o'rganamiz | 3-5 kun | 🔍 |
| 02 | Dizayn | UX/UI prototip yaratamiz va sizga taqdim etamiz | 7-14 kun | 🎨 |
| 03 | Ishlab chiqish | Kodlash, test va integratsiya bosqichi | 30-90 kun | ⚙️ |
| 04 | Joriy qilish | Launch, jamoangizni o'rgatish, hujjatlash | 7-14 kun | 🚀 |
| 05 | Qo'llab-quvvatlash | Doimiy yangilanish va texnik yordam | Doimiy | 🛡 |

**Step kartochka:**
```
┌────────────────┐
│ 01             │  ← Katta raqam (64px, gradient)
│                │
│ 🔍             │  ← Ikon (32px)
│                │
│ Tahlil         │  ← H4
│                │
│ Sizning...     │  ← 13px
│                │
│ [3-5 kun]      │  ← Badge
└────────────────┘
```

**Connecting line:** kartochkalar orasida ingichka gradient chiziq (1px, yashil → ko'k).

---

### 8.7 [SECTION-07] Texnologiyalar (Marquee)

**Background:** `#0F0F0F`
**Padding:** 80px vertikal

**Section header (kichik, markazda):**
```
💻 TEXNOLOGIYALAR

Biz ishlatadigan stack
```

**Marquee — 2 qator:**

Qator 1 (chapga, 30s):
```
React | Next.js | TypeScript | Node.js | Python | PostgreSQL | MongoDB | AWS
```

Qator 2 (o'ngga, 35s):
```
Flutter | Swift | Kotlin | Docker | Kubernetes | Redis | GraphQL | Tailwind
```

**Tech badge spec:**
- Background: `#161616`
- Border: 1px solid `#1F1F1F`
- Padding: 12px 24px
- Border-radius: 100px
- Tarkib: Logo (24px) + matn (15px, 600)
- Gap orasida: 24px
- Hover: pause animation, border yashil, lift

---

### 8.8 [SECTION-08] Testimonials

**Background:** `#0A0A0A`

**Section header (markazda):**
```
💬 MIJOZLAR FIKRI

Bizning ishimiz haqida
```

**Testimonial carousel:**
- 3 ta kartochka ko'rinadi desktop'da
- Auto-play 5s
- Drag-to-swipe
- Dots pastda (5 dot)
- Arrow tugmalar yon tomonda

**Testimonial kartochka:**
```
┌─────────────────────────────┐
│ ⭐⭐⭐⭐⭐                    │
│                             │
│ "                           │  ← Katta tirnoq (48px, gradient)
│                             │
│ "Tizimla bizning oshxonamizni│  ← 18px italic
│ butunlay o'zgartirdi..."    │
│                             │
│ ─────────────────           │
│ 👤 Sardor Karimov           │  ← Avatar 56x56 + ism
│    Restoran egasi           │  ← lavozim (#A0A0A0)
│    Toshkent Plov            │
└─────────────────────────────┘
```

**3 ta namuna testimonial (kontent bo'limida).**

---

### 8.9 [SECTION-09] FAQ

**Background:** `#0F0F0F`

**Layout: 2 ustun**
- Chap: section header (sticky)
- O'ng: accordion

**Section header (chap):**
```
❓ SAVOL-JAVOB

Tez-tez beriladigan
savollar

Javobini topa olmagan bo'lsangiz,
chat orqali so'rang.
```

**8 ta savol (Radix Accordion):**

1. **Qancha vaqt ichida loyiha tayyor bo'ladi?**
   > Loyihaning murakkabligiga qarab 1 oydan 6 oygacha. MVP — 4-8 hafta. To'liq tizim — 3-6 oy.

2. **Loyiha narxi qancha?**
   > Landing sayt — $500 dan. Web ilova — $3,000 dan. Mobil ilova — $5,000 dan. Maxsus tizim — $10,000 dan boshlanadi. Aniq narx tafsilotlarga bog'liq.

3. **Qaysi to'lov turlarini qabul qilasiz?**
   > Naqd (UZS), karta (Visa/Mastercard/Humo), bank o'tkazmasi, kripto (USDT). Bosqichli to'lov ham mumkin (30% / 40% / 30%).

4. **Loyihadan keyin texnik yordam qanday?**
   > 3 oy bepul yordam (bug-fix). Keyin — oylik abonement (5-15% loyiha narxidan).

5. **Manba kodi (source code) menga beriladi?**
   > Ha, albatta. To'liq to'lov amalga oshirilgandan keyin barcha kodlar va hujjatlar siznikidir.

6. **NDA (maxfiylik shartnomasi) imzolaysizmi?**
   > Ha, har bir loyihada NDA imzolaymiz. Sizning ma'lumotlaringiz hech qachon uchinchi tomonga oshkor etilmaydi.

7. **Qaysi platformalarda ishlay olasiz?**
   > Web (React, Next.js, Vue), Mobile (Flutter, React Native, native iOS/Android), Backend (Node.js, Python, Go), Database (PostgreSQL, MongoDB, Redis).

8. **Boshqa shaharlarda ham xizmat ko'rsatasizmi?**
   > Ha. Toshkentdan tashqari Samarqand, Buxoro, Andijon va boshqa shaharlardagi mijozlar bilan ham ishlaymiz. Hammasi onlayn.

**Accordion stil:**
- Border-bottom: 1px solid `#1F1F1F`
- Padding: 24px 0
- Savol: 18px, 600
- "+" / "−" ikon o'ngda (24px, rotate 45deg animation)
- Javob: 16px, `#A0A0A0`, padding-top 16px
- Smooth height transition (300ms ease-out)

---

### 8.10 [SECTION-10] CTA Bloki

**Layout:** markazda, max-width 1000px, padding bo'limi 80px top/bottom

**Kontainer:**
```css
.cta-block {
  background: linear-gradient(135deg, #161616 0%, #0F0F0F 100%);
  border: 1px solid #1F1F1F;
  border-radius: 32px;
  padding: 80px 48px;
  position: relative;
  overflow: hidden;
}
.cta-block::before {
  content: '';
  position: absolute;
  inset: -50%;
  background: conic-gradient(from 0deg, transparent, rgba(0, 255, 136, 0.15), transparent);
  animation: rotate 20s linear infinite;
}
```

**Tarkib (markazda):**
```
🚀 KEYINGI QADAM

Sizning loyihangiz
keyingisi bo'lsinmi?

Bepul konsultatsiya oling. Loyihangizni
30 daqiqada muhokama qilamiz.

[📅 Konsultatsiya rejalashtirish]  [💬 Telegram'da yozish]

📞 +998 90 123 45 67  •  ✉️ hello@tizimla.uz
```

---

### 8.11 [SECTION-11] Footer

> 7.4-bo'limda batafsil.

**Ijtimoiy tarmoq ikonlari:**
| Tarmoq | Link | Brand color |
|---|---|---|
| Instagram | `@tizimla.uz` | Pink gradient hover |
| Telegram | `t.me/tizimla` | `#0088CC` hover |
| YouTube | `@tizimla` | `#FF0000` hover |
| LinkedIn | `company/tizimla` | `#0A66C2` hover |
| TikTok | `@tizimla.uz` | white/cyan hover |

**Maxsus stil:** "Developed by Tizimla" — neon yashil rangda, alohida ko'rinadigan (link).

---

## 9. 📄 ICHKI SAHIFALAR <a id="9-inner-pages"></a>

### 9.1 `/projects` — Loyihalar katalogi

**Hero (50vh):**
- H1: "Bizning loyihalar"
- Sub: "50+ loyiha, har biri o'ziga xos hikoya"

**Filter va sort paneli (sticky top, blur background):**
```
[Barchasi ▼] [Kategoriya ▼] [Tech ▼]    [🔍 Loyiha qidirish...]    [Yangi ▼]
```

**Grid:** 3 ustun desktop, masonry layout
**Pagination:** infinite scroll (Intersection Observer)

### 9.2 `/projects/[slug]` — Loyiha detali

**Layout:**

```
[Breadcrumb: Bosh sahifa / Loyihalar / Loyiha nomi]

[Status Badge] [Yil 2025]

# Loyiha nomi (H1 72px)

[Kategoriya] [Davomiyligi] [Texnologiyalar soni]

[──── Cover image (full-width, 60vh, parallax) ────]

┌─────────────┬───────────────┬──────────────┬──────────────┐
│ MIJOZ       │ SANA          │ DAVOMIYLIGI  │ TECH STACK   │
│ Toshkent Plov│ 2025 May     │ 3 oy         │ 8 ta tech    │
└─────────────┴───────────────┴──────────────┴──────────────┘

## Muammo
[Markdown content, max-width 800px]

## Yechim
[Markdown content + ko'mtirilgan code/diagram]

## Jarayon (timeline)
[5 step grid]

## Natijalar
┌──────┬──────┬──────┐
│ +40% │ -60% │ 24/7 │   ← Statistika kartochkalari
│ Sotuv│ Xato │ Yordam│
└──────┴──────┴──────┘

## Vizual galereya
[Lightbox grid yoki carousel]

## Texnik tafsilotlar
[Stack badge'lar, arxitektura diagrammasi]

## Mijoz fikri
[Katta testimonial blok]

─────────────────────────────────

[← Oldingi loyiha]    [Keyingi loyiha →]

[CTA: Sizga ham shunday narsa kerakmi?]
```

### 9.3 `/services` — Xizmatlar

Har xizmat alohida bo'limda:
- Katta sarlavha + tavsif
- Xususiyatlar ro'yxati (icon + matn, 3 ustun)
- Misol portfolio (2-3 loyiha thumbnail)
- "Buyurtma berish →" CTA

### 9.4 `/about` — Biz haqimizda

**Bo'limlar:**

1. **Hero:** "Biz tizimga ishonamiz" (manifest tipidagi)
2. **Hikoyamiz:** vertikal timeline (2020 → 2026)
3. **Qadriyatlar:** 4 ta kartochka
4. **Jamoa:** a'zolar grid (foto + ism + lavozim + LinkedIn)
5. **Statistika**
6. **CTA**

### 9.5 `/contact` — Aloqa

**Layout: 2 ustun (60/40 split)**

**Chap (forma):**
```
H1: Aloqaga chiqing

Ism va familiya *           [_________________________]
Email *                     [_________________________]
Telefon *                   [+998 ______________________]
Kompaniya                   [_________________________]
Loyiha turi *               [▼ Tanlang...]
                            - Web sayt
                            - Mobil ilova
                            - ERP/CRM
                            - Oshxona tizimi
                            - Do'kon tizimi
                            - Maktab platformasi
                            - Boshqa

Byudjet *                   ○ <$1,000
                            ○ $1,000 – $5,000
                            ○ $5,000 – $10,000
                            ○ $10,000+
                            ○ Bilmayman

Loyiha haqida xabar *       [_________________________]
                            [                         ]
                            [                         ]

Fayl yuklash (ixtiyoriy)    [📎 Tanlash...]

[✓] Maxfiylik siyosatiga roziman
[Captcha widget]

[       Yuborish       ]
```

**O'ng (info):**
```
📍 Toshkent shahri, Mirzo Ulug'bek tumani

📞 +998 90 123 45 67  (clickable)
✉️ hello@tizimla.uz   (clickable)

🕐 Du-Ju: 09:00 – 18:00
   Shanba: 10:00 – 14:00
   Yakshanba: Dam olish

─────────────────────────

🌐 Ijtimoiy tarmoqlar:
[IG] [TG] [YT] [LI] [TT]

─────────────────────────

[Yandex xarita iframe, 400px height]
```

**Form validation (Zod):**
```ts
const contactSchema = z.object({
  name: z.string().min(2, 'Ism kamida 2 belgi').max(50),
  email: z.string().email('Yaroqsiz email'),
  phone: z.string().regex(/^\+998\d{9}$/, 'Format: +998XXXXXXXXX'),
  company: z.string().optional(),
  projectType: z.enum([...]),
  budget: z.enum([...]),
  message: z.string().min(20, 'Kamida 20 belgi').max(2000),
  file: z.instanceof(File).optional(),
  consent: z.literal(true, { errorMap: () => ({ message: 'Roziligingiz kerak' }) })
});
```

---

## 10. 🤖 AI CHAT-BOT TO'LIQ SPEC <a id="10-chatbot"></a>

### 10.1 Vizual: Suzuvchi tugma (FAB)

**Pozitsiya:** `position: fixed; bottom: 24px; right: 24px;`

**Spec:**
```css
.chat-fab {
  width: 64px; height: 64px;
  border-radius: 50%;
  background: linear-gradient(135deg, #00FF88, #00D9FF);
  box-shadow: 0 8px 32px rgba(0, 255, 136, 0.4);
  display: flex; align-items: center; justify-content: center;
  cursor: pointer;
  z-index: 900;
  animation: chat-pulse 3s ease-in-out infinite;
}
@keyframes chat-pulse {
  0%, 100% { box-shadow: 0 8px 32px rgba(0, 255, 136, 0.4); }
  50% { box-shadow: 0 8px 48px rgba(0, 255, 136, 0.6); }
}
.chat-fab:hover { transform: scale(1.1); }
.chat-fab:active { transform: scale(0.95); }

.chat-fab .icon { width: 28px; height: 28px; color: #000; }

.chat-fab .badge {
  position: absolute;
  top: -4px; right: -4px;
  width: 16px; height: 16px;
  background: #FF4757;
  border-radius: 50%;
  border: 2px solid #0A0A0A;
}
```

### 10.2 Chat oynasi

**Desktop:** `400px × 600px`, bottom-right
**Mobile:** full-screen

**Tuzilishi:**
```
┌──────────────────────────────────┐
│ ● Tizim AI            [─] [×]    │  ← Header (gradient)
│   Online                         │
├──────────────────────────────────┤
│                                  │
│ 🤖 Salom! Men Tizim AI...        │  ← Bot xabari (chap)
│                                  │
│         Loyiha narxlari? 👤      │  ← User xabari (o'ng)
│                                  │
│ 🤖 Loyiha turiga bog'liq...      │
│                                  │
│ [🚀 Loyihalar] [💰 Narxlar]      │  ← Quick replies
│ [⏱ Vaqt] [👨‍💼 Bog'lanish]       │
│                                  │
│                                  │
│ • • •  (typing indicator)        │
│                                  │
├──────────────────────────────────┤
│ 📎 [Xabar yozing...]      [Send] │  ← Input
├──────────────────────────────────┤
│      Powered by Tizimla AI       │
└──────────────────────────────────┘
```

**Stil:**
```css
.chat-window {
  position: fixed;
  bottom: 100px; right: 24px;
  width: 400px; height: 600px;
  background: #0F0F0F;
  border: 1px solid #1F1F1F;
  border-radius: 24px;
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.7);
  display: flex; flex-direction: column;
  z-index: 900;
  overflow: hidden;
}

.chat-header {
  background: linear-gradient(135deg, #00FF88, #00D9FF);
  padding: 20px 24px;
  color: #000;
  display: flex; align-items: center; justify-content: space-between;
}

.chat-message-bot {
  background: #161616;
  color: #F5F5F5;
  border-radius: 16px 16px 16px 4px;
  padding: 12px 16px;
  max-width: 75%;
  font: 400 14px Inter;
  line-height: 1.5;
}

.chat-message-user {
  background: linear-gradient(135deg, #00FF88, #00D9FF);
  color: #000;
  border-radius: 16px 16px 4px 16px;
  padding: 12px 16px;
  max-width: 75%;
  margin-left: auto;
}
```

### 10.3 Bot xatti-harakati

**Birinchi ochilganda:**

1. Typing indicator (1s)
2. Bot xabari:
   > "Assalomu alaykum! 👋 Men **Tizim AI** — Tizimla'ning sun'iy intellekt yordamchisiman. Sizga qanday yordam beraman?"
3. Quick replies:
   - 🚀 Loyihalaringiz haqida
   - 💰 Narxlar qancha?
   - ⏱ Qancha vaqt ketadi?
   - 👨‍💼 Mutaxassis bilan bog'lanish

**30 soniya passive (sahifa darajasida):**
- Auto-open chat
- Xabar: "Yordam kerakmi? Men bu yerdaman 🤖"
- Faqat 1 marta (cookie tekshiriladi)

**Lead capture flow:**
3-5 xabardan keyin yoki murakkab savol bo'lganda:
1. "Sizga aniq javob berishim uchun bir-ikki ma'lumot kerak."
2. Ism so'raydi → saqlaydi
3. Telefon yoki Telegram so'raydi → saqlaydi
4. "Rahmat! Menejerimiz 15 daqiqa ichida bog'lanadi. ✅"
5. Backend: Telegram bot orqali menejerga xabar + DB ga `Lead` saqlash

### 10.4 Bot bilim bazasi (RAG)

**Manba (embeddings'ga aylantirib Pinecone'ga yuklanadi):**

1. **Kompaniya haqida (~500 so'z):**
   - Tarix, missiya, qadriyatlar
   - Jamoa, ekspertiza, sertifikatlar
   - Manzil, ish vaqti, aloqa

2. **Xizmatlar (har biri uchun ~300 so'z):**
   - To'liq tavsif
   - Kim uchun mos
   - Texnologiyalar
   - Narx diapazoni
   - Davomiyligi
   - Portfolio misollar

3. **Loyihalar (har biri uchun ~200 so'z):**
   - Mijoz, sana
   - Muammo va yechim
   - Tech stack
   - Natijalar

4. **FAQ (50+ savol-javob)**

5. **Jarayon va shartlar:**
   - 5 qadamli jarayon
   - To'lov shartlari
   - NDA, source code policy
   - Texnik yordam shartlari

### 10.5 System prompt (Claude/GPT-4 uchun)

```
Sen "Tizim AI" — Tizimla kompaniyasining rasmiy AI yordamchisisan.

ROLING:
- Mijozlarga Tizimla xizmatlari haqida ma'lumot ber
- Savollariga aniq, qisqa, professional javob ber
- Mijozni hamkorlikka jalb qil (lead capture)

QOIDALAR:
1. Faqat mijoz qaysi tilda yozsa, o'sha tilda javob ber (UZ/RU/EN auto-detect)
2. Hurmatli, professional, do'stona ohangda gapir
3. Qisqa va aniq javob ber (maks 3 paragraf)
4. Faqat Tizimla haqida gaplash. Boshqa mavzu — "Bu mening ekspertizamga kirmaydi" deb yo'naltir
5. Narx so'ralganda — diapazon ayt, "aniq narx loyiha tafsilotlariga bog'liq" deb qo'sh
6. 3-4 xabardan keyin — mijozdan kontakt so'ra (ism + telefon)
7. Yolg'on ma'lumot berma. Bilmasa: "Bu savolga aniq javob bera olmayman, menejerimiz tushuntiradi"
8. Har xabarda 1-2 emoji ishlat, lekin haddan oshma
9. Mijoz kontakt qoldirsa — javobga `[LEAD_CAPTURED: name="...", phone="...", interest="..."]` tegini qo'sh
10. Hech qachon: "eng yaxshi", "100% kafolat", "raqam bir" so'zlarini ishlatma

KONTEKST (RAG natijalari):
{retrieved_chunks}

SUHBAT TARIXI:
{conversation_history}

MIJOZ XABARI:
{user_message}
```

### 10.6 Texnik amalga oshirish

**Frontend:**
```tsx
// src/hooks/useChatStore.ts (Zustand)
type ChatStore = {
  isOpen: boolean;
  messages: Message[];
  sessionId: string;
  isTyping: boolean;
  lead: Partial<Lead> | null;

  toggle: () => void;
  sendMessage: (content: string) => Promise<void>;
  setLead: (data: Partial<Lead>) => void;
};
```

**Backend `/api/chat`:**
```ts
export async function POST(req: Request) {
  const { messages, sessionId, locale } = await req.json();

  // 1. Rate limit
  await ratelimit.check(req.headers.get('x-forwarded-for'));

  // 2. RAG: query Pinecone with last user message
  const embedding = await openai.embeddings.create({
    model: 'text-embedding-3-small',
    input: messages[messages.length - 1].content,
  });
  const context = await pinecone.query({ vector: embedding, topK: 5 });

  // 3. Stream response
  const stream = await openai.chat.completions.create({
    model: 'gpt-4-turbo',
    messages: [
      { role: 'system', content: buildSystemPrompt(context, locale) },
      ...messages,
    ],
    stream: true,
  });

  // 4. Save session
  await prisma.chatSession.upsert({...});

  // 5. Check for LEAD_CAPTURED tag, save to DB + send Telegram
  // ...

  return new StreamingTextResponse(stream);
}
```

---

## 11. ✨ ANIMATSIYALAR — TIMING & EASING <a id="11-animations"></a>

### 11.1 Easing curves

```css
--ease-out-quart: cubic-bezier(0.25, 1, 0.5, 1);
--ease-out-expo:  cubic-bezier(0.19, 1, 0.22, 1);
--ease-in-out:    cubic-bezier(0.4, 0, 0.2, 1);
--ease-spring:    cubic-bezier(0.34, 1.56, 0.64, 1);
--ease-bounce:    cubic-bezier(0.68, -0.55, 0.265, 1.55);
```

### 11.2 Duration tokens

```css
--duration-instant: 100ms;
--duration-fast:    200ms;
--duration-normal:  300ms;
--duration-slow:    500ms;
--duration-slower:  800ms;
--duration-slowest: 1200ms;
```

### 11.3 Sahifa yuklash sekvensi

| Element | Delay | Duration | Easing | Effect |
|---|---|---|---|---|
| Logo | 0ms | 300ms | ease-out | fade-in |
| Header nav | 100ms | 400ms | ease-out | slide-down |
| Hero tag | 300ms | 400ms | ease-out-quart | fade-up |
| Hero H1 (word-by-word) | 400ms + stagger 80ms | 600ms | ease-out-expo | fade-up |
| Hero subtitle | 1000ms | 500ms | ease-out | fade-up |
| Hero CTAs | 1200ms | 400ms | ease-spring | fade-up |
| Stats bar | 1500ms | 500ms | ease-out | fade-up |

### 11.4 Scroll animatsiyalari (Framer Motion + Intersection Observer)

**Default (fade-up):**
```tsx
const fadeUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.25, 1, 0.5, 1] }
};
```

**Stagger children:**
```tsx
const container = {
  initial: {},
  animate: { transition: { staggerChildren: 0.1 } }
};
```

**Parallax:**
- Hero background: `y: scrollY * -0.5`
- Loyiha kartochkalari: `y: scrollY * 0.1`

**Smooth scroll (Lenis):**
```ts
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
});
```

### 11.5 Hover animatsiyalari

**Card:**
```css
transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
hover: { transform: translateY(-6px); box-shadow: var(--shadow-card-hover); }
```

**Button (primary):**
```css
hover: { transform: translateY(-2px); box-shadow: 0 10px 40px rgba(0,255,136,0.3); }
```

**MagneticButton:**
- Mouse 100px masofada hisoblanadi
- translation: `(mouseX - centerX) * 0.3`
- Spring physics (stiffness 200, damping 20)

### 11.6 Microinteractions

| Element | Effekt |
|---|---|
| Form input focus | border glow (200ms) |
| Toggle switch | smooth slide (250ms) |
| Tab switch | underline glide (300ms) |
| Accordion | height transition (300ms ease-out) |
| Modal | scale(0.95 → 1) + fade (300ms) |
| Toast | slide-in from top (400ms ease-spring) |
| Custom cursor | follow with 0.15s lag |

### 11.7 Loading states

- **Skeleton screens** — kontent yuklanayotganda
- **Image blur-up** (next/image)
- **Route transition:** 200ms fade between pages
- **Form submitting:** button → spinner + "Yuborilmoqda..."

---

## 12. 🌐 KO'P TILLILIK (i18n) <a id="12-i18n"></a>

### 12.1 Konfiguratsiya (next-intl)

```ts
// src/i18n.ts
export const locales = ['uz', 'ru', 'en'] as const;
export const defaultLocale = 'uz';
```

### 12.2 Middleware

```ts
// src/middleware.ts
import createMiddleware from 'next-intl/middleware';

export default createMiddleware({
  locales: ['uz', 'ru', 'en'],
  defaultLocale: 'uz',
  localePrefix: 'as-needed', // tizimla.uz/ (UZ), tizimla.uz/ru/ (RU)
});
```

### 12.3 Tarjima JSON misol (`messages/uz.json`)

```json
{
  "nav": {
    "services": "Xizmatlar",
    "projects": "Loyihalar",
    "process": "Jarayon",
    "blog": "Blog",
    "contact": "Aloqa",
    "cta": "Bog'lanish"
  },
  "hero": {
    "tag": "Yangi loyihalar qabul qilinmoqda",
    "title": "Sistemalar yaratamiz.",
    "title_highlight": "Muammolarni hal qilamiz.",
    "subtitle": "Tizimla — biznes va muassasalarni avtomatlashtirilgan ekotizimga aylantiruvchi raqamli platforma.",
    "cta_primary": "Loyihalarimizni ko'rish",
    "cta_secondary": "Video tanishuv",
    "typing_prefix": "Biz tizim quramiz:",
    "typing_words": ["Oshxonalar", "Do'konlar", "Maktablar", "Bizneslar", "Startaplar"],
    "stats": {
      "projects": "Tugatilgan loyihalar",
      "clients": "Faol mijozlar",
      "years": "Yillik tajriba",
      "support": "Qo'llab-quvvatlash"
    }
  },
  "services": {
    "eyebrow": "XIZMATLAR",
    "title": "Sizning sohangiz uchun tizim",
    "subtitle": "Har bir muassasa — alohida yondashuv.",
    "items": {
      "restaurant": {
        "title": "Oshxona/Restoran tizimi",
        "description": "Buyurtma, ombor, kassa, menyu va hisobotlar — barchasi bitta tizimda"
      },
      "shop": { "title": "Do'kon avtomatlashtirish", "description": "..." },
      "school": { "title": "Ta'lim platformasi", "description": "..." },
      "mobile": { "title": "Mobil ilovalar", "description": "..." },
      "web": { "title": "Web saytlar", "description": "..." },
      "erp": { "title": "Maxsus ERP/CRM", "description": "..." }
    }
  },
  "chat": {
    "greeting": "Assalomu alaykum! 👋 Men Tizim AI...",
    "placeholder": "Xabar yozing...",
    "quick_replies": {
      "projects": "Loyihalaringiz haqida",
      "pricing": "Narxlar qancha?",
      "timeline": "Qancha vaqt ketadi?",
      "contact": "Mutaxassis bilan bog'lanish"
    }
  }
}
```

### 12.4 LangSwitcher komponent

```tsx
<div className="lang-switcher">
  {locales.map(loc => (
    <button
      key={loc}
      className={cn("lang-btn", { active: locale === loc })}
      onClick={() => changeLocale(loc)}
    >
      {loc.toUpperCase()}
    </button>
  ))}
</div>
```

```css
.lang-switcher {
  display: flex;
  background: #161616;
  border: 1px solid #1F1F1F;
  border-radius: 100px;
  padding: 4px;
}
.lang-btn {
  padding: 6px 14px;
  border-radius: 100px;
  font: 500 13px Inter;
  color: #A0A0A0;
  transition: all 0.2s;
}
.lang-btn.active {
  background: #00FF88;
  color: #000;
}
```

### 12.5 hreflang

```tsx
<head>
  <link rel="alternate" hrefLang="uz" href="https://tizimla.uz/" />
  <link rel="alternate" hrefLang="ru" href="https://tizimla.uz/ru/" />
  <link rel="alternate" hrefLang="en" href="https://tizimla.uz/en/" />
  <link rel="alternate" hrefLang="x-default" href="https://tizimla.uz/" />
</head>
```

---

## 13. 🔐 ADMIN PANEL <a id="13-admin"></a>

### 13.1 Auth: Clerk yoki Supabase Auth

- Email/password + Google OAuth
- 2FA majburiy
- Role-based access (admin, editor)

### 13.2 Sahifalar

| URL | Funksiya |
|---|---|
| `/admin` | Dashboard (stats + recent leads) |
| `/admin/projects` | Loyihalar CRUD |
| `/admin/projects/new` | Yangi loyiha |
| `/admin/projects/[id]/edit` | Tahrirlash |
| `/admin/services` | Xizmatlar CRUD |
| `/admin/blog` | Blog post'lar |
| `/admin/leads` | Lead'lar (CRM-lite) |
| `/admin/chat-history` | Chat session'lar |
| `/admin/analytics` | Statistika |
| `/admin/settings` | Sayt sozlamalari |
| `/admin/users` | Foydalanuvchilar (super admin) |

### 13.3 Dashboard widgets

- **Stats kartochkalari** (4 ta): bugungi tashriflar, lead'lar, chat sessiyalari, konversiya %
- **Grafik:** tashriflar 30 kun (Recharts area chart)
- **Recent leads jadval** (5 ta oxirgi)
- **Top projects** (eng ko'p ko'rilgan)

### 13.4 Project editor

**Bo'limlar:**
1. Asosiy ma'lumot (sarlavha 3 tilda, slug, kategoriya, status)
2. Kontent (3 tilda Markdown editor — Tiptap yoki MDX)
3. Rasmlar (Cloudflare R2'ga yuklash, drag-to-reorder)
4. Meta (mijoz, sana, davomiyligi, tech stack)
5. SEO (meta title/description, OG image)
6. Status (draft/published, featured)

---

## 14. 🗄 BACKEND, DB SCHEMA, API <a id="14-backend"></a>

### 14.1 Prisma schema (to'liq)

```prisma
generator client { provider = "prisma-client-js" }
datasource db { provider = "postgresql"; url = env("DATABASE_URL") }

model Project {
  id              String        @id @default(cuid())
  slug            String        @unique
  title_uz        String
  title_ru        String
  title_en        String
  description_uz  String
  description_ru  String
  description_en  String
  content_uz      String        @db.Text
  content_ru      String        @db.Text
  content_en      String        @db.Text
  category        String
  status          ProjectStatus @default(ACTIVE)
  cover           String
  images          String[]
  techStack       String[]
  client          String?
  duration        String?
  year            Int
  featured        Boolean       @default(false)
  published       Boolean       @default(false)
  metaTitle       String?
  metaDescription String?
  ogImage         String?
  viewCount       Int           @default(0)
  createdAt       DateTime      @default(now())
  updatedAt       DateTime      @updatedAt

  @@index([status, published])
  @@index([category])
}

model Service {
  id              String   @id @default(cuid())
  slug            String   @unique
  icon            String
  title_uz        String
  title_ru        String
  title_en        String
  description_uz  String
  description_ru  String
  description_en  String
  content_uz      String   @db.Text
  content_ru      String   @db.Text
  content_en      String   @db.Text
  features        Json
  priceFrom       Int?
  order           Int      @default(0)
  published       Boolean  @default(true)
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
}

model Lead {
  id            String     @id @default(cuid())
  name          String
  email         String?
  phone         String
  company       String?
  projectType   String?
  budget        String?
  message       String     @db.Text
  source        LeadSource
  status        LeadStatus @default(NEW)
  notes         String?    @db.Text
  attachmentUrl String?
  utm_source    String?
  utm_medium    String?
  utm_campaign  String?
  ipAddress     String?
  userAgent     String?
  createdAt     DateTime   @default(now())
  updatedAt     DateTime   @updatedAt

  @@index([status])
  @@index([createdAt])
}

model BlogPost {
  id              String   @id @default(cuid())
  slug            String   @unique
  title_uz        String
  title_ru        String
  title_en        String
  excerpt_uz      String
  excerpt_ru      String
  excerpt_en      String
  content_uz      String   @db.Text
  content_ru      String   @db.Text
  content_en      String   @db.Text
  cover           String
  category        String
  tags            String[]
  author          String
  readingTime     Int
  published       Boolean  @default(false)
  publishedAt     DateTime?
  viewCount       Int      @default(0)
  metaTitle       String?
  metaDescription String?
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
}

model ChatSession {
  id         String   @id @default(cuid())
  sessionId  String   @unique
  messages   Json
  leadId     String?
  lead       Lead?    @relation(fields: [leadId], references: [id])
  locale     String
  ipAddress  String?
  createdAt  DateTime @default(now())
  updatedAt  DateTime @updatedAt
}

model Testimonial {
  id           String   @id @default(cuid())
  name         String
  position     String
  company      String
  content_uz   String
  content_ru   String
  content_en   String
  rating       Int      @default(5)
  avatar       String?
  companyLogo  String?
  published    Boolean  @default(true)
  order        Int      @default(0)
  createdAt    DateTime @default(now())
}

model FAQ {
  id           String   @id @default(cuid())
  question_uz  String
  question_ru  String
  question_en  String
  answer_uz    String   @db.Text
  answer_ru    String   @db.Text
  answer_en    String   @db.Text
  category     String?
  order        Int      @default(0)
  published    Boolean  @default(true)
  createdAt    DateTime @default(now())
}

enum ProjectStatus { ACTIVE COMPLETED ARCHIVED }
enum LeadSource { CONTACT_FORM CHAT BOT FOOTER OTHER }
enum LeadStatus { NEW IN_PROGRESS CLOSED_WON CLOSED_LOST }
```

### 14.2 NestJS bootstrap (main.ts)

```ts
// apps/api/src/main.ts
import { NestFactory } from '@nestjs/core';
import { ValidationPipe, VersioningType } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { WinstonModule } from 'nest-winston';
import helmet from 'helmet';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { LoggingInterceptor } from './common/interceptors/logging.interceptor';
import { TransformInterceptor } from './common/interceptors/transform.interceptor';
import { winstonConfig } from './config/logger.config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: WinstonModule.createLogger(winstonConfig),
    bufferLogs: true,
  });

  // Security
  app.use(helmet({ contentSecurityPolicy: false }));
  app.use(compression());
  app.use(cookieParser());

  // CORS — faqat web va admin originlardan
  app.enableCors({
    origin: [
      'https://tizimla.uz',
      'https://www.tizimla.uz',
      'https://staging.tizimla.uz',
      'http://localhost:3000',
    ],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  });

  // API prefix + versioning
  app.setGlobalPrefix('v1');
  app.enableVersioning({ type: VersioningType.URI });

  // Global pipes (validation)
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
    transformOptions: { enableImplicitConversion: true },
  }));

  // Global filters + interceptors
  app.useGlobalFilters(new HttpExceptionFilter());
  app.useGlobalInterceptors(
    new LoggingInterceptor(),
    new TransformInterceptor(),
  );

  // Swagger (dev/staging)
  if (process.env.NODE_ENV !== 'production') {
    const config = new DocumentBuilder()
      .setTitle('Tizimla API')
      .setDescription('Tizimla backend API documentation')
      .setVersion('1.0')
      .addBearerAuth()
      .build();
    SwaggerModule.setup('docs', app, SwaggerModule.createDocument(app, config));
  }

  // Graceful shutdown
  app.enableShutdownHooks();

  await app.listen(process.env.PORT || 3001);
}
bootstrap();
```

### 14.3 NestJS modullar va endpoint'lar

> Barcha endpoint'lar `https://api.tizimla.uz/v1/...` prefiksi bilan.

**Public endpoint'lar:**

| Method | Endpoint | Controller | Throttle |
|---|---|---|---|
| GET | `/v1/projects` | `ProjectsController.findAll` | 60/min |
| GET | `/v1/projects/:slug` | `ProjectsController.findOne` | 60/min |
| GET | `/v1/services` | `ServicesController.findAll` | 60/min |
| GET | `/v1/services/:slug` | `ServicesController.findOne` | 60/min |
| GET | `/v1/blog` | `BlogController.findAll` | 60/min |
| GET | `/v1/blog/:slug` | `BlogController.findOne` | 60/min |
| GET | `/v1/testimonials` | `TestimonialsController.findAll` | 60/min |
| GET | `/v1/faqs` | `FaqsController.findAll` | 60/min |
| POST | `/v1/contact` | `ContactController.submit` | **3/hour per IP** |
| POST | `/v1/leads` | `LeadsController.create` | **5/hour per IP** |
| POST | `/v1/chat/message` | `ChatController.sendMessage` | **20/min per session** |
| GET | `/v1/chat/sessions/:id` | `ChatController.getSession` | 60/min |
| WS | `/chat` (Socket.io) | `ChatGateway` | — |
| POST | `/v1/uploads/presign` | `UploadsController.presign` | 10/min |
| POST | `/v1/webhooks/telegram` | `WebhooksController.telegram` | secret token |
| GET | `/v1/health` | `HealthController.check` | — |

**Admin endpoint'lar (JWT + AdminGuard):**

| Method | Endpoint | Maqsad |
|---|---|---|
| POST | `/v1/auth/login` | Admin login |
| POST | `/v1/auth/refresh` | Token refresh |
| POST | `/v1/auth/logout` | Logout |
| GET | `/v1/admin/projects` | Loyihalar (admin view) |
| POST | `/v1/admin/projects` | Yangi loyiha |
| PATCH | `/v1/admin/projects/:id` | Tahrirlash |
| DELETE | `/v1/admin/projects/:id` | O'chirish |
| GET | `/v1/admin/leads` | Lead'lar ro'yxati |
| PATCH | `/v1/admin/leads/:id` | Status/notes yangilash |
| GET | `/v1/admin/chat-sessions` | Chat sessiyalar |
| GET | `/v1/admin/analytics` | Statistika |
| POST | `/v1/admin/services` | Service CRUD |
| POST | `/v1/admin/blog` | Blog CRUD |
| POST | `/v1/admin/testimonials` | Testimonial CRUD |
| POST | `/v1/admin/faqs` | FAQ CRUD |

### 14.4 Module namunasi (Projects)

```ts
// apps/api/src/modules/projects/projects.module.ts
import { Module } from '@nestjs/common';
import { ProjectsController } from './projects.controller';
import { ProjectsService } from './projects.service';
import { ProjectsRepository } from './projects.repository';
import { PrismaModule } from '../../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [ProjectsController],
  providers: [ProjectsService, ProjectsRepository],
  exports: [ProjectsService],
})
export class ProjectsModule {}
```

```ts
// apps/api/src/modules/projects/projects.controller.ts
import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { Public } from '../../common/decorators/public.decorator';
import { ProjectsService } from './projects.service';
import { QueryProjectsDto } from './dto/query-projects.dto';

@ApiTags('projects')
@Controller({ path: 'projects', version: '1' })
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Public()
  @Throttle({ default: { limit: 60, ttl: 60_000 } })
  @Get()
  @ApiOperation({ summary: 'Barcha published loyihalar' })
  findAll(@Query() query: QueryProjectsDto) {
    return this.projectsService.findAll(query);
  }

  @Public()
  @Get(':slug')
  @ApiOperation({ summary: 'Slug bo\'yicha bitta loyiha' })
  findOne(@Param('slug') slug: string) {
    return this.projectsService.findBySlug(slug);
  }
}
```

```ts
// apps/api/src/modules/projects/dto/query-projects.dto.ts
import { IsEnum, IsInt, IsOptional, IsString, Min, Max } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class QueryProjectsDto {
  @ApiPropertyOptional({ enum: ['web', 'mobile', 'system', 'platform', 'startup'] })
  @IsOptional() @IsString()
  category?: string;

  @ApiPropertyOptional({ minimum: 1, default: 1 })
  @IsOptional() @Type(() => Number) @IsInt() @Min(1)
  page?: number = 1;

  @ApiPropertyOptional({ minimum: 1, maximum: 50, default: 12 })
  @IsOptional() @Type(() => Number) @IsInt() @Min(1) @Max(50)
  limit?: number = 12;

  @ApiPropertyOptional({ enum: ['newest', 'oldest', 'popular'] })
  @IsOptional() @IsEnum(['newest', 'oldest', 'popular'])
  sort?: 'newest' | 'oldest' | 'popular' = 'newest';

  @ApiPropertyOptional({ enum: ['uz', 'ru', 'en'] })
  @IsOptional() @IsEnum(['uz', 'ru', 'en'])
  locale?: 'uz' | 'ru' | 'en' = 'uz';
}
```

```ts
// apps/api/src/modules/projects/projects.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { ProjectsRepository } from './projects.repository';
import { QueryProjectsDto } from './dto/query-projects.dto';

@Injectable()
export class ProjectsService {
  constructor(private readonly repo: ProjectsRepository) {}

  async findAll(query: QueryProjectsDto) {
    const { items, total } = await this.repo.findPaginated(query);
    return {
      items: items.map(p => this.serialize(p, query.locale)),
      meta: { page: query.page, limit: query.limit, total },
    };
  }

  async findBySlug(slug: string) {
    const project = await this.repo.findBySlug(slug);
    if (!project) throw new NotFoundException(`Project not found: ${slug}`);
    await this.repo.incrementViewCount(project.id);
    return project;
  }

  private serialize(p: any, locale: 'uz' | 'ru' | 'en' = 'uz') {
    return {
      id: p.id, slug: p.slug, cover: p.cover, images: p.images,
      category: p.category, status: p.status, year: p.year,
      techStack: p.techStack, featured: p.featured,
      title: p[`title_${locale}`],
      description: p[`description_${locale}`],
      content: p[`content_${locale}`],
    };
  }
}
```

### 14.5 DTO namunasi (Contact)

```ts
// apps/api/src/modules/contact/dto/create-contact.dto.ts
import {
  IsString, IsEmail, IsOptional, IsEnum,
  MinLength, MaxLength, Matches, IsBoolean
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateContactDto {
  @ApiProperty()
  @IsString() @MinLength(2) @MaxLength(50)
  name!: string;

  @ApiProperty()
  @IsEmail()
  email!: string;

  @ApiProperty({ example: '+998901234567' })
  @Matches(/^\+998\d{9}$/, { message: 'Format: +998XXXXXXXXX' })
  phone!: string;

  @ApiProperty({ required: false })
  @IsOptional() @IsString() @MaxLength(100)
  company?: string;

  @ApiProperty({ enum: ['web', 'mobile', 'erp', 'restaurant', 'shop', 'school', 'other'] })
  @IsEnum(['web', 'mobile', 'erp', 'restaurant', 'shop', 'school', 'other'])
  projectType!: string;

  @ApiProperty({ enum: ['<1k', '1k-5k', '5k-10k', '10k+', 'unknown'] })
  @IsEnum(['<1k', '1k-5k', '5k-10k', '10k+', 'unknown'])
  budget!: string;

  @ApiProperty()
  @IsString() @MinLength(20) @MaxLength(2000)
  message!: string;

  @ApiProperty()
  @IsBoolean()
  consent!: boolean;

  @ApiProperty({ required: false })
  @IsOptional() @IsString()
  turnstileToken?: string;
}
```

### 14.6 Global response format (Interceptor)

```ts
// apps/api/src/common/interceptors/transform.interceptor.ts
import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { map, Observable } from 'rxjs';

@Injectable()
export class TransformInterceptor implements NestInterceptor {
  intercept(ctx: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      map(data => {
        // Agar service { items, meta } qaytarsa — meta'ni alohida ko'rsatamiz
        if (data?.items && data?.meta) {
          return { success: true, data: data.items, meta: data.meta };
        }
        return { success: true, data };
      })
    );
  }
}
```

**Muvaffaqiyat formati:**
```json
{ "success": true, "data": {...}, "meta": { "page": 1, "limit": 12, "total": 50 } }
```

**Xato formati (HttpExceptionFilter):**
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Yaroqsiz so'rov",
    "fields": { "email": "Email format noto'g'ri" },
    "timestamp": "2026-05-13T10:00:00.000Z",
    "path": "/v1/contact"
  }
}
```

### 14.7 Rate limiting (NestJS Throttler + Upstash Redis)

```ts
// apps/api/src/app.module.ts (excerpt)
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { ThrottlerStorageRedisService } from '@nest-lab/throttler-storage-redis';
import { APP_GUARD } from '@nestjs/core';
import Redis from 'ioredis';

@Module({
  imports: [
    ThrottlerModule.forRootAsync({
      useFactory: () => ({
        throttlers: [
          { name: 'short', ttl: 1_000, limit: 3 },        // burst protection
          { name: 'default', ttl: 60_000, limit: 60 },    // 60/min
          { name: 'strict', ttl: 3_600_000, limit: 10 },  // 10/hour
        ],
        storage: new ThrottlerStorageRedisService(
          new Redis(process.env.REDIS_URL!)
        ),
      }),
    }),
  ],
  providers: [{ provide: APP_GUARD, useClass: ThrottlerGuard }],
})
export class AppModule {}
```

Endpoint darajasida:
```ts
@Throttle({ strict: { limit: 3, ttl: 3_600_000 } })  // 3/soat
@Post('contact')
submit(@Body() dto: CreateContactDto) { ... }
```

### 14.8 Auth (JWT, NestJS Passport)

```ts
// apps/api/src/modules/auth/auth.service.ts
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwt: JwtService,
  ) {}

  async validateUser(email: string, password: string) {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user || !await bcrypt.compare(password, user.password)) {
      throw new UnauthorizedException('Yaroqsiz email yoki parol');
    }
    return user;
  }

  async login(user: { id: string; email: string; role: string }) {
    const payload = { sub: user.id, email: user.email, role: user.role };
    return {
      accessToken: this.jwt.sign(payload, { expiresIn: '15m' }),
      refreshToken: this.jwt.sign(payload, { expiresIn: '7d' }),
    };
  }
}
```

```ts
// apps/api/src/common/guards/jwt-auth.guard.ts
import { Injectable, ExecutionContext } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Reflector } from '@nestjs/core';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  constructor(private reflector: Reflector) { super(); }

  canActivate(context: ExecutionContext) {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (isPublic) return true;
    return super.canActivate(context);
  }
}
```

### 14.9 Chat (NestJS WebSocket Gateway + RAG)

```ts
// apps/api/src/modules/chat/chat.gateway.ts
import {
  WebSocketGateway, WebSocketServer, SubscribeMessage,
  OnGatewayConnection, OnGatewayDisconnect, ConnectedSocket, MessageBody,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { ChatService } from './chat.service';

@WebSocketGateway({
  namespace: '/chat',
  cors: { origin: ['https://tizimla.uz', 'http://localhost:3000'], credentials: true },
})
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer() server!: Server;

  constructor(private chatService: ChatService) {}

  handleConnection(client: Socket) { /* sessiya init */ }
  handleDisconnect(client: Socket) { /* cleanup */ }

  @SubscribeMessage('message')
  async onMessage(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { sessionId: string; content: string; locale: 'uz'|'ru'|'en' },
  ) {
    // 1. Rate limit (manual)
    // 2. RAG: Pinecone query
    // 3. OpenAI streaming
    const stream = await this.chatService.streamResponse(data);

    for await (const chunk of stream) {
      client.emit('chunk', chunk);
    }
    client.emit('done');

    // 4. LEAD_CAPTURED tekshiruv → Telegram + DB
  }
}
```

### 14.10 Telegram integratsiya (NestJS Service)

```ts
// apps/api/src/integrations/telegram/telegram.service.ts
import { Injectable, OnModuleInit, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Telegraf } from 'telegraf';
import type { Lead } from '@prisma/client';

@Injectable()
export class TelegramService implements OnModuleInit {
  private readonly logger = new Logger(TelegramService.name);
  private bot!: Telegraf;

  constructor(private config: ConfigService) {}

  onModuleInit() {
    this.bot = new Telegraf(this.config.get('TELEGRAM_BOT_TOKEN')!);
  }

  async notifyManagerOfLead(lead: Lead) {
    const text = `
🔥 *Yangi lead*

👤 Ism: ${lead.name}
📞 Tel: ${lead.phone}
✉️ Email: ${lead.email || '—'}
🏢 Kompaniya: ${lead.company || '—'}
💼 Loyiha: ${lead.projectType || '—'}
💰 Byudjet: ${lead.budget || '—'}
📡 Manba: ${lead.source}

📝 Xabar:
${lead.message}

🔗 [Admin panel](https://tizimla.uz/admin/leads/${lead.id})
    `.trim();

    try {
      await this.bot.telegram.sendMessage(
        this.config.get('TELEGRAM_MANAGER_CHAT_ID')!,
        text,
        { parse_mode: 'Markdown' },
      );
    } catch (err) {
      this.logger.error('Telegram notify failed', err);
    }
  }
}
```

### 14.11 Frontend API client (Next.js → NestJS)

```ts
// apps/web/src/lib/api-client.ts
import axios, { AxiosInstance } from 'axios';

const apiClient: AxiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/v1',
  timeout: 10_000,
  withCredentials: true,
});

apiClient.interceptors.response.use(
  res => res.data,
  err => {
    const message = err.response?.data?.error?.message || 'Tarmoq xatosi';
    return Promise.reject({ ...err.response?.data?.error, message });
  }
);

export { apiClient };

// Resource'lar
export const projectsApi = {
  list: (params?: { category?: string; page?: number; locale?: string }) =>
    apiClient.get('/projects', { params }),
  get: (slug: string, locale = 'uz') =>
    apiClient.get(`/projects/${slug}`, { params: { locale } }),
};

export const contactApi = {
  submit: (data: ContactFormData) => apiClient.post('/contact', data),
};

export const chatApi = {
  getSession: (id: string) => apiClient.get(`/chat/sessions/${id}`),
  sendMessage: (data: { sessionId: string; content: string; locale: string }) =>
    apiClient.post('/chat/message', data),
};
```

**SSR (server component'da):**
```ts
// apps/web/src/app/[locale]/projects/[slug]/page.tsx
export const revalidate = 3600; // ISR — 1 soat

export default async function ProjectPage({ params }: { params: { slug: string; locale: string } }) {
  const res = await fetch(
    `${process.env.API_URL}/v1/projects/${params.slug}?locale=${params.locale}`,
    { next: { revalidate: 3600, tags: [`project-${params.slug}`] } }
  );
  const { data: project } = await res.json();
  return <ProjectDetail project={project} />;
}
```

---

## 15. 🚀 SEO VA PERFORMANCE <a id="15-seo-perf"></a>

### 15.1 SEO checklist (har sahifa uchun)

```tsx
<head>
  <title>Tizimla — Raqamli ekotizim quruvchi kompaniya</title>
  <meta name="description" content="..." />
  <meta name="keywords" content="..." />

  {/* Open Graph */}
  <meta property="og:title" content="..." />
  <meta property="og:description" content="..." />
  <meta property="og:image" content="https://tizimla.uz/og.png" />
  <meta property="og:url" content="https://tizimla.uz/" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="uz_UZ" />

  {/* Twitter Card */}
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="..." />
  <meta name="twitter:description" content="..." />
  <meta name="twitter:image" content="..." />

  {/* Canonical + hreflang */}
  <link rel="canonical" href="https://tizimla.uz/" />
  <link rel="alternate" hrefLang="uz" href="https://tizimla.uz/" />
  <link rel="alternate" hrefLang="ru" href="https://tizimla.uz/ru/" />
  <link rel="alternate" hrefLang="en" href="https://tizimla.uz/en/" />

  {/* Schema.org */}
  <script type="application/ld+json">
    {JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "Tizimla",
      "url": "https://tizimla.uz",
      "logo": "https://tizimla.uz/logo.png",
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+998901234567",
        "contactType": "Sales",
        "areaServed": "UZ",
        "availableLanguage": ["uz", "ru", "en"]
      },
      "sameAs": [
        "https://instagram.com/tizimla.uz",
        "https://t.me/tizimla",
        "https://youtube.com/@tizimla"
      ]
    })}
  </script>
</head>
```

### 15.2 robots.txt

```
User-agent: *
Allow: /
Disallow: /admin/
Disallow: /api/

Sitemap: https://tizimla.uz/sitemap.xml
```

### 15.3 sitemap.xml (avtomatik generatsiya)

`src/app/sitemap.ts`:
```ts
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await prisma.project.findMany({ where: { published: true } });
  const locales = ['uz', 'ru', 'en'];

  const staticPages = ['', '/projects', '/services', '/about', '/contact', '/blog'];

  const urls = [
    ...staticPages.flatMap(path =>
      locales.map(locale => ({
        url: `https://tizimla.uz${locale === 'uz' ? '' : '/' + locale}${path}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: path === '' ? 1.0 : 0.8,
      }))
    ),
    ...projects.flatMap(p =>
      locales.map(locale => ({
        url: `https://tizimla.uz${locale === 'uz' ? '' : '/' + locale}/projects/${p.slug}`,
        lastModified: p.updatedAt,
        priority: 0.7,
      }))
    ),
  ];

  return urls;
}
```

### 15.4 Performance maqsadlari

| Metrika | Maqsad |
|---|---|
| Lighthouse Performance | 95+ |
| Lighthouse Accessibility | 100 |
| Lighthouse Best Practices | 100 |
| Lighthouse SEO | 100 |
| LCP | < 1.5s |
| FID / INP | < 100ms |
| CLS | < 0.05 |
| TTI | < 2.5s |
| Total bundle (gzipped) | < 300KB |

### 15.5 Optimizatsiya texnikalari

- `next/image` (WebP, AVIF, lazy, placeholder=blur)
- Font: preload + `font-display: swap`
- Code splitting: `dynamic(() => import('...'), { ssr: false })` (chat widget uchun)
- Tree shaking
- CSS purge (Tailwind avtomatik)
- Critical CSS inline
- ISR: `revalidate: 3600` (1 soat)
- Edge runtime (chat API uchun)
- Brotli compression
- Cloudflare CDN
- Service Worker (PWA)
- Image CDN (Cloudflare Images yoki next/image)

---

## 16. 🔒 XAVFSIZLIK <a id="16-security"></a>

### 16.1 HTTP Headers (next.config.mjs)

```js
async headers() {
  return [{
    source: '/(.*)',
    headers: [
      { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'X-Frame-Options', value: 'DENY' },
      { key: 'X-XSS-Protection', value: '1; mode=block' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      { key: 'Content-Security-Policy', value: cspHeader },
    ],
  }];
}
```

### 16.2 CSP

```
default-src 'self';
script-src 'self' 'unsafe-inline' 'unsafe-eval' *.vercel.app *.google-analytics.com;
style-src 'self' 'unsafe-inline' fonts.googleapis.com;
font-src 'self' fonts.gstatic.com;
img-src 'self' data: blob: *.r2.cloudflarestorage.com;
connect-src 'self' *.supabase.co api.openai.com;
frame-ancestors 'none';
```

### 16.3 Boshqa choralar

- Input validation (Zod, frontend + backend)
- SQL injection: Prisma parameterized queries
- XSS: React auto-escape + DOMPurify (markdown rendering uchun)
- CSRF: Next.js built-in
- Rate limiting (yuqorida)
- Secrets: `.env` (gitignored), Vercel encrypted env
- Admin: 2FA majburiy + IP whitelist (ixtiyoriy)
- Audit log: barcha admin amallari
- Captcha: Cloudflare Turnstile (formalar uchun)
- File upload: type/size validation, AV scan (ClamAV)

### 16.4 Cookie consent

Birinchi tashrifda — banner (pastda, sticky):
```
🍪 Saytda cookies ishlatamiz tajribangizni yaxshilash uchun.

[Hammasi]  [Faqat zarur]  [Sozlamalar]
```

3 kategoriya:
- Zarur (kerakli — har doim faol)
- Analitika (Plausible, GA)
- Marketing (Hotjar)

Roziligiga qadar — faqat zarur cookie'lar.

---

## 17. 🚢 DEPLOYMENT, CI/CD, MONITORING <a id="17-deployment"></a>

### 17.1 Git workflow

```
main         ← production (auto-deploy)
  ↑
develop      ← staging
  ↑
feature/*    ← har bir vazifa
hotfix/*     ← shoshilinch tuzatish
```

**Branch protection (main):**
- 1 reviewer required
- CI passes required
- No force push
- Linear history

### 17.2 GitHub Actions (monorepo)

**`.github/workflows/ci-web.yml`** — Next.js:
```yaml
name: CI / web
on:
  push:
    paths: ['apps/web/**', 'packages/**', 'pnpm-lock.yaml']
  pull_request:
    paths: ['apps/web/**', 'packages/**']

jobs:
  test:
    runs-on: ubuntu-latest
    defaults: { run: { working-directory: apps/web } }
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v3
        with: { version: 9 }
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: pnpm }
      - run: pnpm install --frozen-lockfile
        working-directory: .
      - run: pnpm --filter web lint
      - run: pnpm --filter web typecheck
      - run: pnpm --filter web test
      - run: pnpm --filter web build
      - run: pnpm --filter web test:e2e
```

**`.github/workflows/ci-api.yml`** — NestJS:
```yaml
name: CI / api
on:
  push:
    paths: ['apps/api/**', 'packages/**', 'pnpm-lock.yaml']
  pull_request:
    paths: ['apps/api/**', 'packages/**']

jobs:
  test:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:16
        env: { POSTGRES_PASSWORD: test, POSTGRES_DB: tizimla_test }
        ports: ['5432:5432']
        options: --health-cmd pg_isready --health-interval 5s
      redis:
        image: redis:7
        ports: ['6379:6379']
    env:
      DATABASE_URL: postgresql://postgres:test@localhost:5432/tizimla_test
      REDIS_URL: redis://localhost:6379
      JWT_SECRET: test-secret-min-32-chars-long-string
      NODE_ENV: test
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v3
        with: { version: 9 }
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: pnpm }
      - run: pnpm install --frozen-lockfile
      - run: pnpm --filter api prisma migrate deploy
      - run: pnpm --filter api lint
      - run: pnpm --filter api typecheck
      - run: pnpm --filter api test
      - run: pnpm --filter api test:e2e
      - run: pnpm --filter api build
```

**`.github/workflows/deploy.yml`** — production:
```yaml
name: Deploy
on:
  push:
    branches: [main]

jobs:
  web:
    if: contains(github.event.head_commit.modified, 'apps/web')
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: vercel deploy --prod --token=${{ secrets.VERCEL_TOKEN }}

  api:
    if: contains(github.event.head_commit.modified, 'apps/api')
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: railway up --service api --token=${{ secrets.RAILWAY_TOKEN }}
```

### 17.2.1 NestJS Dockerfile

`apps/api/Dockerfile`:
```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml turbo.json ./
COPY apps/api/package.json ./apps/api/
COPY packages/ ./packages/
RUN corepack enable && pnpm install --frozen-lockfile
COPY apps/api ./apps/api
RUN pnpm --filter api prisma generate
RUN pnpm --filter api build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/apps/api/dist ./dist
COPY --from=builder /app/apps/api/package.json ./
COPY --from=builder /app/apps/api/prisma ./prisma
EXPOSE 3001
CMD ["node", "dist/main.js"]
```

### 17.3 Environment'lar

| Environment | Web URL | API URL | Web deploy | API deploy |
|---|---|---|---|---|
| Production | `tizimla.uz` | `api.tizimla.uz` | Vercel (`main`) | Railway (`main`) |
| Staging | `staging.tizimla.uz` | `api-staging.tizimla.uz` | Vercel (`develop`) | Railway (`develop`) |
| Preview | `*.vercel.app` | Production API | har PR uchun | — |

### 17.4 Environment variables

**`apps/web/.env.local` (Next.js):**

```env
# Public (NEXT_PUBLIC_*)
NEXT_PUBLIC_API_URL=https://api.tizimla.uz/v1
NEXT_PUBLIC_WS_URL=https://api.tizimla.uz
NEXT_PUBLIC_APP_URL=https://tizimla.uz
NEXT_PUBLIC_GA_ID=G-...
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=tizimla.uz
NEXT_PUBLIC_TURNSTILE_SITE_KEY=...
NEXT_PUBLIC_SENTRY_DSN=https://...

# Server-only (SSR fetch'lar uchun)
API_URL=https://api.tizimla.uz/v1
API_INTERNAL_TOKEN=...           # service-to-service token (ISR fetch uchun)

NODE_ENV=production
```

**`apps/api/.env` (NestJS):**

```env
# Server
NODE_ENV=production
PORT=3001
APP_URL=https://api.tizimla.uz

# CORS
WEB_ORIGIN=https://tizimla.uz,https://staging.tizimla.uz

# Database (Supabase Postgres)
DATABASE_URL=postgresql://user:pass@host:5432/tizimla?pgbouncer=true
DIRECT_URL=postgresql://user:pass@host:5432/tizimla

# JWT
JWT_SECRET=long-random-secret-min-32-chars
JWT_ACCESS_EXPIRES=15m
JWT_REFRESH_EXPIRES=7d

# OpenAI (chat-bot)
OPENAI_API_KEY=sk-...
OPENAI_MODEL=gpt-4-turbo
OPENAI_EMBEDDING_MODEL=text-embedding-3-small

# Pinecone (RAG)
PINECONE_API_KEY=...
PINECONE_INDEX=tizimla-rag
PINECONE_NAMESPACE=production

# Telegram
TELEGRAM_BOT_TOKEN=...
TELEGRAM_MANAGER_CHAT_ID=...
TELEGRAM_WEBHOOK_SECRET=...

# Email (Resend)
RESEND_API_KEY=re_...
EMAIL_FROM=hello@tizimla.uz
EMAIL_ADMIN=admin@tizimla.uz

# Storage (Cloudflare R2 — S3-compatible)
R2_ACCOUNT_ID=...
R2_ACCESS_KEY_ID=...
R2_SECRET_ACCESS_KEY=...
R2_BUCKET=tizimla-uploads
R2_ENDPOINT=https://<account>.r2.cloudflarestorage.com
R2_PUBLIC_URL=https://cdn.tizimla.uz

# Redis (Upstash)
REDIS_URL=rediss://default:pass@host.upstash.io:6379
UPSTASH_REDIS_REST_URL=...
UPSTASH_REDIS_REST_TOKEN=...

# Captcha (Cloudflare Turnstile)
TURNSTILE_SECRET_KEY=...

# Sentry
SENTRY_DSN=https://...

# Admin seed (faqat boshlang'ich)
ADMIN_EMAIL=admin@tizimla.uz
ADMIN_PASSWORD=<bcrypt-hash>

# Internal
INTERNAL_API_TOKEN=...            # web SSR ↔ api token
```

**Joi validation (NestJS env tekshiruvi):**

```ts
// apps/api/src/config/validation.schema.ts
import * as Joi from 'joi';

export const envSchema = Joi.object({
  NODE_ENV: Joi.string().valid('development', 'staging', 'production').required(),
  PORT: Joi.number().default(3001),
  DATABASE_URL: Joi.string().uri({ scheme: ['postgresql'] }).required(),
  JWT_SECRET: Joi.string().min(32).required(),
  OPENAI_API_KEY: Joi.string().pattern(/^sk-/).required(),
  PINECONE_API_KEY: Joi.string().required(),
  TELEGRAM_BOT_TOKEN: Joi.string().required(),
  RESEND_API_KEY: Joi.string().pattern(/^re_/).required(),
  REDIS_URL: Joi.string().uri().required(),
  R2_BUCKET: Joi.string().required(),
  WEB_ORIGIN: Joi.string().required(),
});
```

### 17.5 Monitoring

| Tool | Maqsad |
|---|---|
| Vercel Analytics | Real user metrics |
| Sentry | Error tracking + perf |
| BetterStack | Uptime + log aggregation |
| Plausible | Privacy-friendly analytics |
| Hotjar | Heatmap + session recording |
| Telegram bot | Critical xato alert'lar |

### 17.6 Backup

- DB: kunlik avtomatik snapshot (Supabase, 30 kun saqlash)
- R2 storage: versioning yoqilgan
- Code: GitHub mirror
- Restore protsedurasi: `docs/DR.md` da

---

## 18. 📝 KONTENT NAMUNALARI (3 tilda) <a id="18-content"></a>

### 18.1 Hero variantlari

**UZ:**
- "Sistemalar yaratamiz. Muammolarni hal qilamiz."
- "Sizning biznesingiz uchun raqamli ekotizim"
- "Tizimga muhtoj har bir muassasa uchun"

**RU:**
- "Создаём системы. Решаем проблемы."
- "Цифровая экосистема для вашего бизнеса"
- "Для каждого учреждения, которому нужна система"

**EN:**
- "We build systems. We solve problems."
- "A digital ecosystem for your business"
- "For every institution that needs a system"

### 18.2 Loyiha namunalari (placeholder kontent)

#### 1. OshxonaPro

> **Mijoz:** "Toshkent Plov" restorani tarmog'i
> **Kategoriya:** Tizim
> **Davomiyligi:** 3 oy
> **Tech:** Next.js, Node.js, PostgreSQL, React Native
>
> **Muammo:** 3 ta filialdagi buyurtmalar qog'ozda yozilardi. Ombor hisobi noaniq, sotuv tahlili yo'q, hisobotlar Excel'da.
>
> **Yechim:** To'liq raqamli oshxona ekotizimi — kassa terminali, ofitsiant ilovasi, oshpaz ekrani, ombor boshqaruvi, real-time hisobotlar.
>
> **Natija:** Buyurtma xatolari **−85%**, daromad **+40%**, ombor isrofi **−30%**.

#### 2. MarketHub

> **Mijoz:** "Bobolik" do'konlar tarmog'i (12 filial)
> **Kategoriya:** Tizim
> **Davomiyligi:** 4 oy
> **Tech:** Next.js, Express, PostgreSQL, Redis
>
> **Muammo:** Har bir filialda alohida hisobot, markaziy ko'rinish yo'q, sodiqlik tizimi qog'ozda.
>
> **Yechim:** POS + ombor + CRM + sodiqlik kartalari + bonus tizimi. Markaziy dashboard barcha filiallar uchun.
>
> **Natija:** Sotuv **+40%** 3 oyda, mijozlar bazasi **15,000+** ga yetdi.

#### 3. SchoolBoard

> **Mijoz:** "Future School" xususiy maktabi
> **Kategoriya:** Platform
> **Davomiyligi:** 5 oy
> **Tech:** Next.js, NestJS, PostgreSQL, Flutter
>
> **Muammo:** Ota-ona aloqasi WhatsApp guruhlarda chalkash, jurnal qog'ozda, baholar Excel'da.
>
> **Yechim:** Web platforma (o'qituvchi/admin uchun) + ota-ona mobil ilovasi. Davomat, baho, dars jadvali, to'lov, eslatmalar.
>
> **Natija:** Ota-ona qoniqishi **9.2/10**, ma'muriy ish vaqti **−60%**.

#### 4. TaxiGo

#### 5. MedCare

#### 6. FitClub

### 18.3 Testimonials (haqiqiy ko'rinishli)

**Sardor Karimov** — Toshkent Plov, restoran egasi
> "Tizimla bizning oshxonamizni butunlay o'zgartirdi. Endi har bir buyurtma raqamli ko'rinishda va xatoliklar yo'q. Daromadimiz 40% ga oshdi."

**Madina Yusupova** — Bobolik, do'konlar tarmog'i
> "Sotuvlarimiz 3 oy ichida 40% ga oshdi. Ularning POS tizimi shu darajada qulayki, hatto yangi xodimlar 1 kun ichida o'rganib oladi."

**Aziz Rahmonov** — Future School, direktor
> "Ota-onalar ham, o'qituvchilar ham platformadan mamnun. Davomat va baholash juda oson. Endi hammasi telefonimda."

**Dilshod Mirzayev** — Tech startap
> "MVP'ni 6 haftada ishga tushirdik. Ular nafaqat kod yozadi, biznes maslahat ham beradi. Hozir investor topyapmiz."

### 18.4 Microcopy

| Holat | Matn (UZ) |
|---|---|
| Form yuborildi | "✅ Rahmat! Tez orada bog'lanamiz." |
| Form xatosi | "❌ Iltimos, qaytadan urinib ko'ring." |
| Email yuborildi | "📧 Emailingizni tekshiring." |
| 404 | "Bu sahifa adashib qolibdi 🤔" |
| 500 | "Tizimimizda nosozlik bor. Tez orada tuzatamiz." |
| Empty state | "Hozircha bo'sh. Tez orada to'ldiramiz!" |
| Loading | "Tizim ishga tushyapti..." |
| Offline | "Internet aloqangiz yo'q ko'rinadi." |
| Chat opened | "Salom! 👋" |
| Chat closed | (yo'q) |

---

## 19. 🧪 TESTING STRATEGIYASI <a id="19-testing"></a>

### 19.1 Unit tests (Vitest)

```
src/__tests__/
  components/
    Button.test.tsx
    ChatWidget.test.tsx
  hooks/
    useChatStore.test.ts
  lib/
    validations.test.ts
    utils.test.ts
```

**Coverage maqsad:** 80%+

### 19.2 E2E tests (Playwright)

```
tests/e2e/
  home.spec.ts          — bosh sahifa load, nav, CTA
  contact.spec.ts       — forma yuborish, validation
  chat.spec.ts          — chat ochish, xabar yuborish
  i18n.spec.ts          — til almashtirish
  projects.spec.ts      — katalog, filter, detail
  admin.spec.ts         — login, CRUD
```

### 19.3 Visual regression (Chromatic)

- Har komponent uchun Storybook
- Chromatic'da snapshot diffing

### 19.4 Accessibility (axe-core)

```ts
import { axe } from 'jest-axe';

it('has no a11y violations', async () => {
  const { container } = render(<Page />);
  expect(await axe(container)).toHaveNoViolations();
});
```

### 19.5 Performance budgets (Lighthouse CI)

```json
{
  "ci": {
    "assert": {
      "preset": "lighthouse:recommended",
      "assertions": {
        "categories:performance": ["error", { "minScore": 0.95 }],
        "first-contentful-paint": ["error", { "maxNumericValue": 1500 }],
        "interactive": ["error", { "maxNumericValue": 2500 }]
      }
    }
  }
}
```

---

## 20. ✅ LAUNCH CHECKLIST <a id="20-launch"></a>

### Pre-launch (2 hafta oldin)

- [ ] Barcha sahifalar 3 tilda tarjima qilingan
- [ ] Barcha rasmlar optimallashgan (WebP, lazy load)
- [ ] Lighthouse 95+ barcha sahifalarda
- [ ] Mobile responsive 320px gacha
- [ ] Cross-browser test (Chrome, Safari, Firefox, Edge, Brave)
- [ ] iOS Safari va Android Chrome'da to'liq sinov
- [ ] Chat-bot ishlamoqda va lead saqlamoqda
- [ ] Admin panel xavfsiz, 2FA yoqilgan
- [ ] Analytics o'rnatildi (GA4, Plausible, Hotjar)
- [ ] SEO meta-tag'lar har sahifada
- [ ] sitemap.xml va robots.txt
- [ ] hreflang to'g'ri sozlangan
- [ ] Schema.org structured data
- [ ] OG image'lar har sahifa uchun
- [ ] Favicon, app icon (192, 512), apple-touch-icon
- [ ] PWA manifest
- [ ] SSL sertifikati (HSTS preload)
- [ ] DNS yozuvlar (A, AAAA, MX, TXT, SPF, DKIM, DMARC)
- [ ] Email konfiguratsiya (hello@, info@, support@)
- [ ] Backup tizimi
- [ ] Privacy policy va Terms (huquqshunos tasdiqlagan)
- [ ] Cookie consent banner
- [ ] Email notification (Resend) ishlayapti
- [ ] Telegram bot bog'langan, manager xabar oladi
- [ ] 404 va 500 sahifalar
- [ ] Loading states barcha joyda
- [ ] Error boundaries
- [ ] Form validation (UZ/RU/EN xato xabarlari)
- [ ] CAPTCHA ishlayapti
- [ ] Rate limit sinovdan o'tdi
- [ ] Sentry error tracking
- [ ] Uptime monitor (BetterStack)
- [ ] Soft launch — yaqinlarga ulashish
- [ ] Bug-fix sprint (1 hafta)

### Launch day

- [ ] DNS production'ga o'tkazish
- [ ] Cache purge (Cloudflare)
- [ ] Smoke test (asosiy oqimlar)
- [ ] Google Search Console — sitemap submit
- [ ] Yandex Webmaster — sitemap submit
- [ ] Social media announcement
- [ ] Press release (ixtiyoriy)
- [ ] Monitor errors/uptime 24/7 (birinchi kun)

### Post-launch (birinchi oy)

- [ ] Haftalik analytics ko'rib chiqish
- [ ] Lead konversiya tahlili
- [ ] Chat-bot suhbatlarni o'qish (RAG'ni yaxshilash)
- [ ] A/B test'lar boshlash
- [ ] SEO ranking monitoring
- [ ] User feedback yig'ish
- [ ] Performance regression check
- [ ] Backup test (restore)

---

## 🎬 OXIRGI SO'Z

> Ushbu sayt mijozga ko'rinishi bilanoq **3 narsani** his qilishi kerak:
>
> 1. **"Bu jiddiy kompaniya"** — premium dizayn, mukammal detallar
> 2. **"Bular menga kerakli odamlar"** — aniq xizmatlar, mos misollar
> 3. **"Hozir bog'lanishim kerak"** — har bir bo'limda yumshoq, lekin doimiy CTA
>
> Saytdan chiqish — qiyin bo'lishi kerak. Har joyda — yana qiziqarli narsa. Va chat-bot — har doim yonida, javob berishga tayyor.

---

**Versiya:** 2.0
**Sana:** 2026-05-12
**Til:** O'zbek (asosiy)
**Hujjat egasi:** Tizimla
