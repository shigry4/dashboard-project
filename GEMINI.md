# Riphah University Dashboard — GEMINI.md

This file is Gemini/Antigravity's persistent project memory and workspace guide for `riphah-dashboard`.

## Project Overview

Unified multi-sub-dashboard web portal for **Riphah University** serving five distinct roles/views under one Next.js App Router application:

1. **Admin Dashboard** (`/dashboard/admin`) — University-wide enrollment trends, faculty distribution, activity feed, KPIs.
2. **Faculty Dashboard** (`/dashboard/faculty`) — Course enrollment, grade distribution, recent submissions, KPIs.
3. **Student Dashboard** (`/dashboard/student`) — GPA trend, course performance, upcoming deadlines, weekly schedule, KPIs.
4. **Department Dashboard** (`/dashboard/department/[deptId]`) — Dynamic per-department view (e.g., `/dashboard/department/cs`), enrollment by program, faculty workload, research/grants overview.
5. **Analytics Dashboard** (`/dashboard/analytics`) — Cross-department 5-year enrollment, department comparison, gender/campus distribution, academic performance, financial overview.

## Tech Stack & Configuration

- **Framework**: Next.js `16.5.0` (App Router) — `next.config.ts` enables:
  - `cacheComponents: true`
  - `partialPrefetching: true`
  - `experimental.agentFeedback: true`
  - `turbopack.rules` for `*.css` via `@tailwindcss/turbopack` (`4.3.3`)
- **React**: `19.3.1` / `react-dom` `19.3.1`
- **Language**: TypeScript `^5` (`strict: true`, path alias `@/*` -> `./*` in `tsconfig.json`)
- **Styling**: Tailwind CSS `4.3.3` CSS-first setup in `app/globals.css` (`@import "tailwindcss";` and `@theme inline`)
  - *Note*: `tailwind.config.ts` exists at root pointing to `./src/**/*`, but actual code lives in `app/`, `components/`, and `data/`. Design tokens and typography classes live in `app/globals.css`.
- **Charts**: Recharts `^3.11.3` via `components/shared/charts/MetricChart.tsx`
- **Linting**: ESLint `^10` (`eslint.config.mjs` with `eslint-config-next/core-web-vitals` & `typescript`)
- **Fonts** (`app/layout.tsx`): `Inter` (`--font-inter`), `Sora` (`--font-sora`), `JetBrains_Mono` (`--font-jetbrains-mono`) via `next/font/google`.

## Commands

```bash
npm run dev      # Start Next.js dev server (Turbopack)
npm run build    # Production build
npm run start    # Production server
npm run lint     # Run ESLint
```

## Actual Directory Structure

```text
riphah-dashboard/
├── AGENTS.md                        # Next.js 16 agent rules & feedback instructions (keep intact)
├── CLAUDE.md                        # Claude Code project guide
├── GEMINI.md                        # This file (Antigravity/Gemini project memory)
├── PROJECT_STRUCTURE.md             # High-level project structure & roadmap doc
├── middleware.ts                    # Cookie-based auth & RBAC route protection
├── next.config.ts                   # Next.js 16 config (cacheComponents, partialPrefetching, turbopack)
├── app/
│   ├── globals.css                  # Tailwind v4 @theme tokens, dark mode vars, utility classes
│   ├── layout.tsx                   # Root layout, Google fonts, metadata, viewport
│   ├── page.tsx                     # Portal landing page with 5 dashboard cards
│   ├── (auth)/login/page.tsx        # Client login form + quick-login demo buttons
│   └── dashboard/
│       ├── admin/{layout.tsx,page.tsx}
│       ├── faculty/{layout.tsx,page.tsx}
│       ├── student/{layout.tsx,page.tsx}
│       ├── department/[deptId]/{layout.tsx,page.tsx}
│       └── analytics/{layout.tsx,page.tsx}
├── components/
│   ├── shared/
│   │   ├── ui/{Card.tsx,KPICard.tsx}
│   │   ├── layout/{DashboardLayout.tsx,Header.tsx,Sidebar.tsx}
│   │   └── charts/MetricChart.tsx
│   ├── admin/                       # Empty (reserved for role-specific components)
│   ├── faculty/                     # Empty
│   ├── student/                     # Empty
│   ├── department/                  # Empty
│   └── analytics/                   # Empty
├── data/
│   ├── types/index.ts               # Domain interfaces (User, Department, Faculty, Student, Course, Enrollment, Grade, KPIMetric, etc.)
│   └── mock/index.ts                # Mock data, KPI arrays, chart datasets, demoCredentials
├── lib/                             # Empty (reserved for utilities)
├── types/                           # Empty (actual types currently in data/types/index.ts)
└── public/                          # Static assets (favicon.ico + Next template SVGs)
```

## Authentication & RBAC (`middleware.ts`, `lib/auth.ts` & `app/(auth)/login/page.tsx`)

- **Public routes**: `/` (interactive portal landing page) and `/login` load without requiring authentication.
- **Protected matcher**: `["/dashboard/:path*"]` — unauthenticated requests redirect to `/login?callbackUrl=<pathname>`.
- **Cookie**: `riphah_auth` storing URL-encoded JSON `{"email": string, "role": string, "name"?: string}`.
  - Missing or malformed cookie redirects to `/login?callbackUrl=<pathname>` (and clears invalid cookie).
- **Shared RBAC helpers (`lib/auth.ts`)**: `hasRouteAccess`, `getAuthorizedRedirect`, `parseAuthCookie`, `setClientAuthCookie`, `clearClientAuthCookie`, `middlewareRedirect`.
  - `admin`: all dashboards (`/dashboard/admin`, `/dashboard/faculty`, `/dashboard/student`, `/dashboard/department`, `/dashboard/analytics`).
  - `faculty`: `/dashboard/faculty`.
  - `student`: `/dashboard/student`.
  - `department_head`: `/dashboard/department`.
  - Wrong-role access redirects to the role's default dashboard (`/dashboard/admin`, `/dashboard/faculty`, `/dashboard/student`, or `/dashboard/department/cs`).
- **Demo Credentials** (`demoCredentials` in `data/mock/index.ts`):
  - `admin@university.edu.pk` / `admin123` -> `/dashboard/admin`
  - `faculty@university.edu.pk` / `faculty123` -> `/dashboard/faculty`
  - `student@university.edu.pk` / `student123` -> `/dashboard/student`
  - `dept@university.edu.pk` / `dept123` -> `/dashboard/department/cs`
  - *Note*: `mockUsers` in `data/mock/index.ts` uses `@riphah.edu.pk` emails while `demoCredentials` uses `@university.edu.pk`.

## Architecture & Next.js 16 Conventions

- **Read `node_modules/next/dist/docs/`** before making Next.js framework changes (required by `AGENTS.md`).
- **Next.js 16 `cacheComponents: true` rules**:
  - Async request/params access in Server Components (like `params: Promise<{ deptId: string }>` in `app/dashboard/department/[deptId]/layout.tsx`) must be wrapped in `<Suspense>`.
  - `useSearchParams()` in Client Components (like `app/(auth)/login/page.tsx`) must also be wrapped in `<Suspense>`.
- **Sub-dashboard layout pattern**:
  - Each dashboard has a `layout.tsx` rendering `DashboardLayout` with role-specific `sidebarItems`, `dashboardTitle`, and `dashboardSubtitle`.
  - Current `page.tsx` files are `"use client"` components consuming `Card`, `KPICard`, `MetricChart`, and mock data from `@/data/mock`.

## Design System (`app/globals.css`)

- **Theme Source**: Styled after `https://www.mmt-consulting.com/` (light-mode-first `#FFFFFF` / `#F3F7FF` surfaces with deep-navy `#071433` accents, plus full toggleable dark mode `#0B1120` / `#0F172A` / `#1E293B`).
- **Dark Mode Switching**: Tailwind v4 `@custom-variant dark` (`.dark` / `[data-theme="dark"]` in `app/globals.css`), pre-hydration init script in `app/layout.tsx` (persisted via `localStorage` `'theme'` with `prefers-color-scheme` fallback), and `components/shared/ui/ThemeToggle.tsx` mounted in `Header.tsx`, `app/page.tsx`, and `app/(auth)/login/page.tsx`.
- **Brand Palette**:
  - Primary Cobalt Blue: `#0C54CD` (`--color-primary-600`, hover `#0A3F9E`), Primary Ink `#0A1B3D`, Muted `#56657F`, Hairline Border `#DFE8F8`.
  - Teal / Mint Accents: `#02BF8F` (`--color-teal-500`), `#37DE68` (`--color-mint-500`), `#047857` (`--color-success-600`).
  - Status: Success `#02BF8F`, Warning `#D97706`, Error `#DC2626`, Info `#0C54CD`.
  - Surfaces: Light `#FFFFFF` (main/cards) / `#F3F7FF` (soft shell/sections) / `#071433` (deep navy footer/panels); Dark (`.dark` / `[data-theme="dark"]`) `#0B1120` (main) / `#0F172A` (soft) / `#1E293B` (cards) / `#334155` (borders).
  - Helper classes in `app/globals.css`: `.mmt-hero-glow`, `.mmt-navy-panel`, `.mmt-gradient-text`, `.mmt-cta-banner`.
- **Typography Utility Classes** (`app/globals.css` & `app/layout.tsx`):
  - Headings (`h1`–`h4`) default to `Sora` (`400, 600, 700, 800`, `-0.02em` tracking); `body` defaults to `Inter` (`300–700`); `.text-eyebrow` and `.text-telemetry` use `JetBrains Mono` (`400, 500, 600`).
  - `.text-hero` (`3.5rem`, Sora, 800), `.text-section` (`2.25rem`, Sora, 700), `.text-card-title` (`1.15rem`, Sora, 700), `.text-eyebrow` (`0.75rem`, JetBrains Mono, 600, uppercase), `.text-telemetry` (`0.75rem`, JetBrains Mono, 500), `.text-kpi` (`2.5rem`, Sora, 800).
- **Chart Palette & Interactive Features** (`MetricChart.tsx`, `lib/chartFilters.ts`): `#0C54CD`, `#02BF8F`, `#37DE68`, `#7C3AED`, `#D97706`, `#DC2626`, `#0A1B3D` (with `#DFE8F8` gridlines and `#071433` tooltips). Includes built-in `7D` / `30D` / `MTD` / `YTD` time-range filters and plain-English `"How it's calculated"` formula tooltips.

## Known Gaps & Implementation Notes

Keep these in mind when extending the codebase:
1. **Unbuilt sub-routes**: Sidebar links in all 5 layouts reference sub-pages (e.g., `/dashboard/admin/users`, `/dashboard/faculty/courses`, `/dashboard/student/grades`, `/dashboard/department/cs/faculty`, `/dashboard/analytics/reports`, plus `/forgot-password` in `login/page.tsx`) that do not exist yet.
2. **Department route dynamicism**: `app/dashboard/department/[deptId]/layout.tsx` hardcodes `/dashboard/department/cs/...` hrefs in `departmentNavItems`, and `page.tsx` displays static CS mock data regardless of `deptId`.
3. **Header / Sidebar interactivity**:
   - `Header.tsx` displays a hardcoded `"AU" / "Admin User"` badge and static notification dot rather than reading the active user/notifications.
   - `DashboardLayout.tsx` manages `sidebarOpen`, while `Header.tsx`'s mobile menu button is not yet wired to toggle it (and `Sidebar.tsx` has an unused local `open` state).
4. **Login `callbackUrl`**: `app/(auth)/login/page.tsx` reads `callbackUrl` from search params but currently always redirects to `user.redirect` on login.
5. **Data duplication**: `app/dashboard/analytics/page.tsx` defines inline chart arrays and `analyticsKPIs` even though matching exports already exist in `data/mock/index.ts`.
6. **Metadata assets**: `app/layout.tsx` references `/favicon-16x16.png`, `/apple-touch-icon.png`, and `/site.webmanifest`, which are not yet in `public/`.
