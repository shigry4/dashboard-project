---
name: project-overview
description: Riphah University Dashboard - multi-sub-dashboard project structure and goals
metadata:
  type: project
---

# Riphah University Dashboard

**Why:** This is a multi-sub-dashboard application for Riphah University, designed to serve different departments/roles with separate dashboard views under one unified application.

**How to apply:** Use this as the central reference for project architecture, sub-dashboard organization, and development conventions.

## Project Structure
- **Framework:** Next.js 16.5.0 with React 19.3.1
- **Styling:** Tailwind CSS 4.3.3 with Turbopack
- **Language:** TypeScript (strict mode)
- **Font:** Inter (sans), Sora (display), JetBrains Mono (mono)

## Sub-Dashboards Planned
1. **Admin Dashboard** - University administration overview
2. **Faculty Dashboard** - Faculty-specific metrics and tools
3. **Student Dashboard** - Student portal and analytics
4. **Department Dashboard** - Per-department views
5. **Analytics Dashboard** - Cross-cutting analytics and reporting

## Key Conventions
- App Router (Next.js 13+)
- Path aliases: `@/*` maps to project root
- Tailwind CSS v4 with `@import "tailwindcss"` syntax
- Custom font configuration via `next/font/google`

## Related Memories
- [[sub-dashboard-architecture]] - How sub-dashboards are organized
- [[styling-conventions]] - Tailwind and design system setup
- [[routing-structure]] - URL structure for multi-dashboard app