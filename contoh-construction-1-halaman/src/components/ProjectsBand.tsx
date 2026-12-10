'use client';

// Pita gelap berisi kartu proyek. Klik kartu = modal detail (galeri, progress, tombol tanya WA).
// Modal juga terbuka dari link #proyek-<slug> (kartu kecil di hero & link di pesan WA).
import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { projects } from '@/data/projects';
import type { Project, WorkType } from '@/data/types';
import { siteConfig } from '@/lib/config';
import { buildWhatsAppLink, projectUrl } from '@/lib/whatsapp';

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

const field =
  'min-h-12 w-full rounded-xl border border-line bg-surface px-4 text-sm placeholder:text-muted/80 focus:border-accent focus:outline-none';

/** Form tanya via WA dengan pratinjau pesan ala chat WhatsApp */
function WaComposer({ p }: { p: Project }) {
  const [topic, setTopic] = useState<(typeof topics)[number]['id']>('biaya');
  const [lokasi, setLokasi] = useState('');
  const [catatan, setCatatan] = useState('');
  const [copied, setCopied] = useState(false);
  const t = topics.find((x) => x.id === topic) ?? topics[0];
  const link = projectUrl(p.slug);
  const lines = [`Halo ${siteConfig.name}, saya tertarik dengan proyek "${p.name}". ${t.ask}`];
  if (lokasi.trim()) lines.push(`Lokasi/luas: ${lokasi.trim()}`);
  if (catatan.trim()) lines.push(`Catatan: ${catatan.trim()}`);
  const msg = [...lines, '', link].join('\n');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard tidak tersedia: abaikan */
    }
  };

  return (
    <div className="mt-8">
      <div className="rounded-[1.25rem] border border-line bg-surface-2/50 p-4 sm:p-5">
        <p className="eyebrow">Mau tanya apa?</p>
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Topik pertanyaan">
          {topics.map((x) => (
            <button
              key={x.id}
              type="button"
              aria-pressed={topic === x.id}
              onClick={() => setTopic(x.id)}
              className="min-h-10 rounded-full border border-line bg-surface px-4 text-xs font-medium transition hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-accent-ink"
            >
              {x.label}
            </button>
          ))}
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <label>
            <span className="sr-only">Lokasi atau luas lahan (opsional)</span>
            <input value={lokasi} onChange={(e) => setLokasi(e.target.value)} placeholder="Lokasi / luas (opsional)" maxLength={80} className={field} />
          </label>
          <label>
            <span className="sr-only">Catatan (opsional)</span>
            <input value={catatan} onChange={(e) => setCatatan(e.target.value)} placeholder="Catatan (opsional)" maxLength={120} className={field} />
          </label>
        </div>

        {/* Pratinjau pesan */}
        <div className="mt-4 overflow-hidden rounded-xl border border-line">
          <div className="flex items-center gap-3 bg-[#075e54] px-4 py-2.5 text-white">
            <span aria-hidden="true" className="grid size-7 place-items-center rounded-full bg-white/20 text-xs font-semibold">
              C
            </span>
            <p className="text-xs">
              <span className="font-semibold">{siteConfig.name}</span>
              <span className="text-white/70"> · pratinjau pesan</span>
            </p>
          </div>
          <div className="bg-[#efeae2] p-3 sm:p-4" aria-live="polite">
            <p className="ml-auto max-w-[95%] rounded-lg rounded-tr-none bg-[#d9fdd3] px-3 py-2 text-xs leading-relaxed whitespace-pre-line break-words text-[#111b21] shadow-sm">
              {msg}
              <span aria-hidden="true" className="mt-1 block text-right text-[10px] text-[#53bdeb]">
                ✓✓
              </span>
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-[3fr_2fr]">
        <a
          href={buildWhatsAppLink(msg)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-accent px-6 text-sm font-medium text-accent-ink transition hover:brightness-110"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5" fill="currentColor">
            <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3Z" />
          </svg>
          Kirim via WhatsApp
          <span className="sr-only"> (tab baru)</span>
        </a>
        <button
          type="button"
          onClick={copy}
          className="min-h-12 rounded-full border border-line px-5 text-sm font-medium transition hover:bg-surface-2"
        >
          <span aria-live="polite">{copied ? 'Link tersalin ✓' : 'Salin link proyek'}</span>
        </button>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-muted">
        Konsultasi & survei lokasi gratis. Data proyek dummy, foto ilustrasi Unsplash.
      </p>
    </div>
  );
}

function ProjectModal({ p, onClose }: { p: Project | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [idx, setIdx] = useState(() => (p ? Math.max(0, p.images.indexOf(bestImage(p))) : 0));

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (p && !d.open) {
      d.showModal();
      document.documentElement.style.overflow = 'hidden';
    } else if (!p && d.open) d.close();
  }, [p]);

  if (!p) return <dialog ref={ref} onClose={onClose} className="hidden" />;
  const img = p.images[idx] ?? p.cover;
  const go = (step: number) => setIdx((i) => (i + step + p.images.length) % p.images.length);

  return (
    <dialog
      ref={ref}
      onClose={() => {
        document.documentElement.style.overflow = '';
        onClose();
      }}
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(1);
        if (e.key === 'ArrowLeft') go(-1);
      }}
      aria-labelledby="modal-judul"
      className="project-modal m-0 h-dvh max-h-none w-full max-w-none overflow-x-hidden overflow-y-auto bg-background p-0 text-foreground backdrop:bg-black/70 backdrop:backdrop-blur-sm md:m-auto md:h-auto md:max-h-[90dvh] md:w-[min(72rem,calc(100%-3rem))] md:rounded-[1.75rem]"
    >
      <div className="grid min-h-full md:h-full md:max-h-[90dvh] md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        {/* Galeri */}
        <div className="flex min-w-0 flex-col bg-night">
          <div className="relative aspect-[4/3] w-full md:aspect-auto md:min-h-[28rem] md:flex-1">
            <Image
              key={img.src}
              src={img.src}
              alt={img.alt}
              fill
              sizes="(min-width: 768px) 60vw, 100vw"
              className="fade-swap object-cover"
            />
            <span className="absolute bottom-3 left-3 rounded-full bg-black/55 px-3 py-1 text-xs text-white backdrop-blur">
              {kindLabel[img.kind]} · {idx + 1}/{p.images.length}
            </span>
            {p.images.length > 1 && (
              <div className="absolute right-3 bottom-3 flex gap-2">
                {[-1, 1].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => go(s)}
                    className="grid size-11 place-items-center rounded-full bg-white/90 text-foreground transition hover:bg-white"
                  >
                    <span className="sr-only">{s < 0 ? 'Foto sebelumnya' : 'Foto berikutnya'}</span>
                    <span aria-hidden="true">{s < 0 ? '←' : '→'}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
          {p.images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto p-3">
              {p.images.map((im, i) => (
                <button
                  key={im.src}
                  type="button"
                  aria-pressed={i === idx}
                  onClick={() => setIdx(i)}
                  className={`relative size-16 shrink-0 overflow-hidden rounded-lg ring-2 transition ${
                    i === idx ? 'ring-white' : 'opacity-60 ring-transparent hover:opacity-100'
                  }`}
                >
                  <Image src={im.thumb} alt="" fill sizes="64px" className="object-cover" />
                  <span className="sr-only">Lihat foto {i + 1}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex min-w-0 flex-col p-6 sm:p-8 md:overflow-y-auto">
          <div className="flex items-start justify-between gap-4">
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
            <button
              type="button"
              onClick={() => ref.current?.close()}
              className="-mt-1 -mr-1 grid size-11 shrink-0 place-items-center rounded-full border border-line transition hover:bg-surface-2"
            >
              <span className="sr-only">Tutup</span>
              <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
          <h3 id="modal-judul" className="mt-5 font-display text-2xl leading-tight font-semibold sm:text-3xl">
            {p.name}
          </h3>
          <p className="mt-2 text-sm text-muted">
            {p.location} · {p.year}
          </p>
          {p.scope && <p className="mt-5 leading-relaxed">{p.scope}</p>}

          {p.progress && p.progress.length > 0 && (
            <div className="mt-8">
              <p className="eyebrow">Progress pekerjaan</p>
              <ol className="mt-4 space-y-4 border-l border-line pl-5">
                {p.progress.map((u) => (
                  <li key={u.date + u.stage} className="relative">
                    <span aria-hidden="true" className="absolute top-1.5 -left-[1.6rem] size-2.5 rounded-full bg-accent" />
                    <p className="text-xs text-muted">{dateFmt.format(new Date(u.date))}</p>
                    <p className="mt-0.5 text-sm font-medium">{u.stage}</p>
                  </li>
                ))}
              </ol>
            </div>
          )}

          <WaComposer p={p} />
        </div>
      </div>
    </dialog>
  );
}

function ProjectCard({ p, onOpen }: { p: Project; onOpen: (slug: string) => void }) {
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
