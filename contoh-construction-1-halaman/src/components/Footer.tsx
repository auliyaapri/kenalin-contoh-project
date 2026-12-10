// Footer website contoh: CTA besar, angka (dummy), kolom tautan, kontak, sosial media, wordmark raksasa.
import { FacebookIcon, InstagramIcon, ThreadsIcon, TikTokIcon, WhatsAppIcon } from './icons';
import { Logo } from './Logo';
import { services } from '@/data/services';
import { navLinks, site } from '@/data/site';
import { siteConfig } from '@/lib/config';
import { buildWhatsAppLink, generalMessage } from '@/lib/whatsapp';

// Angka contoh untuk website dummy (bukan data asli)
const stats = [
  { value: '150+', label: 'Proyek selesai' },
  { value: '12', label: 'Tahun pengalaman' },
  { value: '5', label: 'Kota terlayani' },
  { value: '4.9', label: 'Rating klien' },
];

const socials = [
  { href: site.social.instagram, label: 'Instagram', Icon: InstagramIcon },
  { href: site.social.tiktok, label: 'TikTok', Icon: TikTokIcon },
  { href: site.social.threads, label: 'Threads', Icon: ThreadsIcon },
  { href: site.social.facebook, label: 'Facebook', Icon: FacebookIcon },
];

const col = 'text-xs font-medium tracking-[0.16em] text-white/50 uppercase';
const link = 'inline-flex min-h-10 items-center text-sm text-white/80 transition-colors hover:text-white';

export function Footer() {
  return (
    <footer className="overflow-hidden bg-night text-white">
      {/* CTA */}
      <div className="wrap border-b border-white/10 py-16 sm:py-20">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className={col}>Mulai proyek Anda</p>
            <p className="mt-4 max-w-2xl font-display text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-5xl">
              Punya rencana membangun? <span className="text-[#e4c3a6]">Mari bicarakan.</span>
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={buildWhatsAppLink(generalMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full bg-[#e4c3a6] px-7 text-sm font-semibold text-[#23211f] transition hover:brightness-105"
            >
              <WhatsAppIcon className="size-5" />
              Chat WhatsApp
              <span className="sr-only"> (tab baru)</span>
            </a>
            <a
              href="#kontak"
              className="inline-flex min-h-13 items-center justify-center rounded-full border border-white/25 px-7 text-sm font-medium transition hover:bg-white hover:text-[#23211f]"
            >
              Jadwalkan survei gratis
            </a>
          </div>
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-night px-4 py-6 sm:px-6">
              <dd className="font-display text-3xl font-semibold sm:text-4xl">{s.value}</dd>
              <dt className="mt-1 text-xs text-white/60 sm:text-sm">{s.label}</dt>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-[11px] text-white/40">*Angka contoh untuk website demo.</p>
      </div>

      {/* Kolom */}
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] lg:gap-12">
        <div>
          <Logo light />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/65">
            {site.legalName}. Kontraktor bangun rumah, renovasi, dan interior di {site.area}. {site.tagline}.
          </p>
          <ul className="mt-6 flex gap-2" aria-label="Media sosial">
            {socials.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid size-11 place-items-center rounded-full border border-white/15 text-white/80 transition hover:border-white hover:text-white"
                >
                  <Icon className="size-[18px]" />
                  <span className="sr-only">{label} (tab baru)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Layanan">
          <p className={col}>Layanan</p>
          <ul className="mt-4">
            {services.map((s) => (
              <li key={s.id}>
                <a href="#layanan" className={link}>
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Menu footer">
          <p className={col}>Jelajahi</p>
          <ul className="mt-4">
            <li>
              <a href="#beranda" className={link}>
                Beranda
              </a>
            </li>
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className={link}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className={col}>Kantor</p>
          <address className="mt-4 space-y-3 text-sm leading-relaxed text-white/80 not-italic">
            <p>{site.office}</p>
            <p>{site.hours}</p>
            <p>
              <a href={`mailto:${site.email}`} className={`${link} [overflow-wrap:anywhere]`}>
                {site.email}
              </a>
              <br />
              <a href={buildWhatsAppLink(generalMessage)} target="_blank" rel="noopener noreferrer" className={link}>
                WA {siteConfig.waDisplay}
                <span className="sr-only"> (tab baru)</span>
              </a>
            </p>
          </address>
          <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Area layanan">
            {site.areaDetail.map((a) => (
              <li key={a} className="rounded-full bg-white/8 px-3 py-1 text-xs text-white/70">
                {a}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Wordmark raksasa */}
      <div className="wrap" aria-hidden="true">
        <p className="font-display text-[clamp(4rem,22vw,20rem)] leading-[0.8] font-extrabold tracking-tighter text-white/[0.06] select-none">
          CONTOH
        </p>
      </div>

      <div className="wrap flex flex-col gap-3 border-t border-white/10 py-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} Contoh Construction. Website contoh: semua data dummy, foto dari Unsplash.
        </p>
        <a href="#beranda" className="inline-flex min-h-10 items-center gap-2 text-white/70 hover:text-white">
          Kembali ke atas <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}
