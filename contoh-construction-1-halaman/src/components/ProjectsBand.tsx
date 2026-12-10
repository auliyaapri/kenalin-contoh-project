'use client';

// Pita gelap berisi kartu proyek. Awalnya 3 proyek, tombol "Lihat semua" menampilkan sisanya.
import Image from 'next/image';
import { useState } from 'react';
import { projects } from '@/data/projects';
import type { Project, WorkType } from '@/data/types';
import { buildWhatsAppLink, projectMessage } from '@/lib/whatsapp';

const typeLabel: Record<WorkType, string> = {
  'bangun-baru': 'Bangun baru',
  renovasi: 'Renovasi',
  interior: 'Interior',
  taman: 'Taman',
};

/** Foto hasil akhir lebih dulu; kalau belum ada, pakai cover */
function bestImage(p: Project) {
  return [...p.images].reverse().find((i) => i.kind !== 'progress') ?? p.cover;
}

function ProjectCard({ p }: { p: Project }) {
  const img = bestImage(p);
  return (
    <article className="lift zoom-img group relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-[1.5rem] bg-night-2">
      <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1280px) 22vw, (min-width: 640px) 45vw, 90vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
      <div className="absolute top-4 left-4 flex flex-wrap gap-2">
        <span className="rounded-full bg-white/85 px-3 py-1 text-xs font-medium text-foreground backdrop-blur">
          {typeLabel[p.workType]}
        </span>
        {p.status === 'berjalan' && (
          <span className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-ink">Berjalan</span>
        )}
      </div>
      <div className="relative p-5 text-white">
        <h3 className="font-display text-lg leading-snug font-semibold">{p.name}</h3>
        <p className="mt-1 text-sm text-white/70">
          {p.location} · {p.year}
        </p>
        <a
          href={buildWhatsAppLink(projectMessage(p.name, p.slug))}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 flex min-h-11 items-center justify-between border-t border-white/20 pt-3 text-sm text-white/85 hover:text-white"
        >
          Tanya proyek serupa
          <span aria-hidden="true">→</span>
          <span className="sr-only"> lewat WhatsApp (tab baru)</span>
        </a>
      </div>
    </article>
  );
}

export function ProjectsBand() {
  const [all, setAll] = useState(false);
  const list = all ? projects : projects.filter((p) => p.featured).slice(0, 3);

  return (
    <section id="proyek" className="wrap">
      <div className="rounded-[1.75rem] bg-night px-5 py-12 text-white sm:px-10 sm:py-16 lg:rounded-[2.25rem] xl:px-14">
        <div className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] xl:gap-14">
          <div className="reveal flex flex-col">
            <p className="eyebrow !text-white/60">Proyek kami</p>
            <h2 className="mt-4 font-display text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl">
              Ruang yang dibangun dengan seimbang
            </h2>
            <p className="mt-5 max-w-sm leading-relaxed text-white/70">
              Setiap proyek adalah perpaduan antara estetika, fungsi, dan kebutuhan pemiliknya.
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
          <div id="daftar-proyek" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-stagger>
            {list.map((p) => (
              <ProjectCard key={p.slug} p={p} />
            ))}
          </div>
        </div>
        <p className="mt-8 text-xs text-white/45">Data proyek dummy · foto ilustrasi dari Unsplash.</p>
      </div>
    </section>
  );
}
