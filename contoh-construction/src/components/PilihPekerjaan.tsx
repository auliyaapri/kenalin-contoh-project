'use client';

// Pemilih interaktif di Beranda: pilih jenis pekerjaan, lalu contohnya. Foto besar dan detailnya ikut berganti.
import Image from 'next/image';
import { useState } from 'react';
import { ArrowIcon, WhatsAppIcon } from './icons';
import { categories, fotoKarya, getProduct, type CategorySlug } from '@/data/products';
import { lingkup } from '@/lib/lingkup';
import { buildWhatsAppLink, productMessage } from '@/lib/whatsapp';

const isi: Record<CategorySlug, readonly string[]> = {
  rumah: [
    'rumah-putih-kolam',
    'rumah-fasad-abu',
    'rumah-kaca-lebar',
    'rumah-carport-kayu',
    'rumah-halaman-tengah',
  ],
  gedung: ['kantor-tiga-lantai', 'gudang-baja', 'kafe-teras', 'kantor-malam', 'menara-taman'],
  renovasi: [
    'penyangga-sementara',
    'bongkar-dinding',
    'renovasi-dapur',
    'ganti-lantai',
    'aci-dinding',
  ],
  interior: [
    'ruang-keluarga-abu',
    'dapur-marmer',
    'kamar-mandi-kisi',
    'tangga-railing-kaca',
    'dinding-tv-gelap',
  ],
  taman: ['kolam-teras-kayu', 'pergola-deck', 'gazebo-lampu', 'kanopi-kisi-besi', 'taman-batu'],
  struktur: [
    'pembesian-lantai',
    'pondasi-galian',
    'kolom-dan-balok',
    'rangka-gudang-baja',
    'pengecoran-dak',
  ],
};
const dua = (n: number) => String(n).padStart(2, '0');
const panah =
  'grid size-11 shrink-0 place-items-center rounded-md border border-foreground/50 bg-black/35 transition hover:bg-foreground hover:text-background';

export function PilihPekerjaan() {
  const [kat, setKat] = useState<CategorySlug>('rumah');
  const [k, setK] = useState(0);
  const c = categories.find((x) => x.slug === kat)!;
  const daftar = isi[kat].map((s) => getProduct(s)!);
  const p = daftar[k]!;
  const n = daftar.length;
  const pindah = (d: number) => setK((v) => (v + d + n) % n);

  return (
    <div>
      <div role="group" aria-label="Jenis pekerjaan" className="flex flex-wrap gap-2">
        {categories.map((x) => (
          <button
            key={x.slug}
            type="button"
            aria-pressed={x.slug === kat}
            onClick={() => {
              setKat(x.slug);
              setK(0);
            }}
            className="min-h-11 rounded-md border border-line px-4 font-semibold transition hover:border-foreground/50 aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background max-[219px]:px-3"
          >
            {x.name}
          </button>
        ))}
      </div>

      <div className="mt-7 grid gap-7 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-12">
        <div className="theme-dark relative aspect-[4/5] min-w-0 overflow-hidden rounded-lg bg-surface-2 max-[299px]:aspect-[3/5] sm:aspect-[4/3] lg:aspect-auto lg:min-h-[38rem]">
          <Image
            key={p.slug}
            src={fotoKarya(p.slug)}
            alt={p.name}
            fill
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="animate-panggung object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
          <span className="absolute top-4 right-4 rounded-md bg-black/60 px-3 py-1 text-[0.95rem] tabular-nums">
            {dua(k + 1)} / {dua(n)}
          </span>
          <div className="absolute inset-x-0 bottom-0 p-[clamp(0.75rem,3vw,2rem)]">
            <div key={p.slug} aria-live="polite">
              <p className="animate-naik text-meteran">{c.name}</p>
              <h3
                className="animate-naik mt-1 font-serif text-[clamp(1.4rem,1rem+2.4vw,3.2rem)] leading-[1.08] font-semibold text-balance [overflow-wrap:anywhere]"
                style={{ '--delay': '80ms' } as React.CSSProperties}
              >
                {p.name}
              </h3>
            </div>
            <div className="mt-4 flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => pindah(-1)}
                aria-label="Contoh sebelumnya"
                className={panah}
              >
                <ArrowIcon className="size-4 rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => pindah(1)}
                aria-label="Contoh berikutnya"
                className={panah}
              >
                <ArrowIcon className="size-4" />
              </button>
              <div className="ml-1 flex min-w-0 flex-1 gap-1.5" aria-hidden="true">
                {daftar.map((x, i) => (
                  <span
                    key={x.slug}
                    className={`h-1 flex-1 transition-colors duration-500 ${i === k ? 'bg-meteran' : 'bg-foreground/30'}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex min-w-0 flex-col lg:justify-center">
          <p className="font-serif text-[clamp(1.2rem,1rem+0.8vw,1.7rem)] leading-snug font-medium">
            {c.text}
          </p>
          <ul
            key={kat}
            aria-label={`Contoh ${c.name}`}
            className="mt-6 grid grid-cols-5 gap-1.5 min-[400px]:gap-2.5 sm:gap-3"
          >
            {daftar.map((x, i) => (
              <li
                key={x.slug}
                className="animate-naik min-w-0"
                style={{ '--delay': `${i * 60}ms` } as React.CSSProperties}
              >
                <button
                  type="button"
                  aria-pressed={i === k}
                  aria-label={x.name}
                  onClick={() => setK(i)}
                  className="group relative block aspect-[4/5] w-full overflow-hidden rounded-md border-b-[5px] border-transparent transition duration-300 aria-pressed:border-meteran"
                >
                  <Image
                    src={fotoKarya(x.slug, 0, true)}
                    alt=""
                    fill
                    sizes="160px"
                    className={`object-cover transition duration-500 group-hover:scale-105 ${i === k ? '' : 'opacity-65 group-hover:opacity-100'}`}
                  />
                </button>
              </li>
            ))}
          </ul>
          <div key={p.slug} className="animate-naik mt-7">
            <p className="text-[1.08rem] leading-relaxed lg:min-h-[3.4em]">{p.text}</p>
            <dl className="mt-4 border-t border-line">
              {[
                ['Lingkup', lingkup[kat]],
                ['Biaya', 'Dihitung di RAB sesudah survei lokasi'],
              ].map(([a, b]) => (
                <div
                  key={a}
                  className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-x-3 border-b border-line py-2.5 max-[259px]:grid-cols-1"
                >
                  <dt className="text-muted">{a}</dt>
                  <dd>{b}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href={buildWhatsAppLink(productMessage(p))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 flex-auto items-center justify-center gap-2.5 rounded-md bg-accent px-5 text-center font-semibold text-background transition hover:bg-accent-strong"
              >
                <WhatsAppIcon className="size-5 shrink-0" />
                Tanya biaya
                <span className="sr-only"> lewat WhatsApp (tab baru)</span>
              </a>
              <a
                href={`#produk-${p.slug}`}
                className="inline-flex min-h-12 flex-auto items-center justify-center gap-2.5 rounded-md border border-foreground/40 px-5 text-center font-semibold transition hover:border-foreground"
              >
                Lihat detail
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
