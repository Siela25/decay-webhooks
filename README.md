# Decay [in developmnet]

A self-hostable webhook delivery platform. Services publish events to it, and it guarantees reliable delivery to subscribers with retries, signed payloads, and replay.

---

## Architecture

```
                 ┌──────────────┐
 Publishers ───► │   API (Nest) │ ───► Postgres (events, endpoints)
                 └──────┬───────┘
                        │ enqueue
                        ▼
                   Redis / BullMQ
                        │ dequeue
                        ▼
                 ┌──────────────┐
                 │   Workers    │ ───► HTTPS ───► Subscribers
                 └──────┬───────┘
                        │ record attempt
                        ▼
                     Postgres
                (delivery_attempts)
```

Two NestJS apps in a monorepo:

- **`apps/api`** — accepts events, validates and persists them, enqueues delivery jobs, exposes management endpoints
- **`apps/worker`** — pulls jobs from BullMQ, signs and delivers HTTP requests, records every attempt, schedules retries

---

## Tech stack

| Layer | Choice |
|---|---|
| Runtime | Node.js + TypeScript |
| Framework | NestJS |
| Database | PostgreSQL + Drizzle ORM |
| Queue | Redis + BullMQ |
| Validation | Zod (config), class-validator (DTOs) |

---

## Running locally

**Prerequisites:** Node.js 20+, Docker

```bash
# Install dependencies
npm install

# Start PostgreSQL
docker-compose up -d

# Apply migrations
npm run db:migrate

# Start the API
nest start api --watch
```

Copy `.env.example` to `.env` and adjust if needed.

---

## Environment variables

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |

---

## API

### Applications

Applications are tenants — a publisher registers an application and receives an API key used to authenticate all subsequent requests.

```
POST /applications     # Register application — returns API key (shown once)
GET  /applications/me  # Get current application info
```

**Authentication:** pass the API key in the `X-Api-Key` header.

---

## Status

Work in progress.

- [done] NestJS monorepo setup (api + worker + shared libs)
- [done] PostgreSQL schema with Drizzle ORM (6 tables, migrations)
- [done] Environment validation with Zod
- [done] API key authentication
- [done] Applications CRUD
- [in progress] Endpoints CRUD
- [future] Event ingestion (`POST /events`)
- [future] Worker — HTTP delivery with HMAC-SHA256 signing
- [future] BullMQ queue with exponential backoff + jitter
- [future] Per-endpoint circuit breaker and dead letter queue
- [future] Replay API and idempotency keys
- [future] Helm chart + GitHub Actions CI/CD
- [future] Prometheus metrics + Grafana dashboard
- [future] Admin dashboard (Next.js)


