'use client';

// Alur kerja: pilih langkah di daftar kiri, foto & penjelasan di kanan ikut berganti.
import Image from 'next/image';
import { useState } from 'react';

const steps = [
  {
    title: 'Konsultasi & survei lokasi',
    text: 'Kami mendengarkan kebutuhan, gaya hidup, dan budget Anda, lalu meninjau lahan atau bangunan langsung di lokasi. Gratis.',
    detail: 'Hasilnya: gambaran awal lingkup pekerjaan dan hal teknis yang perlu diperhatikan.',
    image: '/images/tim-kerja.webp',
    alt: 'Tim proyek meninjau lahan sebelum pekerjaan dimulai',
  },
  {
    title: 'Desain & RAB',
    text: 'Konsep denah, tampak, dan material disusun bersama, lengkap dengan Rencana Anggaran Biaya yang rinci dan transparan.',
    detail: 'Anda bisa merevisi desain sebelum menyetujui anggaran.',
    image: '/images/proyek/rumah-tropis-satu-lantai/03.webp',
    alt: 'Contoh desain rumah tropis dengan kolam renang',
  },
  {
    title: 'Kesepakatan',
    text: 'Lingkup kerja, jadwal, dan termin pembayaran ditulis jelas dan disepakati bersama sebelum tukang mulai bekerja.',
    detail: 'Tidak ada biaya tambahan tanpa persetujuan Anda.',
    image: '/images/proyek/interior-ruang-keluarga/01.webp',
    alt: 'Ruang keluarga modern dengan sofa abu-abu',
  },
  {
    title: 'Pembangunan',
    text: 'Tim lapangan mengerjakan proyek sesuai gambar kerja, dengan laporan foto progress rutin lewat WhatsApp.',
    detail: 'Pengawas kami memeriksa kualitas di setiap tahap pekerjaan.',
    image: '/images/tim-lapangan.webp',
    alt: 'Tukang mengerjakan rangka kayu di lokasi proyek',
  },
  {
    title: 'Serah terima',
    text: 'Hasil akhir dicek bersama, catatan perbaikan diselesaikan, lalu rumah diserahterimakan dan siap ditinggali.',
    detail: 'Kami tetap bisa dihubungi setelah serah terima.',
    image: '/images/proyek/villa-tropis/05.webp',
    alt: 'Villa modern dengan kolam renang yang sudah selesai',
  },
] as const;

export function Approach() {
  const [active, setActive] = useState(1);
  const step = steps[active] ?? steps[0];

  return (
    <section id="alur" className="wrap grid gap-10 py-20 sm:py-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
      <div className="reveal">
        <p className="eyebrow">Pendekatan</p>
        <h2 className="mt-4 font-display text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl xl:text-5xl">
          Dari gagasan sampai kunci di tangan
        </h2>
        <p className="mt-5 max-w-md leading-relaxed text-muted">
          Kami menemani di setiap tahap, dari konsep hingga serah terima, dengan perhatian pada detail dan
          keinginan Anda.
        </p>

        <ol className="mt-10 space-y-1">
          {steps.map((s, i) => {
            const on = i === active;
            return (
              <li key={s.title}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => setActive(i)}
                  className={`flex min-h-14 w-full items-center gap-5 rounded-2xl px-4 text-left transition-colors ${
                    on ? 'bg-surface-2' : 'hover:bg-surface-2/60'
                  }`}
                >
                  <span className="w-6 text-sm text-muted tabular-nums">0{i + 1}</span>
                  <span className="flex-1 font-medium">{s.title}</span>
                  <span
                    aria-hidden="true"
                    className={`grid size-8 shrink-0 place-items-center rounded-full border transition-colors ${
                      on ? 'border-accent bg-accent text-accent-ink' : 'border-foreground/25'
                    }`}
                  >
                    <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <path d="M5 11 11 5M6 5h5v5" />
                    </svg>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="reveal lg:pt-4">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-surface-2">
          <Image
            key={step.image}
            src={step.image}
            alt={step.alt}
            fill
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="fade-swap object-cover"
          />
          <span className="absolute top-4 left-4 rounded-full bg-background/90 px-3 py-1.5 text-xs font-medium backdrop-blur">
            Langkah 0{active + 1} / 0{steps.length}
          </span>
        </div>
        <div key={active} className="fade-swap mt-8 grid gap-6 sm:grid-cols-2" aria-live="polite">
          <p className="leading-relaxed">{step.text}</p>
          <p className="leading-relaxed text-muted">{step.detail}</p>
        </div>
      </div>
    </section>
  );
}
