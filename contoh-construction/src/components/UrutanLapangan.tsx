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
      <div className="relative order-first aspect-[4/3] min-w-0 overflow-hidden rounded-[clamp(1.5rem,2.6vw,2.5rem)] lg:order-last lg:aspect-[16/11]">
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
      <ol className="grid min-w-0 gap-1.5 self-center">
        {urutan.map(([slug, nama, ket], i) => (
          <li key={slug}>
            <button
              type="button"
              aria-expanded={i === n}
              onClick={() => setN(i)}
              onPointerEnter={(e) => e.pointerType === 'mouse' && setN(i)}
              className="group block min-h-14 w-full rounded-[1.75rem] px-[clamp(0.9rem,2vw,1.75rem)] py-3 text-left transition-colors duration-300 hover:bg-white/8 aria-expanded:bg-[#eef5f0] aria-expanded:text-[#10251c]"
            >
              <span className="font-judul text-[clamp(1.25rem,1rem+1.2vw,2rem)] leading-tight font-bold [overflow-wrap:anywhere] text-foreground/70 transition-colors group-hover:text-foreground group-aria-expanded:text-[#10251c]">
                {nama}
              </span>
              <span className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-400 group-aria-expanded:grid-rows-[1fr]">
                <span className="overflow-hidden text-[1.05rem] leading-relaxed text-[#2f4a3e]">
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
