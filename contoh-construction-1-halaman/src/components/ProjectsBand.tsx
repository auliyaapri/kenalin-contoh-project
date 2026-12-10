'use client';

// Pita gelap berisi kartu proyek. Klik kartu = modal detail (galeri, progress, tombol tanya WA).
// Modal juga terbuka dari link #proyek-<slug> (kartu kecil di hero & link di pesan WA).
import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';
import { DetailModal } from './DetailModal';
import { WaComposer } from './WaComposer';
import { projects } from '@/data/projects';
import type { Project, WorkType } from '@/data/types';
import { projectUrl } from '@/lib/whatsapp';

const typeLabel: Record<WorkType, string> = {
  'bangun-baru': 'Bangun baru',
  renovasi: 'Renovasi',
  interior: 'Interior',
  taman: 'Taman',
};

const kindLabel = { foto: 'Foto', progress: 'Progress', render: 'Desain 3D' } as const;

const dateFmt = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });

/** Foto hasil akhir lebih dulu; kalau belum ada, pakai cover */
function bestImage(p: Project) {
  return [...p.images].reverse().find((i) => i.kind !== 'progress') ?? p.cover;
}

const topics = [
  { id: 'biaya', label: 'Estimasi biaya', ask: 'Boleh minta gambaran biaya untuk proyek serupa?' },
  { id: 'survei', label: 'Jadwal survei', ask: 'Saya ingin menjadwalkan survei lokasi gratis.' },
  { id: 'desain', label: 'Konsultasi desain', ask: 'Saya ingin konsultasi desain dengan gaya seperti ini.' },
  { id: 'waktu', label: 'Lama pengerjaan', ask: 'Kira-kira berapa lama pengerjaan proyek seperti ini?' },
] as const;

function ProjectModal({ p, onClose }: { p: Project | null; onClose: () => void }) {
  const images = (p?.images ?? []).map((im) => ({ ...im, badge: kindLabel[im.kind] }));
  return (
    <DetailModal
      open={!!p}
      onClose={onClose}
      images={images}
      initial={p ? Math.max(0, p.images.indexOf(bestImage(p))) : 0}
      labelledBy="modal-proyek"
    >
      {p && (
        <>
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-surface-2 px-3 py-1 text-xs font-medium">{typeLabel[p.workType]}</span>
            <span
              className={`rounded-full px-3 py-1 text-xs font-medium ${
                p.status === 'berjalan' ? 'bg-accent text-accent-ink' : 'bg-accent-soft'
              }`}
            >
              {p.status === 'berjalan' ? 'Sedang berjalan' : 'Selesai'}
            </span>
          </div>
          <h3 id="modal-proyek" className="mt-4 font-display text-2xl leading-tight font-semibold text-balance sm:text-3xl">
            {p.name}
          </h3>
          <dl className="mt-5 grid grid-cols-2 gap-4 border-y border-line py-4 text-sm">
            {[
              ['Lokasi', p.location ?? '-'],
              ['Tahun', String(p.year)],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-xs text-muted">{k}</dt>
                <dd className="mt-0.5 font-medium">{v}</dd>
              </div>
            ))}
          </dl>
          {p.scope && <p className="mt-5 leading-relaxed text-muted">{p.scope}</p>}

          {p.progress && p.progress.length > 0 && (
            <div className="mt-7">
              <p className="eyebrow">Progress pekerjaan</p>
              <ol className="mt-4 space-y-4 border-l border-line pl-5">
                {p.progress.map((u) => (
                  <li key={u.date + u.stage} className="relative">
                    <span aria-hidden="true" className="absolute top-1.5 -left-[1.6rem] size-2.5 rounded-full bg-accent ring-4 ring-background" />
                    <p className="text-xs text-muted">{dateFmt.format(new Date(u.date))}</p>
                    <p className="mt-0.5 text-sm font-medium">{u.stage}</p>
                  </li>
                ))}
              </ol>
            </div>
          )}

          <WaComposer
            intro={`saya tertarik dengan proyek "${p.name}".`}
            topics={topics}
            link={projectUrl(p.slug)}
            copyLabel="Salin link proyek"
          />
        </>
      )}
    </DetailModal>
  );
}

function ProjectCard({ p, onOpen }: { p: Project; onOpen: (slug: string) => void }) {
  const img = bestImage(p);
  return (
    <article className="lift zoom-img group relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-[1.5rem] bg-night-2">
      <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1280px) 22vw, (min-width: 640px) 45vw, 90vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
      <div className="absolute top-4 left-4 flex flex-wrap gap-2">
        <span className="rounded-full bg-white/85 px-3 py-1 text-xs font-medium text-[#23211f] backdrop-blur">
          {typeLabel[p.workType]}
        </span>
        {p.status === 'berjalan' && (
          <span className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-ink">Berjalan</span>
        )}
      </div>
      <div className="relative p-5 text-white">
        <h3 className="font-display text-lg leading-snug font-semibold">
          {/* Tombol menutupi seluruh kartu agar area klik luas */}
          <button type="button" onClick={() => onOpen(p.slug)} className="text-left after:absolute after:inset-0 after:content-['']">
            {p.name}
          </button>
        </h3>
        <p className="mt-1 text-sm text-white/70">
          {p.location} · {p.year}
        </p>
        <p className="mt-4 flex min-h-11 items-center justify-between border-t border-white/20 pt-3 text-sm text-white/85">
          Lihat detail &amp; tanya WA
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
            →
          </span>
        </p>
      </div>
    </article>
  );
}

export function ProjectsBand() {
  const [all, setAll] = useState(false);
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const list = all ? projects : projects.filter((p) => p.featured).slice(0, 3);
  const current = projects.find((p) => p.slug === openSlug) ?? null;

  // Buka modal dari hash #proyek-<slug> (saat halaman dibuka atau link diklik)
  useEffect(() => {
    const fromHash = () => {
      const m = location.hash.match(/^#proyek-(.+)$/);
      if (m && projects.some((p) => p.slug === m[1])) setOpenSlug(m[1] ?? null);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);

  const close = useCallback(() => {
    setOpenSlug(null);
    if (location.hash.startsWith('#proyek-')) history.replaceState(null, '', location.pathname + location.search);
  }, []);

  return (
    <section id="proyek" className="bg-night">
      <div className="wrap py-20 text-white sm:py-28">
        <div className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] xl:gap-14">
          <div className="reveal flex flex-col">
            <p className="eyebrow !text-white/60">Proyek kami</p>
            <h2 className="mt-4 font-display text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl">
              Ruang yang dibangun dengan seimbang
            </h2>
            <p className="mt-5 max-w-sm leading-relaxed text-white/70">
              Setiap proyek adalah perpaduan antara estetika, fungsi, dan kebutuhan pemiliknya. Klik kartu untuk melihat
              detailnya.
            </p>
            <button
              type="button"
              aria-expanded={all}
              aria-controls="daftar-proyek"
              onClick={() => setAll((v) => !v)}
              className="mt-8 inline-flex min-h-12 w-fit items-center gap-3 rounded-full border border-white/30 px-6 text-sm transition-colors hover:bg-white hover:text-night xl:mt-auto"
            >
              {all ? 'Tampilkan lebih sedikit' : `Lihat semua proyek (${projects.length})`}
              <span aria-hidden="true">{all ? '↑' : '→'}</span>
            </button>
          </div>
          <div id="daftar-proyek" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p) => (
              <ProjectCard key={p.slug} p={p} onOpen={setOpenSlug} />
            ))}
          </div>
        </div>
        <p className="mt-8 text-xs text-white/45">Data proyek dummy · foto ilustrasi dari Unsplash.</p>
      </div>
      <ProjectModal key={openSlug ?? 'tutup'} p={current} onClose={close} />
    </section>
  );
}
