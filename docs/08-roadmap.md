# 08 · Project Roadmap & Milestones

| Milestone | Module | Deliverables |
|---|---|---|
| M0 Planning | 56 | brief, requirements, journeys, architecture, DB + API design, acceptance criteria, AGENTS.md, Stitch design prompt |
| M1 Foundation | 57 | Express + TS setup, modular route-controller-service-model, MongoDB connection, category module; Next.js + shadcn setup, theme, navbar, hero with Motion |
| M2 Auth & RBAC | 58 | Better Auth (email, Google, JWT), role guards, JWT verification in Express, profile; public pages fed by categories/areas; request creation flow |
| M3 Workflow | 58 | admin approve/assign/reject, operator schedule/collect/fee, notifications, uploads |
| M4 Payments | 59 | Stripe checkout, verify, cancel/retry, webhook, transaction records, payment history |
| M5 Aggregation | 60 | customer/operator/admin stats, area & recycling-center performance, charts |
| M6 AI | 61 | Gemini system instruction from live data, streaming chat widget, smart category suggestion |
| M7 Pagination & deploy | 62 | search/filter/sort/pagination everywhere, security review, error/loading pages, Vercel deploy |
| M8 Delivery | 63–64 | seed demo data, README, demo credentials, final testing |

## Task breakdown rule
Each task = one small, testable change → test in the browser/Postman → one meaningful commit.
