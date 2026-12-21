# 01 · Project Brief & Problem Statement

## Product
**GreenBin** — a smart waste collection & recycling platform for households and small businesses in Dhaka and Narayanganj.

## Problem
- Household waste is often dumped on roadsides, burned or thrown into drains, which blocks drainage and worsens waterlogging.
- People who *want* to dispose responsibly have no simple, trustworthy way to book a pickup, know the price, or see what happens to their waste.
- Waste companies manage requests on paper/phone, so they can't track operators, weights, payments or recycling results.

## Solution
One web platform that connects three roles:
1. **Customer** books a pickup (categories, estimated kg, address, date, time slot) and pays online after collection.
2. **Admin** manages categories, prices, service areas, operators and approves/assigns requests.
3. **Operator** schedules, collects, weighs, and records how much of each category was recycled.

## Goals
| Goal | Measure |
|------|---------|
| Make booking easy | Request created in < 2 minutes, 4-step form |
| Fair pricing | Final fee = Σ(actual kg × saved price/kg), calculated on the server |
| Transparency | Status timeline + recycling summary on every request |
| Trustworthy payments | Only Stripe-verified payments become PAID, no duplicates |
| Encourage recycling | AI assistant, awareness content, impact numbers on home page |

## Out of scope (MVP)
Real-time WebSockets, route optimisation, batch/transport management, external recycling-center integrations, refunds, mobile apps.

## Tech stack
Next.js 16 (App Router) + TypeScript + Tailwind + shadcn/ui + Motion · Better Auth (MongoDB adapter + JWT plugin) · Node.js + Express 5 + TypeScript + Mongoose · MongoDB Atlas · Stripe Checkout · Google Gemini · Cloudinary · Recharts · Vercel.
