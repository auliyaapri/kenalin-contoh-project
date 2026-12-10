'use client';

// Header satu halaman: link ke section (#anchor), sticky, menu HP berupa panel.
import { useEffect, useState } from 'react';
import { Logo } from './Logo';
import { ThemeToggle } from './ThemeToggle';
import { navLinks } from '@/data/site';
import { buildWhatsAppLink, generalMessage } from '@/lib/whatsapp';

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  // Navbar aktif: section yang sedang berada di tengah layar
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1));
    const els = ids.map((id) => document.getElementById(id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(`#${e.target.id}`);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    // Di atas section pertama (hero) tidak ada yang aktif
    const onScroll = () => {
      const first = els[0];
      if (first && first.getBoundingClientRect().top > window.innerHeight * 0.5) setActive('');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <header className="sticky top-0 z-30 bg-background/85 backdrop-blur-md border-b border-line">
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
                  aria-current={active === l.href ? 'location' : undefined}
                  className="flex min-h-11 items-center rounded-full px-4 text-sm font-medium text-muted transition-colors hover:bg-surface-2 hover:text-foreground aria-[current=location]:bg-foreground aria-[current=location]:text-background"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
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
                aria-current={active === l.href ? 'location' : undefined}
                className="flex min-h-13 items-center gap-4 border-b border-line font-display text-lg font-semibold aria-[current=location]:text-accent"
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
