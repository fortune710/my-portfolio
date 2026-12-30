'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const TABS = [
  { href: '/admin/hero', label: 'Hero' },
  { href: '/admin/now', label: 'Now' },
  { href: '/admin/experience', label: 'Experience' },
  { href: '/admin/projects', label: 'Projects' },
  { href: '/admin/about', label: 'About' },
  { href: '/admin/artists', label: 'Artists' },
  { href: '/admin/contact', label: 'Contact' },
] as const;

export function AdminTabs() {
  const pathname = usePathname();

  return (
    <nav className="admin-tabs" aria-label="CMS sections">
      {TABS.map((tab) => {
        const active =
          pathname === tab.href || pathname.startsWith(`${tab.href}/`);
        return (
          <Link
            key={tab.href}
            href={tab.href}
            aria-current={active ? 'page' : undefined}
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
