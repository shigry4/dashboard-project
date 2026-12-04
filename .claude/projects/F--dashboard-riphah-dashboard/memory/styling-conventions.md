---
name: styling-conventions
description: Design system, Tailwind configuration, color palette, and typography for Riphah University Dashboard
metadata:
  type: project
---

# Styling & Design Conventions

**Why:** Ensures consistency across all sub-dashboards with Riphah University branding.

**How to apply:** Use these design tokens, fonts, and patterns across all dashboard components.

## Brand & Palette
- Primary: Deep Navy Blue (`#002B49` / `#0A3D62`) - Riphah University brand
- Accent: Gold/Amber (`#E5A93C` / `#D4AF37`) - Highlight & CTA
- Neutral Surface: Gray scale (`#F8FAFC` to `#0F172A`)
- Status Colors:
  - Success: Green (`#10B981`)
  - Warning: Amber (`#F59E0B`)
  - Error: Red (`#EF4444`)
  - Info: Blue (`#3B82F6`)

## Typography Rules
- **Font Families:**
  - Body: `Inter` (sans)
  - Headings/Display: `Sora` (display)
  - Data/Metrics/Code: `JetBrains Mono` (mono)
- **Scale:**
  - Hero: `3.5rem` / `56px` (Font: Sora, bold)
  - Section Title: `2.25rem` / `36px` (Font: Sora, bold)
  - Card Title: `1.25rem` / `20px` (Font: Sora, semi-bold)
  - Body: `1rem` / `16px` (Font: Inter, normal)
  - Telemetry/Caption: `0.75rem` / `12px` (Font: JetBrains Mono)
  - KPI/Big Number: `2.5rem` / `40px` (Font: Sora, bold)

## Tailwind v4 Setup
- Tailwind v4 import: `@import "tailwindcss";` in `globals.css`
- Custom fonts via `next/font/google` in `layout.tsx`
- Dark mode: System preferred + togglable dark mode class

## Chart & Data Visualization Guidelines
- Follow `dataviz` skill guidelines
- Max 5-7 distinct series per chart
- Accessible contrast ratios (4.5:1 minimum)
- Consistent legend placement (top-right or bottom)

## Related Memories
- [[project-overview]] - Main project context
- [[sub-dashboard-architecture]] - Component structure