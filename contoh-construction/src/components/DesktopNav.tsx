'use client';

import Link from 'next/link';
import { navLinks } from './nav-links';
import { useActiveNav } from './use-active-nav';

export function DesktopNav() {
  const active = useActiveNav();
  return (
    <nav aria-label="Menu utama" className="hidden lg:block">
      <ul className="flex items-center gap-1 rounded-full bg-foreground/8 p-1 whitespace-nowrap">
        {navLinks.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              aria-current={l.href === active ? 'page' : undefined}
              className="inline-flex min-h-10 items-center rounded-full px-4.5 font-semibold text-foreground/80 transition hover:text-foreground aria-[current=page]:bg-foreground aria-[current=page]:text-background"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
