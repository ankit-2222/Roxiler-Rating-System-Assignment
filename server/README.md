# Roxiler Rating Server

## Setup

1. Copy `.env.example` to `.env` and set `DATABASE_URL` for PostgreSQL or MySQL and `JWT_SECRET`.
2. Install deps:

```bash
npm install
npm run prisma:generate
npx prisma migrate dev --name init
npm run dev
```

## Roles

- ADMIN, USER, OWNER

## Endpoints (prefix `/api`)

- `POST /auth/signup` (USER)
- `POST /auth/login` (ALL)
- `GET /admin/dashboard` (ADMIN)
- `POST /admin/users` (ADMIN)
- `GET /admin/users` (ADMIN)
- `GET /admin/users/:id` (ADMIN)
- `POST /admin/stores` (ADMIN)
- `GET /admin/stores` (ADMIN)
- `GET /stores` (AUTH) — lists all stores, supports filters
- `POST /stores/:storeId/ratings` (AUTH) — create or update
- `GET /owner/ratings` (OWNER) — ratings given to my store
- `GET /users/me` (AUTH)
- `PUT /users/me/password` (AUTH)`
