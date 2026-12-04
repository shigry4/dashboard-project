# Riphah University Dashboard - Project Structure

## Overview
This is a multi-sub-dashboard application for Riphah University built with Next.js 16.5.0, React 19.3.1, TypeScript, and Tailwind CSS 4.3.3.

## Project Structure

```
riphah-dashboard/
├── .claude/
│   └── projects/
│       └── F--dashboard-riphah-dashboard/
│           └── memory/
│               ├── MEMORY.md                 # Memory index
│               ├── project-overview.md       # Project overview
│               ├── sub-dashboard-architecture.md  # Architecture docs
│               ├── styling-conventions.md    # Design system docs
│               └── routing-structure.md      # Routing docs
├── app/
│   ├── (auth)/                               # Auth route group (placeholder)
│   ├── dashboard/
│   │   ├── admin/
│   │   │   ├── layout.tsx                    # Admin dashboard layout
│   │   │   └── page.tsx                      # Admin overview page
│   │   ├── faculty/
│   │   │   ├── layout.tsx                    # Faculty dashboard layout
│   │   │   └── page.tsx                      # Faculty overview page
│   │   ├── student/
│   │   │   ├── layout.tsx                    # Student dashboard layout
│   │   │   └── page.tsx                      # Student overview page
│   │   ├── department/
│   │   │   └── [deptId]/
│   │   │       ├── layout.tsx                # Department dashboard layout (dynamic)
│   │   │       └── page.tsx                  # Department overview page
│   │   ├── analytics/
│   │   │   ├── layout.tsx                    # Analytics dashboard layout
│   │   │   └── page.tsx                      # Analytics overview page
│   ├── globals.css                           # Global styles with Tailwind v4
│   ├── layout.tsx                            # Root layout with fonts
│   └── page.tsx                              # Landing page with dashboard cards
├── components/
│   ├── shared/
│   │   ├── ui/
│   │   │   ├── Card.tsx                      # Card components
│   │   │   └── KPICard.tsx                   # KPI metric cards
│   │   ├── layout/
│   │   │   ├── Sidebar.tsx                   # Responsive sidebar navigation
│   │   │   ├── Header.tsx                    # Top header with breadcrumbs
│   │   │   └── DashboardLayout.tsx           # Combined dashboard layout
│   │   └── charts/
│   │       └── MetricChart.tsx               # Recharts wrapper component
│   ├── admin/                                # Admin-specific components (empty)
│   ├── faculty/                              # Faculty-specific components (empty)
│   ├── student/                              # Student-specific components (empty)
│   ├── department/                           # Department-specific components (empty)
│   └── analytics/                            # Analytics-specific components (empty)
├── lib/                                      # Utility functions (empty)
├── types/                                    # TypeScript types (empty)
├── public/                                   # Static assets
├── package.json
├── tsconfig.json
├── next.config.ts
├── tailwind.config.ts
└── README.md
```

## Sub-Dashboards

1. **Admin Dashboard** (`/dashboard/admin`)
   - University administration overview
   - Enrollment analytics, faculty management, system settings
   - KPIs: Total Students, Active Faculty, Departments, Campuses

2. **Faculty Dashboard** (`/dashboard/faculty`)
   - Course management, grading tools, student roster
   - KPIs: Active Courses, Total Students, Pending Grades, Office Hours

3. **Student Dashboard** (`/dashboard/student`)
   - Personal schedule, grades, academic progress, resources
   - KPIs: Current GPA, Credits Earned, Attendance, Courses This Term

4. **Department Dashboard** (`/dashboard/department/[deptId]`)
   - Department-level analytics, faculty oversight, curriculum management
   - Dynamic route for different departments (CS, Engineering, Business, etc.)
   - KPIs: Faculty Members, Active Courses, Enrolled Students, Budget Utilization

5. **Analytics Dashboard** (`/dashboard/analytics`)
   - Cross-department analytics, real-time metrics, custom reports
   - KPIs: Total Enrollment, Graduation Rate, Retention Rate, Faculty Ratio

## Key Features

- **Shared Layout System**: Consistent sidebar navigation, header, and breadcrumbs across all dashboards
- **Responsive Design**: Mobile-friendly with collapsible sidebar
- **Dark Mode Support**: System preference + manual toggle ready
- **Data Visualization**: Recharts integration with consistent styling
- **TypeScript Strict Mode**: Full type safety
- **Tailwind CSS v4**: Modern CSS-first configuration
- **App Router**: Next.js 13+ App Router with route groups
- **Dynamic Routes**: Department dashboard uses dynamic `[deptId]` parameter

## Design System

### Colors
- Primary: Deep Navy Blue (`#0A3D62`) - Riphah University brand
- Accent: Gold/Amber (`#E5A93C`) - Highlights & CTAs
- Status: Green (success), Amber (warning), Red (error), Blue (info)

### Typography
- Body: Inter
- Headings/Display: Sora
- Data/Metrics/Code: JetBrains Mono

### Font Scale
- Hero: 3.5rem (56px)
- Section: 2.25rem (36px)
- Card Title: 1.25rem (20px)
- Body: 1rem (16px)
- Telemetry: 0.75rem (12px)
- KPI: 2.5rem (40px)

## Development Commands

```bash
# Development
npm run dev

# Build
npm run build

# Production
npm run start

# Lint
npm run lint
```

## Next Steps

1. Add authentication (NextAuth.js or custom)
2. Implement API routes for data fetching
3. Add real data connections (database, CMS)
4. Create department-specific sub-pages
5. Add user roles and permissions
6. Implement real-time features (WebSockets)
7. Add export functionality (PDF, CSV)
8. Create comprehensive test suite