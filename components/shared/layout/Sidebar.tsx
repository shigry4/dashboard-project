"use client";

import { ReactNode, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface SidebarProps {
  items: NavItem[];
  title: string;
  logo?: ReactNode;
  className?: string;
}

interface NavItem {
  label: string;
  href: string;
  icon?: ReactNode;
  children?: NavItem[];
  badge?: string;
}

export function Sidebar({ items, title, logo, className = "" }: SidebarProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <aside className={`fixed inset-y-0 left-0 z-50 w-64 transform bg-white dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800 transition-transform duration-200 ease-in-out lg:translate-x-0 ${className}`} role="navigation" aria-label="Main navigation">
      <div className="flex h-16 items-center justify-between px-4 border-b border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center gap-2">
          {logo || (
            <span className="font-display text-xl font-bold text-zinc-900 dark:text-white">
              Riphah
            </span>
          )}
        </div>
        <button
          className="lg:hidden p-2 rounded-md text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:text-white dark:hover:bg-zinc-800"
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

      <nav className="flex-1 overflow-y-auto p-4 space-y-1" aria-label="Sidebar navigation">
        {items.map((item) => (
          <NavItem key={item.href} item={item} pathname={pathname} />
        ))}
      </nav>
    </aside>
  );
}

function NavItem({ item, pathname }: { item: NavItem; pathname: string }) {
  const isActive = pathname === item.href || (item.children && item.children.some((c) => pathname.startsWith(c.href)));
  const [expanded, setExpanded] = useState(item.children ? isActive : false);

  if (item.children && item.children.length > 0) {
    return (
      <details className="group" open={expanded} onToggle={() => setExpanded(!expanded)}>
        <summary className="flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-lg cursor-pointer transition-colors
          {isActive
            ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300'
            : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white'}">
          {item.icon && <span className="h-5 w-5 flex-shrink-0">{item.icon}</span>}
          <span className="flex-1 truncate">{item.label}</span>
          <svg className={`h-4 w-4 transition-transform ${expanded ? 'rotate-90' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </summary>
        <ul className="mt-1 ml-6 space-y-0.5 border-l border-zinc-200 dark:border-zinc-800 pl-3">
          {item.children.map((child) => (
            <li key={child.href}>
              <Link
                href={child.href}
                className={`flex items-center gap-2 px-3 py-2 text-sm rounded-lg transition-colors
                  ${pathname === child.href
                    ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300 font-medium'
                    : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white'}`}
              >
                {child.icon && <span className="h-4 w-4 flex-shrink-0">{child.icon}</span>}
                <span className="truncate">{child.label}</span>
                {child.badge && (
                  <span className="ml-auto px-1.5 py-0.5 text-xs font-medium bg-primary-100 text-primary-700 rounded-full dark:bg-primary-900/30 dark:text-primary-300">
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
      className={`flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-lg transition-colors
        ${isActive
          ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300'
          : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white'}`}
    >
      {item.icon && <span className="h-5 w-5 flex-shrink-0">{item.icon}</span>}
      <span className="truncate">{item.label}</span>
      {item.badge && (
        <span className="ml-auto px-1.5 py-0.5 text-xs font-medium bg-primary-100 text-primary-700 rounded-full dark:bg-primary-900/30 dark:text-primary-300">
          {item.badge}
        </span>
      )}
    </Link>
  );
}