'use client';

// Header satu halaman: link ke section (#anchor), sticky, menu HP berupa panel.
import { useState } from 'react';
import { Logo } from './Logo';
import { navLinks } from '@/data/site';
import { buildWhatsAppLink, generalMessage } from '@/lib/whatsapp';

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-background/85 backdrop-blur-md sm:rounded-t-[1.75rem] lg:rounded-t-[2.25rem]">
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-4">
        <a href="#beranda" className="flex min-h-11 items-center" aria-label="Contoh Construction, ke atas">
          <Logo />
        </a>
        <nav aria-label="Menu utama" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="flex min-h-11 items-center rounded-full px-4 text-sm font-medium text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={buildWhatsAppLink(generalMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-11 items-center rounded-full bg-accent px-6 text-sm font-medium text-accent-ink transition hover:brightness-110 sm:inline-flex"
          >
            Hubungi kami
            <span className="sr-only"> lewat WhatsApp (tab baru)</span>
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="menu-hp"
            onClick={() => setOpen((v) => !v)}
            className="grid size-11 place-items-center rounded-full border border-line lg:hidden"
          >
            <span className="sr-only">{open ? 'Tutup menu' : 'Buka menu'}</span>
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="size-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            >
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </div>
      <nav id="menu-hp" aria-label="Menu HP" hidden={!open} className="border-t border-line lg:hidden">
        <ul className="wrap py-2">
          {navLinks.map((l, i) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex min-h-13 items-center gap-4 border-b border-line font-display text-lg font-semibold"
              >
                <span className="w-6 text-xs font-medium text-muted">0{i + 1}</span>
                {l.label}
              </a>
            </li>
          ))}
          <li className="py-4">
            <a
              href={buildWhatsAppLink(generalMessage)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex min-h-12 items-center justify-center rounded-full bg-accent font-medium text-accent-ink"
            >
              Hubungi kami via WhatsApp
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
