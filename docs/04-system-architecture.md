# 04 · System Architecture

```
┌──────────────────────── Browser ────────────────────────┐
│ Next.js pages (server components) + client components   │
└───────────────┬───────────────────────────┬─────────────┘
                │ cookies                   │ fetch (AI chat stream)
┌───────────────▼──────────────┐            │
│ greenbin-client (Vercel)     │            │
│ • Better Auth /api/auth/*    │            │
│   (email, Google, JWT plugin,│            │
│    JWKS at /api/auth/jwks)   │            │
│ • Server components & server │            │
│   actions call the API with  │            │
│   Authorization: Bearer <jwt>│            │
└───────┬──────────────┬───────┘            │
        │ MongoDB      │ HTTPS + Bearer     │
        │ (user,       ▼                    ▼
        │  session, ┌─────────────────────────────────────┐
        │  account) │ greenbin-server (Express 5, Vercel) │
        │           │ /api/v1                             │
        │           │ middleware: cors → connectDB →      │
        │           │   auth(role) [jose JWKS verify +    │
        │           │   DB role/status] → validate(zod)   │
        │           │ modules: route → controller →       │
        │           │   service → model                   │
        │           └──┬──────────┬──────────┬──────────┬─┘
        ▼              ▼          ▼          ▼          ▼
   ┌──────────────────────┐   Stripe     Gemini    Cloudinary
   │ MongoDB Atlas        │   Checkout   (stream)  (images)
   │ greenbin database    │   + webhook
   └──────────────────────┘
```

## Why this split
- Better Auth lives in Next.js so cookies stay first-party on the client domain (works on Vercel without cross-site cookie problems).
- Express never trusts the browser: it verifies the short-lived (15 min) JWT signature, issuer and audience with Better Auth's public keys, then loads the user from MongoDB to read the **current** role and status.
- Both apps share one MongoDB database. Express reads the `user` / `account` collections (to manage operators) and owns all business collections.

## Server modules (`greenbin-server/src/modules`)
| Module | Responsibility |
|--------|----------------|
| `user` | profile (`/users/me`), credential user creation (admin setup, operators) |
| `operator` | admin operator CRUD + workload stats |
| `category`, `area`, `recycling-center` | admin CRUD + public active lists |
| `request` | full collection workflow and status machine |
| `payment` | Stripe checkout, verify, cancel, webhook, history |
| `notification` | in-app notifications |
| `stats` | aggregation pipelines for the three dashboards + public impact |
| `ai` | Gemini chat stream + category suggestion |
| `upload` | Cloudinary image upload (multer memory storage) |

Each module: `*.routes.ts → *.controller.ts → *.service.ts → *.model.ts` plus `*.validation.ts` (zod).

## Client structure (`greenbin-client`)
- `app/(site)` public pages, auth pages, payment result pages, error pages
- `app/dashboard` (Customer), `app/operator`, `app/admin` — each guarded by `RoleLayout` (`requireRole`)
- `lib/core/server.ts` session, token, `apiGet`, `apiSend`; `lib/api/*` readers; `lib/actions/*` server actions
- `components/ui` shadcn, `components/shared`, `components/dashboard`, `components/requests`, `components/site`

## Deployment
Two Vercel projects. Server env `CLIENT_URL` must equal client `BETTER_AUTH_URL` (JWT issuer/audience + JWKS URL + CORS + Stripe redirects).
