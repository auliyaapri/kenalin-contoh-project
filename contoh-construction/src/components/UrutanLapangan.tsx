'use client';

// Urutan pekerjaan di lapangan: pilih tahapnya, fotonya ikut berganti.
import Image from 'next/image';
import { useState } from 'react';
import { fotoKarya } from '@/data/products';

const urutan = [
  ['pondasi-galian', 'Galian', 'Tanah digali sesuai gambar, lalu rangka besi pondasi masuk.'],
  ['pembesian-dua-lapis', 'Pembesian', 'Jarak dan ikatan besi dicek sebelum boleh dicor.'],
  ['pengecoran-dak', 'Pengecoran', 'Beton dituang sekali jalan, lalu dijaga tetap lembap.'],
  ['dinding-bata-ringan', 'Dinding', 'Dipasang lapis demi lapis dengan benang supaya lurus.'],
  ['pasang-genteng', 'Atap', 'Rangka dan reng dulu, genteng disusun terakhir.'],
  ['cat-ulang', 'Finishing', 'Plester, cat, lantai, lalu diperiksa bersama.'],
] as const;

export function UrutanLapangan() {
  const [n, setN] = useState(0);
  return (
    <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:gap-14">
      <div className="relative order-first aspect-[4/3] min-w-0 overflow-hidden rounded-md lg:order-last lg:aspect-[16/11]">
        {urutan.map(([slug, nama], i) => (
          <Image
            key={slug}
            src={fotoKarya(slug)}
            alt={i === n ? `Tahap ${nama.toLowerCase()}` : ''}
            aria-hidden={i !== n}
            fill
            sizes="(min-width: 1024px) 60vw, 100vw"
            className={`object-cover transition-[opacity,scale] duration-700 ${i === n ? '' : 'scale-105 opacity-0'}`}
          />
        ))}
      </div>
      <ol className="min-w-0 self-center">
        {urutan.map(([slug, nama, ket], i) => (
          <li key={slug} className="border-b border-line">
            <button
              type="button"
              aria-expanded={i === n}
              onClick={() => setN(i)}
              onPointerEnter={(e) => e.pointerType === 'mouse' && setN(i)}
              className="group block min-h-14 w-full py-2.5 text-left"
            >
              <span className="font-judul text-[clamp(1.25rem,1rem+1.2vw,2rem)] leading-tight font-bold [overflow-wrap:anywhere] text-foreground/55 transition-colors group-hover:text-foreground group-aria-expanded:text-foreground">
                {nama}
              </span>
              <span className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-400 group-aria-expanded:grid-rows-[1fr]">
                <span className="overflow-hidden text-[1.05rem] leading-relaxed text-foreground/85">
                  {ket}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
