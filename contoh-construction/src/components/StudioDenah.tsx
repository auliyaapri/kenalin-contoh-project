'use client';

// Pembuka Beranda: pengunjung mengatur lahan, lantai, dan kamar, lalu denahnya berdiri jadi rumah 3D lengkap dengan isinya.
// Susunan ruangnya dikirim lewat WhatsApp bersama link yang membuka denah yang sama.
import Image from 'next/image';
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLink, faRightLeft } from '@fortawesome/free-solid-svg-icons';
import { WhatsAppIcon } from './icons';
import { fotoKarya } from '@/data/products';
import { siteConfig } from '@/lib/config';
import {
  awal,
  bacaDenah,
  batas,
  kamarMuat,
  rapikan,
  ringkasan,
  tulisDenah,
  ukuranRuang,
  type Atap,
  type Denah,
  type Jenis,
} from '@/lib/denah';
import type { RumahDenah } from '@/lib/denah3d';
import { buildWhatsAppLink } from '@/lib/whatsapp';

const tahapan = ['Denah', 'Dinding', 'Isi ruang', 'Atap'] as const;
const atapan: { id: Atap; nama: string }[] = [
  { id: 'pelana', nama: 'Pelana' },
  { id: 'dak', nama: 'Datar' },
];
/** Ruang yang namanya didahulukan kalau tempatnya sempit */
const utama = new Set<Jenis>(['kamar', 'keluarga', 'dapur', 'santai', 'belajar']);
const butir =
  'relative inline-flex min-h-11 min-w-8 flex-1 items-center justify-center rounded-full px-1.5 text-center leading-tight font-semibold transition-colors has-checked:bg-helm has-checked:text-[#1d1206] has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-foreground has-disabled:opacity-35 not-has-checked:hover:bg-surface-2';
const deret = 'flex gap-0.5 rounded-full bg-background p-1';
const kartu =
  'min-w-0 rounded-[clamp(1.5rem,2.2vw,2rem)] bg-surface p-[clamp(0.9rem,1.5vw,1.4rem)]';
const judulKecil = 'mb-1.5 block text-[0.95rem] text-foreground/75';

export function StudioDenah() {
  const wadah = useRef<HTMLDivElement>(null);
  const bebas = useRef<HTMLDivElement>(null);
  const tulisan = useRef<HTMLUListElement>(null);
  const alat = useRef<RumahDenah | null>(null);
  const seret = useRef<{ x: number; y: number } | null>(null);
  const [status, setStatus] = useState<'muat' | 'siap' | 'gagal'>('muat');
  const [q, setQ] = useState<Denah>(awal);
  const [tahap, setTahap] = useState(0);
  const [maju, setMaju] = useState(0);
  const [kabar, setKabar] = useState('');
  const pilih = useRef(q);
  const info = useMemo(() => ringkasan(q), [q]);
  const ruangKini = useRef(info.ruang);
  /** Nama ruang mengikuti letaknya di gambar 3D */
  const tempel = useCallback(() => {
    const a = alat.current;
    if (!a) return;
    // Tulisan yang bertumpuk di layar kecil disembunyikan
    const terisi: { x: number; y: number; w: number; h: number }[] = [];
    const urut = ruangKini.current.map((r, i) => ({ r, i, u: utama.has(r.jenis) ? 0 : 1 }));
    urut.sort((a, b) => a.u - b.u);
    urut.forEach(({ r, i }) => {
      const li = tulisan.current?.children[i] as HTMLElement | undefined;
      const t = li && a.titikRuang(r);
      if (!li) return;
      li.style.visibility = 'hidden';
      if (!t) return;
      const [w, h] = [li.offsetWidth, li.offsetHeight];
      const tumpuk = terisi.some(
        (o) => Math.abs(o.x - t.x) < (o.w + w) / 2 - 2 && Math.abs(o.y - t.y) < (o.h + h) / 2 - 2,
      );
      li.style.transform = `translate(${t.x}px, ${t.y}px) translate(-50%, -50%)`;
      if (tumpuk) return;
      li.style.visibility = '';
      terisi.push({ ...t, w, h });
    });
  }, []);
  // Daftar ruang yang baru saja dirender langsung ditempelkan ke tempatnya
  useLayoutEffect(() => {
    ruangKini.current = info.ruang;
    tempel();
  }, [info, tempel]);

  const ubah = (x: Partial<Denah>) => {
    const baru = rapikan({ ...pilih.current, ...x });
    pilih.current = baru;
    ruangKini.current = ringkasan(baru).ruang;
    setQ(baru);
    setKabar('');
    alat.current?.bangun(baru);
  };
  const keTahap = (n: number) => {
    setTahap(n);
    alat.current?.keTahap(n);
  };

  useEffect(() => {
    let batal = false;
    const el = wadah.current!;
    const ukur = () => {
      if (!bebas.current || !alat.current) return;
      const a = el.getBoundingClientRect();
      const b = bebas.current.getBoundingClientRect();
      alat.current.ukuran(a.width, a.height, {
        atas: b.top - a.top,
        kanan: a.right - b.right,
        bawah: a.bottom - b.bottom,
        kiri: b.left - a.left,
      });
    };
    const amati = new ResizeObserver(ukur);
    amati.observe(el);
    amati.observe(bebas.current!);
    const dariLink = () => {
      const x = bacaDenah(location.hash);
      if (!x) return false;
      pilih.current = x;
      ruangKini.current = ringkasan(x).ruang;
      setQ(x);
      return true;
    };
    const hash = () => {
      if (!dariLink()) return;
      alat.current?.bangun(pilih.current);
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', hash);
    import('@/lib/denah3d')
      .then(({ RumahDenah }) => {
        if (batal) return;
        // Kanvas baru tiap kali dipasang, karena konteks WebGL-nya dilepas saat pindah halaman
        const kanvas = document.createElement('canvas');
        kanvas.className = 'absolute inset-0 size-full';
        const a = new RumahDenah(kanvas, tempel, setMaju);
        el.append(kanvas);
        alat.current = a;
        const langsung = dariLink();
        a.bangun(pilih.current);
        ukur();
        setStatus('siap');
        setTahap(2);
        if (langsung) a.lompat(2);
        else a.keTahap(2, true);
      })
      .catch(() => !batal && setStatus('gagal'));
    return () => {
      batal = true;
      window.removeEventListener('hashchange', hash);
      amati.disconnect();
      alat.current?.buang();
      alat.current = null;
      el.replaceChildren();
    };
  }, [tempel]);

  const salin = async () => {
    const url = `${location.origin}/${tulisDenah(q)}`;
    try {
      await navigator.clipboard.writeText(url);
      setKabar('Link disalin');
    } catch {
      setKabar(url);
    }
  };

  const mati = status !== 'siap';
  const namaAtap = atapan.find((a) => a.id === q.atap)!.nama;
  const ringkas = `lahan ${q.l} x ${q.p} m, ${q.lantai} lantai, ${q.kamar} kamar tidur, ${info.mandi} kamar mandi`;
  const pesan = [
    `Halo ${siteConfig.name}, saya menyusun denah di website:`,
    `Lahan: ${q.l} x ${q.p} m`,
    `Bangunan: sekitar ${info.bangunan} m², ${q.lantai} lantai`,
    `Kamar tidur: ${q.kamar}, kamar mandi: ${info.mandi}`,
    `Atap: ${namaAtap}`,
    ...([0, 1] as const)
      .slice(0, q.lantai)
      .flatMap((f) => [
        '',
        `Lantai ${f + 1}:`,
        ...info.ruang.filter((r) => r.f === f).map((r) => `- ${r.nama}, ${ukuranRuang(r)}`),
      ]),
    '',
    'Boleh dibantu survei dan RAB-nya?',
    `${siteConfig.url}/${tulisDenah(q)}`,
  ].join('\n');

  return (
    <section
      id="beranda"
      aria-labelledby="judul-beranda"
      className="-mt-16 flex flex-col gap-[clamp(0.4rem,0.9vw,0.9rem)] pt-[clamp(0.4rem,0.9vw,0.9rem)] sm:-mt-19 lg:min-h-[min(100svh,82rem)]"
    >
      <div className="panel theme-dark relative flex flex-1 flex-col overflow-hidden bg-[radial-gradient(circle_at_68%_50%,#22795a_0,#125640_42%,#0b3d2c_100%)] pt-16 sm:pt-18">
        <div
          ref={wadah}
          role="img"
          aria-label={`Rumah 3D: ${ringkas}. Tampilan: ${tahapan[tahap]}.`}
          onPointerDown={(e) => {
            seret.current = { x: e.clientX, y: e.clientY };
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            const s = seret.current;
            if (!s) return;
            alat.current?.putar((s.x - e.clientX) * 0.008, (e.clientY - s.y) * 0.005);
            seret.current = { x: e.clientX, y: e.clientY };
          }}
          onPointerUp={() => (seret.current = null)}
          onPointerCancel={() => (seret.current = null)}
          className={`absolute inset-0 cursor-grab touch-pan-y transition-opacity duration-700 active:cursor-grabbing ${mati ? 'opacity-0' : ''}`}
        />
        <ul
          ref={tulisan}
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-300 ${!mati && maju < 2.05 ? '' : 'opacity-0'}`}
        >
          {info.ruang.map((r, i) => (
            <li
              key={i}
              className="absolute top-0 left-0 rounded-full bg-[#08251b]/85 px-2.5 py-0.5 text-center text-[0.68rem] leading-tight font-semibold whitespace-nowrap text-white sm:text-[0.78rem]"
            >
              {r.nama}
              <span className={`hidden font-normal text-white/80 ${tahap < 2 ? 'lg:block' : ''}`}>
                {ukuranRuang(r)}
              </span>
            </li>
          ))}
        </ul>

        <div className="wrap pointer-events-none relative flex flex-1 flex-col lg:grid lg:grid-cols-[25rem_minmax(0,1fr)] lg:grid-rows-[1fr_auto] xl:grid-cols-[30rem_minmax(0,1fr)]">
          <div className="pt-6 sm:pt-9 lg:pt-[clamp(1.5rem,6vh,4.5rem)]">
            <h1
              id="judul-beranda"
              className="font-judul text-[clamp(1.25rem,0.6rem+6vw,3.2rem)] leading-[1.02] font-bold tracking-[-0.035em] [overflow-wrap:anywhere] lg:text-[clamp(2.6rem,1rem+2.8vw,4.1rem)] lg:whitespace-nowrap"
            >
              Susun ruangnya, <span className="block">lihat rumahnya</span>
            </h1>
            <p className="mt-4 max-w-[25rem] text-[1.05rem] leading-relaxed text-foreground/85">
              Isi ukuran lahan dan jumlah kamar. Denahnya langsung jadi dan bisa diputar.
            </p>
          </div>
          <div
            ref={bebas}
            className="relative h-[clamp(17rem,98vw,34rem)] min-w-0 shrink-0 lg:row-span-2 lg:my-5 lg:h-auto"
          >
            {status === 'muat' && (
              <p
                role="status"
                className="absolute inset-x-0 top-1/2 text-center text-foreground/80"
              >
                Menggambar denah
              </p>
            )}
            {status === 'gagal' && (
              <Image
                src={fotoKarya('rumah-sayap-panjang')}
                alt="Rumah dua lantai dengan halaman rumput"
                fill
                sizes="70vw"
                className="object-contain"
              />
            )}
          </div>
          <fieldset
            disabled={mati}
            className="pointer-events-auto mt-2 mb-5 w-fit max-w-full min-w-0 self-center lg:mt-0 lg:mb-7 lg:self-end"
          >
            <legend className="sr-only">Tampilan</legend>
            <div className="flex gap-0.5 rounded-full bg-[#08251b]/60 p-1 max-[299px]:grid max-[299px]:grid-cols-2 max-[299px]:rounded-[1.6rem] max-[219px]:grid-cols-1">
              {tahapan.map((t, i) => (
                <button
                  key={t}
                  type="button"
                  aria-pressed={tahap === i}
                  onClick={() => keTahap(i)}
                  className="min-h-11 rounded-full px-[clamp(0.5rem,2.6vw,1.25rem)] leading-tight font-semibold text-foreground/85 transition-colors hover:text-foreground aria-pressed:bg-foreground aria-pressed:text-background"
                >
                  {t}
                </button>
              ))}
            </div>
          </fieldset>
        </div>
      </div>

      <div className="panel grid gap-[clamp(0.4rem,0.9vw,0.9rem)] rounded-none! sm:grid-cols-2 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1.2fr)_minmax(0,1.1fr)_minmax(0,1.2fr)] xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1.6fr)_minmax(0,1.45fr)_minmax(0,1.4fr)]">
        <div className={`${kartu} grid content-center gap-x-6 gap-y-2 xl:grid-cols-2`}>
          {(
            [
              ['l', 'Lebar lahan'],
              ['p', 'Panjang lahan'],
            ] as const
          ).map(([k, nama]) => (
            <label key={k} className="block min-w-0">
              <span className="flex flex-wrap justify-between gap-x-2">
                <span className="text-[0.95rem] text-foreground/75">{nama}</span>
                <b className="font-semibold">{q[k]} m</b>
              </span>
              <input
                type="range"
                min={batas[k][0]}
                max={batas[k][1]}
                value={q[k]}
                onChange={(e) => ubah({ [k]: +e.target.value })}
                className="geser"
                style={
                  {
                    '--isi': `${((q[k] - batas[k][0]) / (batas[k][1] - batas[k][0])) * 100}%`,
                  } as React.CSSProperties
                }
              />
            </label>
          ))}
        </div>
        <div
          className={`${kartu} grid content-center gap-x-4 gap-y-3 xl:grid-cols-[minmax(0,5fr)_minmax(0,9fr)]`}
        >
          <fieldset className="min-w-0">
            <legend className={judulKecil}>Lantai</legend>
            <div className={deret}>
              {([1, 2] as const).map((n) => (
                <label key={n} className={butir}>
                  <input
                    type="radio"
                    name="lantai"
                    checked={q.lantai === n}
                    onChange={() => ubah({ lantai: n })}
                    className="absolute inset-0 size-full cursor-pointer opacity-0"
                  />
                  {n}
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset className="min-w-0">
            <legend className={judulKecil}>Kamar tidur</legend>
            <div className={`${deret} max-[239px]:flex-wrap max-[239px]:rounded-3xl`}>
              {[1, 2, 3, 4, 5].map((n) => (
                <label
                  key={n}
                  className={butir}
                  title={kamarMuat(q, n) ? undefined : 'Tidak muat di lahan ini'}
                >
                  <input
                    type="radio"
                    name="kamar"
                    checked={q.kamar === n}
                    disabled={!kamarMuat(q, n) && q.kamar !== n}
                    onChange={() => ubah({ kamar: n })}
                    className="absolute inset-0 size-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
                  />
                  {n}
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        <div
          className={`${kartu} grid content-center gap-3 xl:grid-cols-[minmax(0,1fr)_auto] xl:items-end`}
        >
          <fieldset className="min-w-0">
            <legend className={judulKecil}>Atap</legend>
            <div className={deret}>
              {atapan.map((a) => (
                <label key={a.id} className={butir}>
                  <input
                    type="radio"
                    name="atap"
                    checked={q.atap === a.id}
                    onChange={() => {
                      ubah({ atap: a.id });
                      keTahap(3);
                    }}
                    className="absolute inset-0 size-full cursor-pointer opacity-0"
                  />
                  {a.nama}
                </label>
              ))}
            </div>
          </fieldset>
          <button
            type="button"
            aria-pressed={q.balik}
            onClick={() => ubah({ balik: !q.balik })}
            className="inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full bg-background px-4.5 font-semibold transition-colors hover:bg-surface-2 aria-pressed:bg-foreground aria-pressed:text-background"
          >
            <FontAwesomeIcon icon={faRightLeft} className="size-4" />
            Balik
            <span className="sr-only">kiri dan kanan denah</span>
          </button>
        </div>
        <div className="grid min-w-0 content-between gap-3 rounded-[clamp(1.5rem,2.2vw,2rem)] bg-helm p-[clamp(0.9rem,1.5vw,1.4rem)] text-[#1d1206]">
          <div className="flex flex-wrap items-center justify-between gap-x-3">
            <p className="text-[1.15rem] leading-tight font-bold" aria-live="polite">
              Bangunan ±{info.bangunan} m²
            </p>
            <button
              type="button"
              onClick={salin}
              className="inline-flex min-h-11 items-center gap-2 font-semibold underline decoration-[#1d1206]/40 underline-offset-4 hover:decoration-[#1d1206]"
            >
              <FontAwesomeIcon icon={faLink} className="size-3.5" />
              Salin link
            </button>
          </div>
          <p role="status" className="text-[0.95rem] font-semibold break-all empty:hidden">
            {kabar}
          </p>
          <a
            href={buildWhatsAppLink(pesan)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-13 items-center justify-center gap-2.5 rounded-full bg-[#10251c] px-4 text-center text-[1.05rem] font-semibold text-white transition-colors hover:bg-[#1c3d30] focus-visible:outline-[#10251c]"
          >
            <WhatsAppIcon className="size-5 shrink-0" />
            Kirim denah ini
            <span className="sr-only"> lewat WhatsApp (tab baru)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
