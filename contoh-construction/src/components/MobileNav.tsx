'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faXmark } from '@fortawesome/free-solid-svg-icons';
import { navLinks } from './nav-links';
import { useActiveNav } from './use-active-nav';

export function MobileNav() {
  const active = useActiveNav();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const f = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', f);
    return () => window.removeEventListener('keydown', f);
  }, [open]);
  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="menu-hp"
        aria-label={open ? 'Tutup menu' : 'Buka menu'}
        onClick={() => setOpen((v) => !v)}
        className="grid size-11 place-items-center rounded-full border border-line"
      >
        <FontAwesomeIcon icon={open ? faXmark : faBars} className="size-5" />
      </button>
      <nav
        id="menu-hp"
        aria-label="Menu utama"
        hidden={!open}
        className="absolute inset-x-1.5 top-[calc(100%+0.5rem)] max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-[1.75rem] bg-background text-foreground shadow-[0_18px_50px_rgb(4_21_14/0.35)] sm:inset-x-6"
      >
        <ul className="grid gap-1 p-2.5">
          {navLinks.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                aria-current={l.href === active ? 'page' : undefined}
                className="block rounded-[1.25rem] px-4 py-3.5 font-judul text-[1.35rem] leading-tight font-semibold hover:bg-surface aria-[current=page]:bg-surface aria-[current=page]:text-accent-strong max-[219px]:px-2 max-[219px]:text-[1.05rem]"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
