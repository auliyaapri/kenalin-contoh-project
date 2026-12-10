'use client';

// Layanan: kartu berfoto, klik = modal galeri + form tanya WA dengan pratinjau pesan.
import Image from 'next/image';
import { useState } from 'react';
import { DetailModal } from './DetailModal';
import { WaComposer, type Topic } from './WaComposer';
import { serviceImages } from '@/data/serviceGallery';
import { services } from '@/data/services';
import type { Service } from '@/data/types';
import { siteConfig } from '@/lib/config';

const commonTopics: readonly Topic[] = [
  { id: 'biaya', label: 'Estimasi biaya', ask: 'Boleh minta gambaran biayanya?' },
  { id: 'survei', label: 'Jadwal survei', ask: 'Saya ingin menjadwalkan survei lokasi gratis.' },
  { id: 'konsul', label: 'Konsultasi dulu', ask: 'Saya ingin konsultasi dulu sebelum memutuskan.' },
  { id: 'waktu', label: 'Lama pengerjaan', ask: 'Kira-kira berapa lama pengerjaannya?' },
];

const materialTopics: readonly Topic[] = [
  { id: 'harga', label: 'Cek harga', ask: 'Boleh info harga terbarunya?' },
  { id: 'stok', label: 'Cek stok', ask: 'Apakah stoknya tersedia?' },
  { id: 'kirim', label: 'Ongkos kirim', ask: 'Berapa ongkos kirim ke lokasi saya?' },
];

function ServiceModal({ s, onClose }: { s: Service | null; onClose: () => void }) {
  const isMaterial = s?.id === 'material';
  return (
    <DetailModal open={!!s} onClose={onClose} images={s ? serviceImages(s.id) : []} labelledBy="modal-layanan">
      {s && (
        <>
          <p className="eyebrow">Layanan</p>
          <h3 id="modal-layanan" className="mt-3 font-display text-2xl leading-tight font-semibold text-balance sm:text-3xl">
            {s.name}
          </h3>
          <p className="mt-4 leading-relaxed text-muted">{s.description}</p>
          <ul className="mt-5 grid gap-2 border-y border-line py-4 text-sm sm:grid-cols-2">
            {s.points.map((pt) => (
              <li key={pt} className="flex gap-2.5">
                <span aria-hidden="true" className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent-soft text-[10px] text-accent">
                  ✓
                </span>
                {pt}
              </li>
            ))}
          </ul>
          <WaComposer
            intro={`saya ingin bertanya tentang layanan ${s.name}.`}
            topics={isMaterial ? materialTopics : commonTopics}
            link={new URL('/#layanan', siteConfig.url).href}
            copyLabel="Salin link layanan"
            fields={isMaterial ? ['Jumlah (opsional)', 'Lokasi kirim (opsional)'] : undefined}
            fieldKeys={isMaterial ? ['Jumlah', 'Lokasi kirim'] : undefined}
          />
        </>
      )}
    </DetailModal>
  );
}

export function ServicesSection() {
  const [openId, setOpenId] = useState<Service['id'] | null>(null);
  const current = services.find((s) => s.id === openId) ?? null;

  return (
    <section id="layanan" className="wrap py-20 sm:py-28">
      <div className="reveal flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="eyebrow">Layanan</p>
          <h2 className="mt-4 max-w-xl font-display text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl xl:text-5xl">
            Satu tim untuk seluruh kebutuhan rumah Anda
          </h2>
        </div>
        <p className="max-w-sm leading-relaxed text-muted">
          Free konsultasi, free survei lokasi, dan RAB transparan. Klik layanan untuk melihat contoh pekerjaan.
        </p>
      </div>
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-6" data-stagger>
        {services.map((s, i) => {
          const cover = serviceImages(s.id)[0];
          return (
            <li
              key={s.id}
              className={`reveal lift group relative flex flex-col overflow-hidden rounded-[1.5rem] bg-surface ring-1 ring-line ${
                i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'
              }`}
            >
              {cover && (
                <div className={`zoom-img relative overflow-hidden ${i < 2 ? 'aspect-[16/9]' : 'aspect-[4/3]'}`}>
                  <Image src={cover.src} alt={cover.alt} fill sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                  <span className="absolute top-4 left-4 rounded-full bg-white/85 px-3 py-1 text-xs font-medium text-[#23211f] tabular-nums backdrop-blur">
                    0{i + 1}
                  </span>
                </div>
              )}
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="font-display text-xl font-semibold">
                  <button
                    type="button"
                    onClick={() => setOpenId(s.id)}
                    className="text-left after:absolute after:inset-0 after:content-['']"
                  >
                    {s.name}
                  </button>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.description}</p>
                <p className="mt-auto flex min-h-11 items-center justify-between pt-5 text-sm font-medium text-accent">
                  Lihat detail &amp; tanya WA
                  <span aria-hidden="true" className="grid size-8 place-items-center rounded-full border border-accent/40 transition group-hover:bg-accent group-hover:text-accent-ink">
                    →
                  </span>
                </p>
              </div>
            </li>
          );
        })}
      </ul>
      <ServiceModal key={openId ?? 'tutup'} s={current} onClose={() => setOpenId(null)} />
    </section>
  );
}
