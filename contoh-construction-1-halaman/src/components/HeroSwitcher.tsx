'use client';

// Hero dengan 3 kartu bernomor di bawahnya: klik kartu (atau panah) = foto & judul hero berganti.
import Image from 'next/image';
import { useState } from 'react';
import { site } from '@/data/site';
import { buildWhatsAppLink, generalMessage } from '@/lib/whatsapp';

const slides = [
  {
    card: 'Bangun rumah baru',
    title: ['Kokoh.', 'Rapi.', 'Nyaman.'],
    text: 'Hunian modern yang dibangun dari nol, menyesuaikan gaya hidup dan budget Anda.',
    image: '/images/proyek/rumah-modern-minimalis/02.webp',
    thumb: '/images/proyek/rumah-modern-minimalis/02-thumb.webp',
    alt: 'Rumah modern dua lantai dengan kaca besar saat senja',
  },
  {
    card: 'Renovasi rumah',
    title: ['Lama.', 'Jadi', 'Baru.'],
    text: 'Tambah lantai, perbaiki kebocoran, atau ubah total tampilan rumah tanpa repot.',
    image: '/images/proyek/renovasi-rumah-total/04.webp',
    thumb: '/images/proyek/renovasi-rumah-total/04-thumb.webp',
    alt: 'Ruang keluarga hasil renovasi dengan sofa kulit cokelat',
  },
  {
    card: 'Custom interior',
    title: ['Ruang.', 'Untuk', 'Anda.'],
    text: 'Interior dan kitchen set custom, dari moodboard sampai pemasangan.',
    image: '/images/proyek/kitchen-set-modern/02.webp',
    thumb: '/images/proyek/kitchen-set-modern/02-thumb.webp',
    alt: 'Kitchen set modern dengan kabinet kayu dan meja hitam',
  },
] as const;

const values = ['Survei gratis', 'RAB transparan', 'Progress rutin'];

const Arrow = ({ left = false }: { left?: boolean }) => (
  <svg viewBox="0 0 16 16" aria-hidden="true" className={`size-4 ${left ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
);

export function HeroSwitcher() {
  const [i, setI] = useState(0);
  const s = slides[i] ?? slides[0];
  const go = (step: number) => setI((v) => (v + step + slides.length) % slides.length);

  return (
    <section id="beranda" aria-roledescription="carousel" aria-label="Sorotan layanan">
      {/* Foto besar */}
      <div className="relative isolate overflow-hidden bg-night">
        {slides.map((sl, n) => (
          <Image
            key={sl.image}
            src={sl.image}
            alt={n === i ? sl.alt : ''}
            fill
            priority={n === 0}
            sizes="100vw"
            className={`-z-10 object-cover transition-opacity duration-700 ${n === i ? 'opacity-100' : 'opacity-0'}`}
          />
        ))}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/70 via-black/35 to-black/10" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-black/60 to-transparent" />

        <div className="wrap flex min-h-[34rem] flex-col justify-between gap-10 pt-12 pb-32 text-white sm:min-h-[38rem] sm:pt-16 sm:pb-40 lg:min-h-[calc(100svh-4.5rem-6rem)] lg:pb-44">
          <div key={i} className="max-w-2xl">
            <h1 className="animate-in font-display text-[clamp(2.6rem,10vw,6.5rem)] leading-[0.98] font-semibold tracking-tight">
              {s.title.map((w, n) => (
                <span key={w + n} className={`block ${n === 2 ? 'text-[#e4c3a6]' : ''}`}>
                  {w}
                </span>
              ))}
            </h1>
            <p
              className="animate-in mt-6 max-w-sm text-base leading-relaxed text-white/85 sm:text-lg"
              style={{ '--delay': '120ms' } as React.CSSProperties}
            >
              {s.text}
            </p>
            <div className="animate-in mt-8 flex flex-wrap gap-3" style={{ '--delay': '220ms' } as React.CSSProperties}>
              <a
                href="#proyek"
                className="inline-flex min-h-12 items-center gap-3 rounded-full bg-accent px-6 text-sm font-medium text-accent-ink transition hover:brightness-110"
              >
                Lihat proyek <Arrow />
              </a>
              <a
                href={buildWhatsAppLink(generalMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center rounded-full border border-white/40 px-6 text-sm font-medium backdrop-blur-sm transition hover:bg-white hover:text-[#23211f]"
              >
                Konsultasi gratis
                <span className="sr-only"> lewat WhatsApp (tab baru)</span>
              </a>
            </div>
          </div>
          <ul className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-white/85 sm:text-sm lg:self-end" aria-label="Keunggulan">
            {values.map((v, n) => (
              <li key={v} className="flex items-center gap-4">
                {n > 0 && <span aria-hidden="true" className="h-px w-6 bg-white/40" />}
                <span className="flex items-center gap-2">
                  <span aria-hidden="true" className="grid size-5 place-items-center rounded-full border border-white/60 text-[10px]">
                    ✓
                  </span>
                  {v}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Kartu pengganti hero, menumpuk di tepi bawah foto */}
      <div className="wrap relative z-10 -mt-24 sm:-mt-28 lg:-mt-32">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(14rem,1fr)] lg:items-end">
          <div
            className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 sm:pb-0"
            role="group"
            aria-label="Pilih sorotan"
          >
            {slides.map((sl, n) => {
              const on = n === i;
              return (
                <button
                  key={sl.card}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setI(n)}
                  className={`group relative aspect-[4/3] w-[72%] shrink-0 snap-start overflow-hidden rounded-[1.25rem] text-left ring-4 transition sm:w-auto ${
                    on ? 'ring-background' : 'ring-background/0 opacity-90 hover:opacity-100'
                  }`}
                >
                  <Image src={sl.thumb} alt="" fill sizes="(min-width: 640px) 25vw, 70vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                  {on && <span aria-hidden="true" className="absolute top-3 left-3 size-2.5 rounded-full bg-accent ring-4 ring-white/30" />}
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-white">
                    <span className="font-display text-base leading-tight font-semibold sm:text-lg">{sl.card}</span>
                    <span className="text-sm text-white/80 tabular-nums">0{n + 1}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between lg:flex-col lg:items-stretch lg:pb-1">
            <div className="hidden justify-end gap-2 lg:flex">
              {[-1, 1].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => go(d)}
                  className="grid size-11 place-items-center rounded-full border border-line bg-background transition hover:bg-surface-2"
                >
                  <span className="sr-only">{d < 0 ? 'Sorotan sebelumnya' : 'Sorotan berikutnya'}</span>
                  <Arrow left={d < 0} />
                </button>
              ))}
            </div>
            <div className="max-w-sm">
              <p className="font-display font-semibold">Pengalaman Contoh Construction</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Satu tim untuk bangun, renovasi, dan interior di {site.area}, dengan laporan progress di setiap tahap.
              </p>
            </div>
            <div className="flex gap-2 lg:hidden">
              {[-1, 1].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => go(d)}
                  className="grid size-11 place-items-center rounded-full border border-line transition hover:bg-surface-2"
                >
                  <span className="sr-only">{d < 0 ? 'Sorotan sebelumnya' : 'Sorotan berikutnya'}</span>
                  <Arrow left={d < 0} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        Sorotan {i + 1} dari {slides.length}: {s.card}
      </p>
    </section>
  );
}
