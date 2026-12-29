'use client';

// Pembuka Beranda: foto penuh berganti tiap 7 detik, judul di kiri, kartu pekerjaan di kanan.
// Bila pengunjung memilih "kurangi animasi", fotonya tidak berganti sendiri.
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { ArrowIcon, WhatsAppIcon } from './icons';
import { fotoKarya, getProduct } from '@/data/products';
import { buildWhatsAppLink, productMessage } from '@/lib/whatsapp';

const JEDA = 7000;
const slide = [
  {
    latar: 'rumah-dua-lantai-kolam',
    karya: 'rumah-tropis-limasan',
    kecil: 'Bangun baru, renovasi, dan interior',
    judul: 'Rumah yang Dibangun dari Pondasi sampai',
    tebal: 'Siap Huni',
  },
  {
    latar: 'pembesian-lantai',
    karya: 'kolom-dan-balok',
    kecil: 'Struktur & lapangan',
    judul: 'Besi dan Beton Dicek di',
    tebal: 'Setiap Tahap',
  },
  {
    latar: 'ruang-keluarga-abu',
    karya: 'dapur-kayu-hitam',
    kecil: 'Interior',
    judul: 'Ruang Dalam yang Pas dengan',
    tebal: 'Cara Anda Tinggal',
  },
  {
    latar: 'kantor-fasad-lipat',
    karya: 'gudang-baja',
    kecil: 'Gedung & usaha',
    judul: 'Kantor, Gudang, dan Tempat untuk',
    tebal: 'Usaha Anda',
  },
  {
    latar: 'gazebo-lampu',
    karya: 'pergola-deck',
    kecil: 'Taman & teras',
    judul: 'Halaman yang Enak Dipakai',
    tebal: 'Sampai Malam',
  },
];
const dua = (n: number) => String(n).padStart(2, '0');
const kaca = 'border border-white/20 bg-black/35 backdrop-blur-md';

export function HeroFoto() {
  const [i, setI] = useState(0);
  const [tahan, setTahan] = useState(false);
  const n = slide.length;
  const pindah = (d: number) => setI((v) => (v + d + n) % n);

  useEffect(() => {
    if (tahan || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setTimeout(() => setI((v) => (v + 1) % n), JEDA);
    return () => window.clearTimeout(id);
  }, [i, tahan, n]);

  const s = slide[i]!;
  const p = getProduct(s.karya)!;
  const lanjut = getProduct(slide[(i + 1) % n]!.karya)!;

  return (
    <section
      id="beranda"
      aria-label="Pembuka"
      className="theme-dark relative isolate -mt-16 overflow-hidden bg-background sm:-mt-20"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-20">
        {/* Hanya foto sekarang dan tetangganya yang diunduh */}
        {slide.map(
          (x, k) =>
            Math.min((k - i + n) % n, (i - k + n) % n) < 2 && (
              <Image
                key={x.latar}
                src={`/latar/${x.latar}.webp`}
                alt=""
                fill
                priority={k === 0}
                sizes="100vw"
                className={`object-cover transition-[opacity,transform] duration-[1600ms] ease-out ${
                  k === i ? 'scale-105 opacity-100' : 'opacity-0'
                }`}
              />
            ),
        )}
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/80 via-black/50 to-black/25" />
      <div className="absolute inset-x-0 top-0 -z-10 h-32 bg-gradient-to-b from-black/60 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-black/70 to-transparent" />

      <div
        className="wrap grid min-h-[100svh] grid-rows-[1fr_auto] pt-24 pb-7 sm:pt-28 sm:pb-9"
        onMouseEnter={() => setTahan(true)}
        onMouseLeave={() => setTahan(false)}
        onFocus={() => setTahan(true)}
        onBlur={() => setTahan(false)}
      >
        <div className="grid min-w-0 items-center gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-12">
          <div key={i} className="min-w-0">
            <p className="animate-in text-[1.02rem] text-foreground/90">{s.kecil}</p>
            <h1
              className="animate-in mt-3 max-w-[15ch] font-serif text-[clamp(1.55rem,0.7rem+5.6vw,4.4rem)] leading-[1.08] font-medium tracking-[-0.02em] [overflow-wrap:anywhere] sm:mt-4 lg:text-[clamp(2.6rem,1rem+3.1vw,5rem)]"
              style={{ '--delay': '150ms' } as React.CSSProperties}
            >
              {s.judul}{' '}
              <strong className="inline-block text-[1em] font-bold text-meteran">{s.tebal}</strong>
            </h1>
          </div>

          <div className="min-w-0 lg:self-end lg:pb-4">
            <div className="flex items-center gap-4 text-[0.95rem] tabular-nums" aria-hidden="true">
              <b>{dua(i + 1)}</b>
              <span className="relative h-0.5 flex-1 bg-foreground/30">
                <span
                  className="absolute inset-y-0 left-0 bg-meteran transition-[width] duration-700"
                  style={{ width: `${((i + 1) / n) * 100}%` }}
                />
              </span>
              <span>{dua(n)}</span>
            </div>
            <div className="mt-5 flex items-stretch gap-4">
              <div
                key={s.karya}
                className={`animate-in flex min-w-0 flex-1 gap-3 rounded-lg p-2.5 max-[299px]:flex-col sm:gap-4 sm:p-3 ${kaca}`}
              >
                <div className="relative aspect-square w-24 shrink-0 overflow-hidden rounded-md max-[299px]:aspect-video max-[299px]:w-full min-[380px]:w-28 sm:w-36 lg:max-xl:w-28">
                  <Image
                    src={fotoKarya(p.slug, 0, true)}
                    alt={p.name}
                    fill
                    sizes="144px"
                    className="object-cover"
                  />
                </div>
                <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5">
                  <div>
                    <p className="font-serif text-[1.1rem] leading-snug font-semibold sm:text-xl">
                      {p.name}
                    </p>
                    <p className="mt-1 line-clamp-2 text-[0.92rem] leading-snug text-foreground/85">
                      {p.text}
                    </p>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <a
                      href={`#produk-${p.slug}`}
                      className="inline-flex min-h-11 items-center rounded-md bg-foreground px-4 text-[0.95rem] font-semibold whitespace-nowrap text-background transition hover:bg-meteran max-[219px]:px-3"
                    >
                      Lihat detail
                    </a>
                    <a
                      href={buildWhatsAppLink(productMessage(p))}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Tanya ${p.name} lewat WhatsApp (tab baru)`}
                      className="grid size-11 shrink-0 place-items-center rounded-md border border-foreground/50 transition hover:border-foreground"
                    >
                      <WhatsAppIcon className="size-5" />
                    </a>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => pindah(1)}
                aria-label={`Berikutnya: ${lanjut.name}`}
                className="group relative hidden w-28 shrink-0 overflow-hidden rounded-lg border border-white/20 sm:block lg:max-xl:hidden"
              >
                <Image
                  src={fotoKarya(lanjut.slug, 0, true)}
                  alt=""
                  fill
                  sizes="160px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-2" role="group" aria-label="Ganti foto">
          <button
            type="button"
            onClick={() => pindah(-1)}
            aria-label="Foto sebelumnya"
            className={`grid size-11 place-items-center rounded-md transition hover:bg-black/60 ${kaca}`}
          >
            <ArrowIcon className="size-4 rotate-180" />
          </button>
          <button
            type="button"
            onClick={() => pindah(1)}
            aria-label="Foto berikutnya"
            className="grid size-11 place-items-center rounded-md bg-foreground text-background transition hover:bg-meteran"
          >
            <ArrowIcon className="size-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
