# Tizimla

Monorepo for **tizimla.uz** — a digital studio building systems for businesses and institutions.

## Stack

- **`apps/web`** — Next.js 14 (App Router), Tailwind, Framer Motion, next-intl
- **`apps/api`** — NestJS 10, Prisma, PostgreSQL, Redis, Socket.io, Telegram + Resend
- **`packages/types`** — Shared TypeScript types
- **Monorepo:** pnpm workspaces + Turborepo

## Design language

Warm editorial — dark roasted background (`#100E0B`), cream paper text (`#ECE5D3`), flame accent (`#FF5A35`), Instrument Serif italic for display, Inter Tight for body.

## Quick start

```bash
# 1. Install
pnpm install

# 2. Spin up Postgres + Redis
docker compose up -d

# 3. Set up the DB (migrations + seed)
cd apps/api
cp ../../.env.example .env       # or use defaults
pnpm db:setup
cd ../..

# 4. Dev
pnpm dev                # web + api together
# or individually:
pnpm dev:web            # → http://localhost:3000
pnpm dev:api            # → http://localhost:3001/v1
                        # → http://localhost:3001/docs (Swagger)
```

## Pages

| URL                          | Sahifa                |
|------------------------------|-----------------------|
| `/`                          | Hero + 9 sections     |
| `/work`                      | Project catalog       |
| `/work/[slug]`               | Project detail        |
| `/services`                  | Services catalog      |
| `/services/[slug]`           | Service detail        |
| `/studio`                    | About us              |
| `/contact`                   | Contact form          |

All pages: 3 locales (`uz` / `ru` / `en`) via `next-intl`.

## API endpoints (NestJS)

| Method | Endpoint                       | Purpose                  |
|--------|--------------------------------|--------------------------|
| GET    | `/v1/health`                   | Liveness                 |
| GET    | `/v1/projects`                 | Project list             |
| GET    | `/v1/projects/:slug`           | Project detail           |
| GET    | `/v1/services`                 | Services                 |
| GET    | `/v1/services/:slug`           | Service detail           |
| GET    | `/v1/testimonials`             | Testimonials             |
| GET    | `/v1/faqs`                     | FAQs                     |
| POST   | `/v1/contact`                  | Contact form (3/h limit) |
| POST   | `/v1/leads`                    | Generic lead capture     |

## Integrations

- **Telegram** — every lead notifies a manager chat (`TELEGRAM_BOT_TOKEN` + `TELEGRAM_MANAGER_CHAT_ID`)
- **Resend** — thank-you email to leads (`RESEND_API_KEY`)
- **Prisma + Postgres** — single source of truth
- **Upstash Redis / IORedis** — rate limiting via `@nestjs/throttler`

## Folder structure

```
tizimla/
├── apps/
│   ├── web/                 Next.js
│   │   └── src/
│   │       ├── app/[locale]/{,/work,/services,/studio,/contact}
│   │       ├── components/{home,contact,chat,layout,shared}
│   │       └── messages/{uz,ru,en}.json
│   └── api/                 NestJS
│       └── src/
│           ├── main.ts      bootstrap (helmet, CORS, Swagger)
│           ├── modules/{projects,services,testimonials,faqs,contact,leads,health}
│           ├── integrations/{telegram,email}
│           └── common/{filters,interceptors,decorators,dto}
├── packages/types/          Shared TS types
├── docker-compose.yml       Postgres + Redis
├── PROMPT.md                Full technical spec (~3,700 lines)
└── README.md
```

## Scripts

| Command             | What it does                          |
|---------------------|---------------------------------------|
| `pnpm dev`          | Run web + api in parallel             |
| `pnpm dev:web`      | Web only                              |
| `pnpm dev:api`      | API only                              |
| `pnpm build`        | Build everything                      |
| `pnpm lint`         | Lint everything                       |
| `pnpm typecheck`    | Type-check everything                 |
| `docker compose up` | Start Postgres + Redis                |

## License

Proprietary — © 2026 Tizimla.
