# GreenBin — Smart Waste Collection & Recycling (Client)

GreenBin lets households and businesses request waste pickups, pay by the actual collected weight, and see how much of their waste was recycled. Admins manage categories, prices, areas and operators; operators schedule, collect and record recycling.

**Live site:** _add your Vercel URL_ · **API:** [greenbin-server](https://github.com/ssheikhs/greenbin-server)

## Features
- Public site: home (hero, live categories, why choose us, how it works, impact stats, awareness, FAQ), services, waste categories with details modal, about, privacy, terms
- Better Auth: email/password + Google login, customer-only registration, JWT for the Express API
- Role-based dashboards: Customer (`/dashboard`), Operator (`/operator/dashboard`), Admin (`/admin/dashboard`)
- 4-step pickup request form with live fee estimate and AI category suggestions
- Request timeline, cancel rules, Stripe payment with server-side verification and retry
- Operator scheduling, weight recording, server-calculated final fee, recycling records
- Admin CRUD for categories, operators, service areas, recycling centers; request approval/assignment
- Charts with Recharts from MongoDB aggregation, in-app notifications, Cloudinary uploads
- AI assistant (Groq, Gemini-ready) with streaming answers
- Loading skeletons, custom 404 / 500 / 401 / 403 pages, dark mode, fully responsive

## Tech
Next.js 16 · TypeScript · Tailwind CSS v4 · shadcn/ui · Motion · Better Auth · MongoDB · Recharts · sonner

## Getting started
```bash
npm install
cp .env.example .env.local   # fill in the values
npm run dev                  # http://localhost:3000
```
Run the API (`greenbin-server`) on port 5000 and seed it (`npm run seed:demo`).

| Variable | Description |
|---|---|
| `BETTER_AUTH_URL` | URL of this app (also the JWT issuer) |
| `BETTER_AUTH_SECRET` | long random string |
| `MONGODB_URI`, `DB_NAME` | same database as the API |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Google OAuth (redirect `…/api/auth/callback/google`) |
| `NEXT_PUBLIC_API_URL` | Express API URL |

## Demo accounts
| Role | Email | Password |
|---|---|---|
| Admin | admin@greenbin.com | Admin@123 |
| Operator | operator@greenbin.com | Operator@123 |
| Customer | customer@greenbin.com | Customer@123 |

Stripe test card: `4242 4242 4242 4242`, any future date, any CVC.

## Project docs
Planning documents (brief, requirements, journeys, architecture, database, API, acceptance criteria, roadmap, design prompt) are in [`docs/`](docs).

## Photo credits

All photos in `public/images` were taken in Bangladesh and come from Wikimedia Commons. Authors and licences
(CC BY / CC BY-SA / public domain) are listed in `lib/photo-credits.ts` and on the About page.
