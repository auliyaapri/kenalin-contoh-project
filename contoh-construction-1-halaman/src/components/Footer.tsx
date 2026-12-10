import { Logo } from './Logo';
import { navLinks, site } from '@/data/site';

export function Footer() {
  return (
    <footer className="wrap pb-8">
      <div className="flex flex-col gap-8 border-t border-line pt-10 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-xs">
          <Logo />
          <p className="mt-4 text-sm leading-relaxed text-muted">
            {site.subtitle}. {site.tagline}.
          </p>
        </div>
        <nav aria-label="Menu footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="inline-flex min-h-11 items-center text-muted hover:text-foreground">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="mt-8 text-xs text-muted">
        © {new Date().getFullYear()} Contoh Construction · {site.legalName}. Website contoh: semua data dummy, foto
        dari Unsplash.
      </p>
    </footer>
  );
}
