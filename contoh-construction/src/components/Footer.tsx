import Link from 'next/link';
import { categories } from '@/data/products';
import { siteConfig } from '@/lib/config';
import { buildWhatsAppLink, generalMessage } from '@/lib/whatsapp';
import {
  FacebookIcon,
  InstagramIcon,
  MailIcon,
  ThreadsIcon,
  TikTokIcon,
  WhatsAppIcon,
} from './icons';
import { Logo } from './Logo';
import { navLinks } from './nav-links';

const kontak = [
  { teks: siteConfig.waDisplay, href: buildWhatsAppLink(generalMessage), Icon: WhatsAppIcon },
  { teks: 'Instagram', href: siteConfig.instagram, Icon: InstagramIcon },
  { teks: 'Threads', href: siteConfig.threads, Icon: ThreadsIcon },
  { teks: 'TikTok', href: siteConfig.tiktok, Icon: TikTokIcon },
  { teks: 'Facebook', href: siteConfig.facebook, Icon: FacebookIcon },
  { teks: siteConfig.email, href: `mailto:${siteConfig.email}`, Icon: MailIcon },
];
const tautan =
  'inline-flex min-h-10 items-center gap-2.5 leading-snug hover:text-accent-strong hover:underline underline-offset-4';

export function Footer() {
  return (
    <footer className="panel my-[clamp(0.4rem,0.9vw,0.9rem)] bg-surface">
      <div className="wrap grid gap-9 py-12 sm:grid-cols-2 lg:grid-cols-[minmax(0,5fr)_repeat(3,minmax(0,3fr))]">
        <div className="min-w-0">
          <Logo />
          <p className="mt-4 max-w-[40ch] leading-relaxed text-muted">{siteConfig.address}</p>
          <a
            href={siteConfig.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${tautan} font-semibold`}
          >
            Buka di Google Maps
            <span className="sr-only"> (tab baru)</span>
          </a>
        </div>
        <nav aria-label="Menu bawah">
          <ul>
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={tautan}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Kategori">
          <ul>
            {categories.map((c) => (
              <li key={c.slug}>
                {/* Muat ulang penuh supaya kategorinya terbaca walau sudah di halaman Proyek */}
                <a href={`/proyek/?kategori=${c.slug}`} className={tautan}>
                  {c.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="min-w-0">
          {kontak.map(({ teks, href, Icon }) => (
            <li key={teks}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${tautan} break-all`}
              >
                <Icon className="size-4.5 shrink-0" />
                {teks}
                <span className="sr-only"> (tab baru)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="wrap pr-20 pb-7 text-[0.95rem] text-muted">
        © {new Date().getFullYear()} {siteConfig.name}. Website contoh: nama, alamat, dan pekerjaan
        di sini karangan, foto dari Unsplash.
      </p>
    </footer>
  );
}
