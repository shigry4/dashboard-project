"use client";

import { ReactNode, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface SidebarProps {
  items: NavItem[];
  title: string;
  logo?: ReactNode;
  className?: string;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
}

interface NavItem {
  label: string;
  href: string;
  icon?: ReactNode;
  children?: NavItem[];
  badge?: string;
}

export function Sidebar({ items, title, logo, className = "", collapsed = false, onToggleCollapse }: SidebarProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <aside className={`fixed inset-y-0 left-0 z-50 ${collapsed ? "w-20" : "w-64"} transform bg-white dark:bg-[#0F172A] border-r border-[#DFE8F8] dark:border-[#334155] transition-all duration-200 ease-in-out lg:translate-x-0 ${className}`} role="navigation" aria-label="Main navigation">
      <div className="flex h-16 items-center justify-between px-4 border-b border-[#DFE8F8] dark:border-[#334155]">
        <div className="flex items-center gap-2 overflow-hidden">
          {logo || (
            <div className="flex items-center gap-2">
              <span className="font-display text-xl font-extrabold tracking-tight text-[#0A1B3D] dark:text-white">
                {collapsed ? "R" : "Riphah"}
              </span>
              {!collapsed && <span className="h-2 w-2 rounded-full bg-[#02BF8F]" aria-hidden="true" />}
            </div>
          )}
        </div>

        <div className="flex items-center gap-1">
          {onToggleCollapse && (
            <button
              className="hidden lg:flex p-1.5 rounded-lg text-[#56657F] hover:text-[#0A1B3D] hover:bg-[#F3F7FF] dark:text-[#CBD5E1] dark:hover:text-white dark:hover:bg-[#1E293B] transition-colors"
              onClick={onToggleCollapse}
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              <svg className={`h-5 w-5 transition-transform ${collapsed ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
              </svg>
            </button>
          )}

          <button
            className="lg:hidden p-2 rounded-lg text-[#56657F] hover:text-[#0A1B3D] hover:bg-[#F3F7FF] dark:text-[#CBD5E1] dark:hover:text-white dark:hover:bg-[#1E293B]"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto p-3 space-y-1" aria-label="Sidebar navigation">
        {items.map((item) => (
          <NavItem key={item.href} item={item} pathname={pathname} collapsed={collapsed} />
        ))}
      </nav>
    </aside>
  );
}

function NavItem({ item, pathname, collapsed }: { item: NavItem; pathname: string; collapsed: boolean }) {
  const isActive = pathname === item.href || (item.children && item.children.some((c) => pathname.startsWith(c.href)));
  const [expanded, setExpanded] = useState(item.children ? isActive : false);

  if (item.children && item.children.length > 0 && !collapsed) {
    return (
      <details className="group" open={expanded} onToggle={() => setExpanded(!expanded)}>
        <summary className={`flex items-center gap-2 px-3 py-2.5 text-sm font-medium rounded-xl cursor-pointer transition-colors
          ${isActive
            ? 'bg-[#F3F7FF] text-[#0C54CD] border border-[#DFE8F8] dark:bg-[#1E293B] dark:text-[#38BDF8] dark:border-[#334155]'
            : 'text-[#56657F] hover:bg-[#F3F7FF] hover:text-[#0A1B3D] dark:text-[#CBD5E1] dark:hover:bg-[#1E293B] dark:hover:text-white'}`}>
          {item.icon && <span className="h-5 w-5 flex-shrink-0">{item.icon}</span>}
          <span className="flex-1 truncate">{item.label}</span>
          <svg className={`h-4 w-4 transition-transform ${expanded ? 'rotate-90' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </summary>
        <ul className="mt-1 ml-6 space-y-0.5 border-l border-[#DFE8F8] dark:border-[#334155] pl-3">
          {item.children.map((child) => (
            <li key={child.href}>
              <Link
                href={child.href}
                className={`flex items-center gap-2 px-3 py-2 text-sm rounded-xl transition-colors
                  ${pathname === child.href
                    ? 'bg-[#F3F7FF] text-[#0C54CD] dark:bg-[#1E293B] dark:text-[#38BDF8] font-medium'
                    : 'text-[#56657F] hover:bg-[#F3F7FF] hover:text-[#0A1B3D] dark:text-[#CBD5E1] dark:hover:bg-[#1E293B] dark:hover:text-white'}`}
              >
                {child.icon && <span className="h-4 w-4 flex-shrink-0">{child.icon}</span>}
                <span className="truncate">{child.label}</span>
                {child.badge && (
                  <span className="ml-auto px-2 py-0.5 font-mono text-xs font-medium bg-[#F3F7FF] text-[#0C54CD] border border-[#DFE8F8] rounded-full dark:bg-[#1E293B] dark:text-[#38BDF8] dark:border-[#334155]">
                    {child.badge}
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </details>
    );
  }

  return (
    <Link
      href={item.href}
      title={collapsed ? item.label : undefined}
      className={`flex items-center gap-2.5 px-3 py-2.5 text-sm font-medium rounded-xl transition-colors
        ${isActive
          ? 'bg-[#F3F7FF] text-[#0C54CD] border border-[#DFE8F8] dark:bg-[#1E293B] dark:text-[#38BDF8] dark:border-[#334155]'
          : 'text-[#56657F] hover:bg-[#F3F7FF] hover:text-[#0A1B3D] dark:text-[#CBD5E1] dark:hover:bg-[#1E293B] dark:hover:text-white'}`}
    >
      {item.icon && <span className="h-5 w-5 flex-shrink-0">{item.icon}</span>}
      {!collapsed && <span className="truncate">{item.label}</span>}
      {!collapsed && item.badge && (
        <span className="ml-auto px-2 py-0.5 font-mono text-xs font-medium bg-[#F3F7FF] text-[#0C54CD] border border-[#DFE8F8] rounded-full dark:bg-[#1E293B] dark:text-[#38BDF8] dark:border-[#334155]">
          {item.badge}
        </span>
      )}
    </Link>
  );
}