# HamiIT Entrance

A modern, distraction-free entrance preparation platform for **CEE, IOE, IOST, CMAT, and Nursing** students in Nepal.

## Tech Stack
- **Frontend:** Next.js (App Router, TypeScript, Tailwind CSS) — deployed on **Vercel**
- **Backend:** NestJS (TypeScript, Prisma ORM, JWT Auth) — deployed on **Heroku**
- **Database:** **Neon** (Serverless PostgreSQL)

## Local Development

### 1. Backend (NestJS + Neon PostgreSQL)
```bash
cd backend
cp .env.example .env
# Add your Neon DATABASE_URL and DIRECT_URL to .env
npx prisma migrate dev --name init
npx prisma db seed
npm run start:dev
```
The API runs on `http://localhost:4000/api` (health check: `GET /api/health`).

### 2. Frontend (Next.js)
```bash
cd frontend
cp .env.example .env.local
npm run dev
```
The web app runs on `http://localhost:3000`.

## Deployment

- **Backend (Heroku):** Deploy `backend/` with `Procfile` (`web: npm run start:prod`, `release: npx prisma migrate deploy`), and set `DATABASE_URL`, `DIRECT_URL`, `JWT_SECRET`, and `CORS_ORIGIN` in Heroku Config Vars.
- **Frontend (Vercel):** Import `frontend/` as the Root Directory in Vercel and set `NEXT_PUBLIC_API_URL` to your Heroku API URL (`https://your-app.herokuapp.com/api`).
