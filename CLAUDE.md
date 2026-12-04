# Riphah University Dashboard - CLAUDE.md

This file provides guidance to Claude Code when working with this codebase.

## Project Overview

Multi-sub-dashboard application for Riphah University with 5 distinct dashboards:
- Admin Dashboard (/dashboard/admin)
- Faculty Dashboard (/dashboard/faculty)
- Student Dashboard (/dashboard/student)
- Department Dashboard (/dashboard/department/[deptId])
- Analytics Dashboard (/dashboard/analytics)

## Tech Stack

- **Framework**: Next.js 16.5.0 (App Router)
- **React**: 19.3.1
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS 4.3.3 with Turbopack
- **Charts**: Recharts
- **Fonts**: Inter (body), Sora (display), JetBrains Mono (data)

## Project Structure

```
app/
├── dashboard/
│   ├── admin/          # Admin dashboard
│   ├── faculty/        # Faculty dashboard
│   ├── student/        # Student dashboard
│   ├── department/[deptId]/  # Dynamic department dashboards
│   └── analytics/      # Analytics dashboard
├── globals.css         # Tailwind v4 imports + custom styles
├── layout.tsx          # Root layout with font configuration
└── page.tsx            # Landing page with dashboard cards

components/
├── shared/
│   ├── ui/             # Reusable UI components (Card, KPICard)
│   ├── layout/         # Layout components (Sidebar, Header, DashboardLayout)
│   └── charts/         # Chart components (MetricChart)
├── admin/              # Admin-specific components
├── faculty/            # Faculty-specific components
├── student/            # Student-specific components
├── department/         # Department-specific components
└── analytics/          # Analytics-specific components
```

## Key Conventions

### Routing
- All dashboards under `/dashboard/` route group
- Department dashboard uses dynamic `[deptId]` parameter
- Each dashboard has its own `layout.tsx` with sidebar navigation

### Components
- **Server Components** by default for data fetching
- **Client Components** (`"use client"`) for interactive elements
- Shared components in `components/shared/`
- Dashboard-specific components in respective folders

### Styling
- Tailwind v4 with `@import "tailwindcss"` in globals.css
- CSS custom properties for theming (light/dark mode)
- Design tokens defined in `:root` and `@media (prefers-color-scheme: dark)`
- Custom font families via `next/font/google`

### Data Visualization
- Use `MetricChart` component from `components/shared/charts/MetricChart.tsx`
- Follow dataviz skill guidelines for accessibility and consistency
- Default color palette in MetricChart component

### TypeScript
- Strict mode enabled
- Path aliases: `@/*` maps to project root
- Use `as const` for literal types (e.g., trend: "up" as const)

## Memory Files

Project context stored in `.claude/projects/F--dashboard-riphah-dashboard/memory/`:
- `project-overview.md` - High-level project context
- `sub-dashboard-architecture.md` - Architecture patterns
- `styling-conventions.md` - Design system details
- `routing-structure.md` - URL routing conventions

## Development

```bash
npm run dev      # Start development server
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Adding New Sub-Dashboards

1. Create folder under `app/dashboard/[name]/`
2. Add `layout.tsx` with sidebar navigation items
3. Add `page.tsx` with dashboard content
4. Use `DashboardLayout` from `components/shared/layout/DashboardLayout`
5. Define nav items with labels, hrefs, and icons
6. Follow existing patterns for KPIs and charts

## Authentication (Future)

- Middleware for route protection
- Role-based access control (RBAC)
- Each dashboard checks user role on layout load
- Redirect unauthenticated to `/login`
- Redirect wrong-role to appropriate dashboard or `/unauthorized`