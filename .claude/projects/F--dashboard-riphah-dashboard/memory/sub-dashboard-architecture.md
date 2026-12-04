---
name: sub-dashboard-architecture
description: Architecture for multi-sub-dashboard system with shared layout and routing
metadata:
  type: project
---

# Sub-Dashboard Architecture

**Why:** The dashboard needs to serve multiple user roles (admin, faculty, student, department) with distinct views while sharing common infrastructure (auth, layout, components, API).

**How to apply:** Follow this structure when adding new sub-dashboards or modifying shared components.

## Route Structure
```
/                           # Landing page / role selection
/admin                      # Admin dashboard (protected)
/faculty                    # Faculty dashboard (protected)
/student                    # Student dashboard (protected)
/department/:deptId         # Department dashboards (protected)
/analytics                  # Analytics dashboard (protected)
/api                        # API routes
```

## Shared Layout Pattern
Each sub-dashboard gets its own layout.tsx that:
- Provides sidebar navigation specific to that role
- Includes shared header with user menu, notifications
- Wraps children in consistent container with proper spacing

## Component Organization
```
components/
  shared/           # Used across all dashboards
    ui/             # Base UI components (Button, Card, Table, etc.)
    layout/         # Header, Sidebar, Footer
    charts/         # Chart components using dataviz skill
  admin/            # Admin-specific components
  faculty/          # Faculty-specific components
  student/          # Student-specific components
  department/       # Department-specific components
  analytics/        # Analytics-specific components
```

## Data Fetching Strategy
- Server Components by default for initial data
- Client Components for interactive elements
- SWR/React Query for client-side caching (if needed)
- API routes under `/api/[dashboard]/` for each sub-dashboard

## Authentication & Authorization
- Middleware for route protection
- Role-based access control (RBAC)
- Each sub-dashboard checks user role on layout load

## Related Memories
- [[project-overview]] - High-level project context
- [[routing-structure]] - Detailed routing conventions
- [[styling-conventions]] - Shared styling approach