---
name: routing-structure
description: URL routing conventions for the multi-sub-dashboard Riphah University application
metadata:
  type: project
---

# Routing Structure

**Why:** Consistent, predictable URLs for all sub-dashboards with proper role-based access.

**How to apply:** Follow these patterns when creating new routes or navigation links.

## Route Groups (App Router)
```
/(app)/                    # Public pages (landing, auth)
/(app)/dashboard/          # All protected dashboard routes
  /admin/                   # Admin dashboard
    layout.tsx              # Admin shell (sidebar + header)
    page.tsx                # Admin overview
    /analytics/             # Admin analytics
    /users/                 # User management
    /settings/              # Admin settings
  
  /faculty/                 # Faculty dashboard
    layout.tsx
    page.tsx                # Faculty overview
    /courses/               # Course management
    /students/              # Student roster
    /grades/                # Grading tools
  
  /student/                 # Student dashboard
    layout.tsx
    page.tsx                # Student overview
    /schedule/              # Class schedule
    /grades/                # Student grades
    /profile/               # Student profile
  
  /department/[deptId]/     # Department dashboards (dynamic)
    layout.tsx
    page.tsx                # Department overview
    /faculty/               # Department faculty
    /courses/               # Department courses
    /analytics/             # Department analytics
  
  /analytics/               # Cross-cutting analytics
    layout.tsx
    page.tsx                # Analytics overview
    /reports/               # Generated reports
    /realtime/              # Real-time metrics
```

## Navigation Patterns
- **Sidebar:** Persistent per-dashboard navigation (desktop)
- **Mobile:** Collapsible drawer with same items
- **Breadcrumbs:** On all nested pages
- **Tabs:** For sibling views within same section

## Link Generation
- Use `next/link` with `href` for client-side navigation
- Prefer relative paths within same dashboard group
- Use route groups to share layouts without URL segments

## Middleware Protection
- Protect all `/dashboard/*` routes
- Redirect unauthenticated to `/login`
- Redirect wrong-role to appropriate dashboard or `/unauthorized`

## Related Memories
- [[sub-dashboard-architecture]] - Overall architecture
- [[project-overview]] - High-level context