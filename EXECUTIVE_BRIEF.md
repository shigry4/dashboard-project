# Riphah University Dashboard — Executive Brief

**Date:** December 16, 2026  
**Project:** Riphah University Multi-Sub-Dashboard Application  
**Status:** ✅ Feature-complete — All 5 dashboards operational with unified data source, auth, RBAC, and narrative storytelling

---

## 1. Project Overview

A Next.js 16.5 (App Router) + React 19 + TypeScript dashboard suite for Riphah University with **5 distinct role-based portals** under `/dashboard/*`:

| Dashboard | Route | Primary User | Key Features |
|-----------|-------|--------------|--------------|
| **Admin** | `/dashboard/admin` | University leadership | Executive KPIs, department management, capacity planning, analytics drill-downs |
| **Faculty** | `/dashboard/faculty` | Teaching staff | Course management, gradebook, student roster, schedule, analytics |
| **Student** | `/dashboard/student` | Students | Grades, timetable, progress tracker, resources, profile |
| **Department** | `/dashboard/department/[deptId]` | Department Heads | Faculty roster, courses, students, budget, program analytics |
| **Analytics** | `/dashboard/analytics` | All (role-filtered) | Enrollment trends, academic performance, faculty metrics, financials, reports |

**Design System:** Tailwind CSS v4, Inter/Sora/JetBrains Mono fonts, CSS custom properties for light/dark mode, Recharts for visualizations.

---

## 2. Completed Features (This Cycle)

### 2.1 Authentication & Role-Based Access Control
- **Cookie-based session** (`riphah_auth`) with `httponly`-ready structure
- **Middleware** (`middleware.ts`) enforces RBAC on all `/dashboard/*` routes
- **Unauthorized page** (`/unauthorized`) — shows user's role, allowed dashboard, and one-click redirect
- **Login page** (`/login`) — demo credential selector, `callbackUrl` support, immediate redirect on success
- **Sign-out** — instant cookie clear + `window.location.href="/"` (no intermediate page)
- **Cross-tab sync** — custom `riphah:auth-change` event keeps all tabs in sync

### 2.2 Dynamic Profile in Navbar
- Replaces "Sign In" button everywhere once authenticated
- Shows avatar (initials), name, email, role badge
- Dropdown with Settings, Profile, Sign Out
- Listens for `riphah:auth-change` — updates instantly across tabs

### 2.3 Unified Data Source (`data/mock/index.ts`)
- **`MASTER_DEPARTMENTS`** — 8 departments, 9,404 students, 244 faculty — single source of truth
- All KPIs, charts, and derived tables computed from master
- `adminDepartmentRows` in `data/mock/sections.ts` derives from master
- Demo credentials aligned to `@riphah.edu.pk` domain

### 2.4 StoryFlow — Narrative Analytics Across All Dashboards
Reusable component (`components/shared/ui/StoryFlow.tsx`) with **3 variants**:
| Variant | Used In |
|---------|---------|
| `timeline` | Admin, Faculty, Student dashboards |
| `cards` | Analytics, Department dashboards |
| `numbered` | Available for future use |

Each dashboard has role-specific story steps (4–5 steps) answering: *What's happening? → Why? → What's driving it? → What should we do?*

### 2.5 DataAsOf Component
Reusable "Data as of [date]" badge on every dashboard page — consistent freshness indicator.

### 2.6 Professional Admin Departments Table (`/dashboard/admin/departments`)
- **Gradient utilization bars** (0–100%) with percentage labels
- **Centered numeric columns** (Faculty, Students, Courses, Budget) with tabular-nums
- **Interactive charts** (2 per row): Capacity Utilization (bar), Budget vs Students (composed bar+line), Status Breakdown (pie with click-to-filter)
- **Search + status filter** with reset chip
- **Row click → department detail** (`/dashboard/department/[deptId]`)
- **Add Department modal** with full validation
- **Hover actions**: View, Edit

### 2.7 Interactive Charts Everywhere
`MetricChart` component supports `onDataPointClick` for all types (bar, line, area, pie, composed)
- Admin: click department bar → drill to department dashboard
- Analytics: click pie slice → filters table + other charts
- Department: click program bar → program detail

### 2.8 Enhanced KPI Cards
All KPICards now include: `formula`, `periodLabel`, `source`, `target`, `status` — transparent methodology.

### 2.9 Collapsible Sidebar
- Toggle button in header
- Icon-only mode with tooltips
- Content area transitions smoothly (`DashboardLayout`)

---

## 3. Architecture Highlights

```
app/
├── dashboard/
│   ├── admin/              # Admin dashboard + departments sub-page
│   ├── faculty/            # Faculty dashboard + sub-pages
│   ├── student/            # Student dashboard + sub-pages
│   ├── department/[deptId]/# Dynamic department dashboards
│   └── analytics/          # Analytics dashboard + 5 section pages
├── (auth)/
│   ├── login/page.tsx      # Demo login with callbackUrl
│   └── unauthorized/page.tsx
├── layout.tsx              # Root layout, fonts, Navbar
├── globals.css             # Tailwind v4 + design tokens
└── page.tsx                # Landing page with dashboard cards

components/
├── shared/
│   ├── ui/                 # Card, KPICard, Modal, PageHeader, ThemeToggle, StoryFlow, DataAsOf
│   ├── layout/             # Navbar, Sidebar, Header, DashboardLayout
│   └── charts/             # MetricChart (Recharts wrapper)
├── admin/                  # ExecutiveBrief, GlobalFiltersBar
└── [role]/                 # Role-specific components

data/
├── mock/
│   ├── index.ts            # MASTER_DEPARTMENTS + all derived data
│   └── sections.ts         # Supplementary section data (derives from master)
└── types.ts                # TypeScript interfaces

lib/
├── auth.ts                 # Cookie helpers, getAuthorizedRedirect, AUTH_CHANGE_EVENT
└── utils.ts                # cn() helper

middleware.ts               # RBAC enforcement
```

---

## 4. Data Integrity: Single Source of Truth

| Metric | Value | Source |
|--------|-------|--------|
| Departments | 8 | `MASTER_DEPARTMENTS.length` |
| Total Students | 9,404 | `reduce(studentCount)` |
| Total Faculty | 244 | `reduce(facultyCount)` |
| Campuses | 5 | Islamabad, Lahore, Faisalabad, Rawalpindi, Karachi |
| Student:Faculty Ratio | 1:39 | Computed from totals |

All KPIs, charts, and section tables **derive from `MASTER_DEPARTMENTS`** — no duplicate hardcoded numbers.

---

## 5. Demo Credentials (for testing)

| Role | Email | Password | Redirect |
|------|-------|----------|----------|
| Admin | `admin@riphah.edu.pk` | `admin123` | `/dashboard/admin` |
| Faculty | `faculty.cs@riphah.edu.pk` | `faculty123` | `/dashboard/faculty` |
| Student | `student001@riphah.edu.pk` | `student123` | `/dashboard/student` |
| Dept Head | `dept.cs@riphah.edu.pk` | `dept123` | `/dashboard/department/cs` |

---

## 6. Recent Commits

```
8d20630 working on dashboard
69a56b0 working on dashboard
69eedd2 working on dashboard
c6a6c50 working on dashboard
311b045 working
```

---

## 7. Verification Checklist

- [x] `npm run build` — compiles cleanly (TypeScript strict)
- [x] `npm run lint` — no errors
- [x] Auth flow: login → redirect to intended dashboard → profile appears in navbar
- [x] RBAC: faculty cannot access admin, student cannot access faculty, etc. → `/unauthorized`
- [x] Sign out → immediate redirect to `/`
- [x] Cross-tab sync: login in one tab → profile updates in other tabs
- [x] StoryFlow renders on all 5 dashboards with correct variant
- [x] Admin departments table: professional styling, interactive charts, search/filter
- [x] All data derives from `MASTER_DEPARTMENTS`
- [x] All KPICards show formula, source, target, status

---

## 8. Next Steps (If Needed)

1. **Real authentication** — Replace demo cookie with NextAuth.js or custom JWT + DB
2. **API layer** — Connect mock data to real endpoints (tRPC / REST)
3. **RBAC granularity** — Add permissions matrix (view/edit/delete per resource)
4. **Audit logging** — Track admin actions (department create, grade changes)
5. **Export/Reports** — PDF/XLSX generation for analytics pages
6. **Mobile PWA** — Service worker, offline shell, install prompt
7. **Internationalization** — Urdu/English locale support
8. **Tests** — Vitest + Playwright for critical flows

---

**Prepared for:** Manager Review  
**Author:** Ali Shigry + Claude Code  
**Repository:** `F:\dashboard\riphah-dashboard`