'use client';

// Bagian rancang di Beranda: rumah 3D yang terbangun dari pondasi sampai finishing. Meteran di bawah mengatur tahapnya,
// kartu di samping mengatur ukuran, lantai, dan atap. Pilihannya dikirim lewat WhatsApp.
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRotateLeft, faHandPointer, faLink } from '@fortawesome/free-solid-svg-icons';
import { WhatsAppIcon } from './icons';
import { fotoKarya } from '@/data/products';
import { siteConfig } from '@/lib/config';
import {
  awal,
  bacaRumah,
  barisHitungan,
  batas,
  pilihanAtap,
  tahapan,
  tulisRumah,
  type Rumah,
} from '@/lib/rumah';
import type { RumahTahap } from '@/lib/rumah3d';
import { buildWhatsAppLink } from '@/lib/whatsapp';

const pilihan =
  'relative inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-md border border-line px-2 text-center text-[0.95rem] leading-tight font-semibold transition hover:border-foreground/50 disabled:opacity-40 has-checked:border-foreground has-checked:bg-foreground has-checked:text-background has-focus-visible:outline-3 has-focus-visible:outline-accent';
const AKHIR = tahapan.length;

export function RumahTigaD() {
  const bagian = useRef<HTMLElement>(null);
  const wadah = useRef<HTMLDivElement>(null);
  const kosong = useRef<HTMLDivElement>(null);
  const alat = useRef<RumahTahap | null>(null);
  const seret = useRef<{ x: number; y: number } | null>(null);
  const [status, setStatus] = useState<'muat' | 'siap' | 'gagal'>('muat');
  const [r, setR] = useState<Rumah>(awal);
  const [maju, setMaju] = useState(0);
  const [pernahPutar, setPernahPutar] = useState(false);
  const [kabar, setKabar] = useState('');
  const pilih = useRef(r);

  const ubah = (q: Partial<Rumah>) => {
    const baru = { ...pilih.current, ...q };
    pilih.current = baru;
    setR(baru);
    setKabar('');
    alat.current?.bangun(baru);
  };

  useEffect(() => {
    let batal = false;
    const el = wadah.current!;
    const ukur = () => {
      // Pengamat ukuran sempat terpanggil sekali saat pindah halaman
      if (!kosong.current || !alat.current) return;
      const a = el.getBoundingClientRect();
      const b = kosong.current.getBoundingClientRect();
      alat.current.ukuran(a.width, a.height, {
        atas: b.top - a.top,
        kanan: a.right - b.right,
        bawah: a.bottom - b.bottom,
        kiri: b.left - a.left,
      });
    };
    const amati = new ResizeObserver(ukur);
    amati.observe(el);
    amati.observe(kosong.current!);
    const tema = () => alat.current?.malam(document.documentElement.dataset.theme === 'dark');
    const amatiTema = new MutationObserver(tema);
    amatiTema.observe(document.documentElement, { attributeFilter: ['data-theme'] });
    const dariLink = () => {
      const x = bacaRumah(location.hash);
      if (!x) return false;
      pilih.current = x;
      setR(x);
      alat.current?.bangun(x);
      return true;
    };
    const hash = () => {
      if (!dariLink()) return;
      alat.current?.keTahap(AKHIR);
      bagian.current?.scrollIntoView();
    };
    window.addEventListener('hashchange', hash);

    // Dibangun saat bagian ini benar-benar terlihat, supaya prosesnya tidak terlewat
    let mulai = () => {};
    const lihat = new IntersectionObserver(
      (es) => {
        // Beberapa laporan bisa datang sekaligus; yang terakhir = keadaan sekarang
        if (!es.at(-1)!.isIntersecting) return;
        lihat.disconnect();
        mulai();
      },
      { rootMargin: '0px 0px -45% 0px' },
    );
    // Kode 3D baru diunduh saat bagian ini hampir terlihat
    const siapkan = () =>
      import('@/lib/rumah3d')
        .then(({ RumahTahap }) => {
          if (batal) return;
          // Kanvas baru tiap kali dipasang, karena konteks WebGL-nya dilepas saat pindah halaman
          const kanvas = document.createElement('canvas');
          kanvas.className = 'absolute inset-0 size-full';
          const a = new RumahTahap(kanvas, () => {}, setMaju);
          el.append(kanvas);
          alat.current = a;
          const langsung = dariLink();
          a.bangun(pilih.current);
          tema();
          ukur();
          setStatus('siap');
          // Sekali jalan dari pondasi sampai jadi; link pilihan langsung ke hasilnya
          if (langsung) {
            a.geser(AKHIR);
            setMaju(a.posisi);
            bagian.current?.scrollIntoView();
            return;
          }
          mulai = () => {
            a.keTahap(AKHIR, true);
            setMaju(a.posisi);
          };
          lihat.observe(el);
        })
        .catch(() => !batal && setStatus('gagal'));
    const dekat = new IntersectionObserver(
      (es) => {
        if (!es.at(-1)!.isIntersecting) return;
        dekat.disconnect();
        void siapkan();
      },
      { rootMargin: '900px 0px' },
    );
    if (bacaRumah(location.hash)) void siapkan();
    else dekat.observe(el);
    return () => {
      batal = true;
      window.removeEventListener('hashchange', hash);
      amati.disconnect();
      lihat.disconnect();
      dekat.disconnect();
      amatiTema.disconnect();
      alat.current?.buang();
      alat.current = null;
      el.replaceChildren();
    };
  }, []);

  const keTahap = (n: number, dariAwal = false) => {
    const a = alat.current;
    if (!a) return;
    if (dariAwal) a.geser(0);
    a.keTahap(n, dariAwal);
    setMaju(a.posisi);
  };
  const salin = async () => {
    const url = `${location.origin}/${tulisRumah(r)}`;
    try {
      await navigator.clipboard.writeText(url);
      setKabar('Link disalin');
    } catch {
      setKabar(url);
    }
  };

  const mati = status !== 'siap';
  // Tahap ke-n selesai saat maju = n
  const kini = Math.min(AKHIR - 1, Math.max(0, Math.ceil(maju - 0.02) - 1));
  const namaAtap = pilihanAtap.find((a) => a.id === r.atap)!.label;
  const ringkas = `${r.p} x ${r.l} m, ${r.lantai} lantai, atap ${namaAtap.toLowerCase()}`;
  const pesan = [
    `Halo ${siteConfig.name}, saya merancang rumah di website:`,
    `Ukuran bangunan: ${r.p} x ${r.l} m`,
    `Jumlah lantai: ${r.lantai}`,
    `Atap: ${namaAtap}`,
    'Boleh dibantu survei dan RAB-nya?',
    '',
    `${siteConfig.url}/${tulisRumah(r)}`,
  ].join('\n');

  return (
    <section
      id="rancang"
      ref={bagian}
      aria-labelledby="judul-rancang"
      className="relative scroll-mt-16 overflow-hidden py-4 sm:scroll-mt-20 lg:py-6"
    >
      <div className="wrap grid gap-x-8 lg:grid-cols-[minmax(0,1fr)_21rem] xl:grid-cols-[minmax(0,1fr)_23rem]">
        <div className="relative min-w-0 lg:static">
          {/* Kanvas selebar layar; rumahnya menempati kotak kosong di antara teks dan kartu */}
          <div
            ref={wadah}
            role="img"
            aria-label={`Model 3D rumah ${ringkas}. Tahap: ${tahapan[kini]!.nama}.`}
            onPointerDown={(e) => {
              seret.current = { x: e.clientX, y: e.clientY };
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              const s = seret.current;
              if (!s) return;
              alat.current?.putar((s.x - e.clientX) * 0.008, (e.clientY - s.y) * 0.005);
              seret.current = { x: e.clientX, y: e.clientY };
              setPernahPutar(true);
            }}
            onPointerUp={() => (seret.current = null)}
            onPointerCancel={() => (seret.current = null)}
            className={`absolute inset-y-0 -inset-x-[clamp(0.75rem,4vw,2.5rem)] cursor-grab touch-pan-y transition-opacity duration-700 active:cursor-grabbing lg:inset-0 ${status === 'siap' ? 'opacity-100' : 'opacity-0'}`}
          />
          <div className="pointer-events-none relative flex min-w-0 flex-col lg:h-[clamp(36rem,calc(100svh-5rem),76rem)]">
            <div className="pt-5 sm:pt-7 lg:pt-6 xl:max-w-[19rem] 2xl:max-w-[24rem]">
              <h2
                id="judul-rancang"
                className="font-serif text-[clamp(1.5rem,0.6rem+6.4vw,3.4rem)] leading-[1.02] font-semibold tracking-[-0.02em] text-balance [overflow-wrap:anywhere] lg:text-[clamp(2.3rem,0.7rem+2.5vw,4.6rem)]"
              >
                Dari pondasi jadi rumah
              </h2>
              <p className="mt-3 max-w-[34rem] [overflow-wrap:anywhere] text-[clamp(0.98rem,0.94rem+0.25vw,1.15rem)] leading-relaxed text-foreground/85">
                Atur ukuran, lantai, dan atapnya, lalu lihat urutan pembangunannya.
              </p>
            </div>
            <div
              ref={kosong}
              className="mt-3 h-[clamp(15rem,88vw,32rem)] shrink-0 lg:h-auto lg:min-h-0 lg:flex-1 xl:absolute xl:inset-x-0 xl:top-5 xl:bottom-36 xl:mt-0 xl:ml-[15rem] 2xl:ml-[18rem]"
            />
            {status === 'gagal' && (
              <div className="absolute inset-x-0 top-[34%] bottom-36 xl:top-5 xl:left-[20rem] 2xl:left-[25rem]">
                <Image
                  src={fotoKarya('rumah-kaca-lebar')}
                  alt="Rumah dua lantai berdinding kaca"
                  fill
                  sizes="70vw"
                  className="gambar-cadangan object-contain"
                />
              </div>
            )}
            {status === 'muat' && (
              <p role="status" className="absolute inset-x-0 top-[55%] text-center text-muted">
                Menyiapkan lahan
              </p>
            )}

            {/* Meteran tahap */}
            <div
              className={`pointer-events-auto mt-auto pb-5 ${status === 'gagal' ? 'invisible' : ''}`}
            >
              <p className="mb-2 min-h-6 text-[0.98rem] leading-snug" aria-live="polite">
                {maju >= AKHIR && !pernahPutar ? (
                  <>
                    <FontAwesomeIcon icon={faHandPointer} className="mr-2 size-3.5 text-accent" />
                    Geser rumahnya untuk memutar
                  </>
                ) : (
                  tahapan[kini]!.ket
                )}
              </p>
              <div className="meteran relative h-9 rounded-[3px] shadow-[0_3px_0_rgb(33_28_23/0.35)]">
                <input
                  type="range"
                  min={1}
                  max={AKHIR}
                  step={0.01}
                  value={Math.max(1, maju)}
                  disabled={mati}
                  onChange={(e) => {
                    setMaju(+e.target.value);
                    alat.current?.geser(+e.target.value);
                  }}
                  aria-label="Tahap pembangunan"
                  aria-valuetext={tahapan[kini]!.nama}
                  className="geser-meteran absolute inset-x-0 -inset-y-1.5 w-full"
                />
              </div>
              <div className="mt-2 flex justify-between">
                {tahapan.map((t, i) => (
                  <button
                    key={t.nama}
                    type="button"
                    disabled={mati}
                    aria-pressed={kini === i}
                    aria-label={t.nama}
                    onClick={() => keTahap(i + 1)}
                    className="min-h-11 min-w-0 text-[clamp(0.72rem,0.5rem+1.1vw,1rem)] leading-tight text-foreground/80 transition hover:text-foreground aria-pressed:font-bold aria-pressed:text-foreground"
                  >
                    {/* Layar sangat kecil: hanya tahap aktif yang ditulis, sisanya angka */}
                    <span className={kini === i ? '' : 'max-[299px]:hidden'}>{t.nama}</span>
                    {kini !== i && <span className="px-1 min-[300px]:hidden">{i + 1}</span>}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
        <KartuRancangan
          r={r}
          ubah={ubah}
          mati={mati}
          kabar={kabar}
          ulang={() => keTahap(AKHIR, true)}
          salin={salin}
          tautan={buildWhatsAppLink(pesan)}
        />
      </div>
    </section>
  );
}

type PropsKartu = {
  r: Rumah;
  ubah: (q: Partial<Rumah>) => void;
  mati: boolean;
  kabar: string;
  ulang: () => void;
  salin: () => void;
  tautan: string;
};

function KartuRancangan({ r, ubah, mati, kabar, ulang, salin, tautan }: PropsKartu) {
  return (
    <div className="relative min-w-0 self-center pb-10 lg:py-6">
      <div className="rounded-lg bg-surface p-4 shadow-[0_18px_40px_-24px_rgb(0_0_0/0.5)] max-[219px]:p-2 sm:p-5">
        <h3 className="font-serif text-xl font-semibold">Rancang rumah Anda</h3>
        <div className="mt-3 grid gap-4 sm:max-lg:grid-cols-2 sm:max-lg:gap-x-8">
          <div className="grid min-w-0 content-start gap-3">
            <div className="grid grid-cols-2 gap-x-4 max-[259px]:grid-cols-1">
              {(
                [
                  ['p', 'Lebar'],
                  ['l', 'Panjang'],
                ] as const
              ).map(([k, nama]) => (
                <label key={k} className="min-w-0 text-[0.95rem]">
                  <span className="text-muted">{nama}</span>{' '}
                  <b className="font-semibold">{r[k]} m</b>
                  <input
                    type="range"
                    min={batas[k][0]}
                    max={batas[k][1]}
                    value={r[k]}
                    onChange={(e) => ubah({ [k]: +e.target.value })}
                    className="ukuran block"
                  />
                </label>
              ))}
            </div>
            <fieldset className="flex min-w-0 gap-2 max-[219px]:flex-wrap">
              <legend className="sr-only">Jumlah lantai</legend>
              {([1, 2] as const).map((n) => (
                <label key={n} className={pilihan}>
                  <input
                    type="radio"
                    name="lantai"
                    checked={r.lantai === n}
                    onChange={() => ubah({ lantai: n })}
                    className="absolute inset-0 size-full cursor-pointer opacity-0"
                  />
                  {n} lantai
                </label>
              ))}
            </fieldset>
            <fieldset className="min-w-0">
              <legend className="mb-1.5 text-[0.95rem] text-muted">Atap</legend>
              <div className="flex gap-2 max-[259px]:flex-wrap">
                {pilihanAtap.map((a) => (
                  <label key={a.id} className={pilihan}>
                    <input
                      type="radio"
                      name="atap"
                      checked={r.atap === a.id}
                      onChange={() => ubah({ atap: a.id })}
                      className="absolute inset-0 size-full cursor-pointer opacity-0"
                    />
                    {a.label}
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
          <div className="min-w-0">
            <dl>
              {barisHitungan(r).map(([k, v]) => (
                <div
                  key={k}
                  className="flex flex-wrap justify-between gap-x-3 border-b border-line py-1.5 text-[0.95rem]"
                >
                  <dt className="text-muted">{k}</dt>
                  <dd className="font-semibold tabular-nums">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-2 text-[0.9rem] leading-snug text-muted">
              Hitungan kasar dari gambar ini, bukan RAB.
            </p>
          </div>
        </div>
        <div className="mt-4 grid gap-2">
          <div className="flex flex-wrap gap-2">
            <button type="button" disabled={mati} onClick={ulang} className={pilihan}>
              <FontAwesomeIcon icon={faArrowRotateLeft} className="size-3.5" />
              Bangun ulang
            </button>
            <button type="button" onClick={salin} className={pilihan}>
              <FontAwesomeIcon icon={faLink} className="size-3.5" />
              Salin link
            </button>
          </div>
          <p role="status" className="text-[0.95rem] break-all text-sage empty:hidden">
            {kabar}
          </p>
          <a
            href={tautan}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md bg-accent px-4 text-center font-semibold text-background transition hover:bg-accent-strong"
          >
            <WhatsAppIcon className="size-5 shrink-0" />
            Minta RAB rumah ini
            <span className="sr-only"> lewat WhatsApp (tab baru)</span>
          </a>
        </div>
      </div>
    </div>
  );
}
