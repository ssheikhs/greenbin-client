# AGENTS.md — greenbin-client

Guide for AI coding agents working on this repo. Read `docs/` before changing behaviour.

## Source of truth
- Requirements & rules: `docs/02-requirements.md`, `docs/07-acceptance-criteria.md`
- Architecture: `docs/04-system-architecture.md`; API contract: `docs/06-api-design.md`
- Visual style: `.agents/skills/greenbin-ui/SKILL.md`, `docs/design/stitch-design-prompt.md`

## Stack
Next.js 16 App Router · TypeScript · Tailwind v4 · shadcn/ui (`components/ui`) · Motion · Better Auth (Mongo adapter + JWT plugin) · Recharts · sonner.

## Commands
`npm run dev` · `npm run build` · `npm run lint` · `npm run typecheck`

## Rules
- Data reads happen in server components through `lib/api/*` (uses `apiGet`). Mutations go through server actions in `lib/actions/*` (uses `apiSend`). Never call the Express API with a token from client code, except the public AI chat stream.
- Every dashboard area is guarded by `RoleLayout` → `requireRole`. Never trust the role from the client; the API checks it again.
- Never send `role`, `status`, prices or fees from the client. The API calculates fees.
- Roles: `CUSTOMER` (/dashboard), `OPERATOR` (/operator), `ADMIN` (/admin). Constants live in `lib/constants.ts`.
- Validate forms in the browser and rely on API validation errors (`details`) too.
- Every list page: search + filters in the URL (`SearchInput`, `SelectFilter`), `UrlPagination`, empty and error states, `loading.tsx` skeleton.
- Keep components small, use existing shared components before adding new ones. Ask before adding dependencies.
- Do not add a co-author or AI attribution to commits.
