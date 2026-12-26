# GreenBin Client

The web app for GreenBin, a smart waste collection and recycling platform. Customers book pickups, operators collect waste, and admins manage the whole system.

**Live site:** [greenbin-client.vercel.app](https://greenbin-client.vercel.app)
**Backend API:** [greenbin-server.vercel.app](https://greenbin-server.vercel.app)
**Server repo:** [greenbin-server](https://github.com/ssheikhs/greenbin-server)

## Features

- Public pages: home, about, services, waste categories, login and register
- Customer panel: request a pickup, track status, pay the final fee, view payment history and notifications
- Operator panel: see assigned pickups, schedule them, record actual weight and mark them completed
- Admin panel: manage requests, categories, areas, recycling centers, users and payments
- AI assistant: suggests waste categories and answers recycling questions
- Login with email or Google

## Tech Stack

- Next.js 16 (App Router) and React 19
- Tailwind CSS and shadcn/ui
- Better Auth for login
- Stripe Checkout for payments (test mode)

## Getting Started

1. Install the packages:

   ```bash
   npm install
   ```

2. Create a `.env.local` file and fill in the values shown in `.env.example`. The main ones are `NEXT_PUBLIC_API_URL`, `BETTER_AUTH_URL`, `BETTER_AUTH_SECRET`, `MONGODB_URI`, `DB_NAME`, `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`.

3. Start the app:

   ```bash
   npm run dev
   ```

4. Open http://localhost:3000 in your browser.

Make sure the server is running first, because the client reads all its data from the API.

## Demo Accounts

| Role     | Email                 | Password     |
| -------- | --------------------- | ------------ |
| Admin    | admin@greenbin.com    | Admin@123    |
| Operator | operator@greenbin.com | Operator@123 |
| Customer | customer@greenbin.com | Customer@123 |
