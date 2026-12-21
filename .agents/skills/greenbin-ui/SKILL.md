---
name: greenbin-ui
description: Visual rules for GreenBin screens — use when building or restyling any page or component in greenbin-client.
---

# GreenBin UI skill

- **Feel:** clean, friendly, eco. Lots of white space, rounded-2xl cards, soft shadows, subtle Motion fades (`Reveal`).
- **Colours:** use theme tokens only — `primary` (forest green), `lime`, `leaf`, `forest`, `earth`, `sky`, `chart-1..6`. No raw hex in components.
- **Type:** headings `font-heading` (Outfit) extrabold; body Inter; sizes: page title `text-3xl`, section title `text-3xl md:text-4xl`, card title `text-lg/xl font-bold`.
- **Layout:** `container-page` + `section-y` on public pages; dashboards are full width inside `DashboardShell`.
- **Cards in a row are equal height** (`h-full`), images use fixed aspect ratios (`aspect-[20/13]`).
- **Buttons:** shadcn `Button` only (default / outline / ghost / destructive). Icons from lucide-react on the left.
- **Status:** always `RequestStatusBadge` / `PaymentStatusBadge` / `ActiveBadge`.
- **Destructive actions** always use `ConfirmAction`.
- **Loading:** skeletons from `components/shared/page-loader.tsx`; buttons show `Loader2` while pending.
- **Social:** use the X logo (not the old Twitter bird).
- **Responsive:** test at 375px, 768px, 1280px. Tables sit in `overflow-x-auto`.
