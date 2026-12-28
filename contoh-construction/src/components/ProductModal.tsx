'use client';

// Detail pekerjaan dalam pop-up. Dibuka lewat link #produk-<slug>, jadi bisa dibagikan dan tombol Back menutupnya.
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBookmark,
  faChevronLeft,
  faChevronRight,
  faShareNodes,
  faXmark,
} from '@fortawesome/free-solid-svg-icons';
import { WhatsAppIcon } from './icons';
import {
  fotoKarya,
  getCategory,
  getProduct,
  products,
  type CategorySlug,
  type Product,
} from '@/data/products';
import { ubahSimpanan, useSimpanan } from '@/lib/simpan';
import { buildWhatsAppLink, productMessage, productUrl } from '@/lib/whatsapp';

const AWALAN = '#produk-';
const dariHash = () =>
  location.hash.startsWith(AWALAN)
    ? (getProduct(location.hash.slice(AWALAN.length)) ?? null)
    : null;
const bulat =
  'grid size-11 max-[219px]:size-10 shrink-0 place-items-center rounded-md border border-line transition hover:border-foreground';

const lingkup: Record<CategorySlug, string> = {
  rumah: 'Gambar kerja, struktur, atap, sampai finishing',
  gedung: 'Struktur, fasad, dan instalasi',
  renovasi: 'Bongkar, perkuatan, dan perapian',
  interior: 'Gambar, pembuatan, dan pemasangan',
  taman: 'Perkerasan, tanaman, dan bangunan taman',
  struktur: 'Pondasi, beton bertulang, atau baja',
};

export function ProductModal() {
  const ref = useRef<HTMLDialogElement>(null);
  const isi = useRef<HTMLDivElement>(null);
  const [p, setP] = useState<Product | null>(null);
  const [foto, setFoto] = useState(0);
  const [kabar, setKabar] = useState('');
  const simpanan = useSimpanan();

  useEffect(() => {
    const baca = () => {
      setP(dariHash());
      setFoto(0);
      setKabar('');
    };
    baca();
    window.addEventListener('hashchange', baca);
    window.addEventListener('popstate', baca);
    return () => {
      window.removeEventListener('hashchange', baca);
      window.removeEventListener('popstate', baca);
    };
  }, []);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (p && !d.open) d.showModal();
    if (!p && d.open) d.close();
    document.body.style.overflow = p ? 'hidden' : '';
    isi.current?.scrollTo(0, 0);
    return () => {
      document.body.style.overflow = '';
    };
  }, [p]);

  const tutup = () => {
    // Hapus hash tanpa melompat ke atas halaman
    history.replaceState(history.state, '', location.pathname + location.search);
    setP(null);
  };
  const pindah = (n: number) => {
    if (!p) return;
    const sama = products.filter((x) => x.category === p.category);
    const q = sama[(sama.indexOf(p) + n + sama.length) % sama.length]!;
    history.replaceState(history.state, '', `${AWALAN}${q.slug}`);
    setP(q);
    setFoto(0);
    setKabar('');
  };
  const bagikan = async () => {
    if (!p) return;
    const url = productUrl(p.slug);
    try {
      if (navigator.share && matchMedia('(pointer: coarse)').matches)
        await navigator.share({ title: p.name, url });
      else {
        await navigator.clipboard.writeText(url);
        setKabar('Link disalin');
      }
    } catch (e) {
      if ((e as Error).name !== 'AbortError') setKabar(url);
    }
  };

  const ukuran = p?.photos[foto] ?? p?.photos[0];
  const simpan = !!p && simpanan.includes(p.slug);

  return (
    <dialog
      ref={ref}
      aria-labelledby="judul-pekerjaan"
      onCancel={(e) => {
        e.preventDefault();
        tutup();
      }}
      onClick={(e) => e.target === e.currentTarget && tutup()}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') pindah(1);
        if (e.key === 'ArrowLeft') pindah(-1);
      }}
      className="m-auto max-h-[94dvh] w-[min(96vw,66rem)] max-w-none overflow-hidden rounded-lg bg-background p-0 text-foreground shadow-2xl backdrop:bg-black/75"
    >
      {p && ukuran && (
        <div ref={isi} className="max-h-[94dvh] overflow-y-auto overscroll-contain">
          <div className="sticky top-0 z-20 flex items-center gap-2 bg-background/95 px-3 max-[219px]:gap-1 max-[219px]:px-1.5 py-2 sm:px-5">
            <button
              type="button"
              onClick={() => pindah(-1)}
              aria-label="Pekerjaan sebelumnya"
              className={bulat}
            >
              <FontAwesomeIcon icon={faChevronLeft} className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => pindah(1)}
              aria-label="Pekerjaan berikutnya"
              className={bulat}
            >
              <FontAwesomeIcon icon={faChevronRight} className="size-4" />
            </button>
            <button type="button" onClick={tutup} aria-label="Tutup" className={`${bulat} ml-auto`}>
              <FontAwesomeIcon icon={faXmark} className="size-5" />
            </button>
          </div>
          <div className="grid gap-6 px-3 pb-6 max-[219px]:px-2 sm:px-5 max-md:grid-cols-1 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:gap-9">
            <div className="min-w-0">
              <Image
                key={`${p.slug}${foto}`}
                src={fotoKarya(p.slug, foto)}
                alt={`${p.name}, foto ${foto + 1}`}
                width={ukuran[0]}
                height={ukuran[1]}
                priority
                className="animate-in mx-auto max-h-[72dvh] w-auto max-w-full rounded-md"
              />
              {p.photos.length > 1 && (
                <div className="mt-3 flex justify-center gap-2">
                  {p.photos.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setFoto(i)}
                      aria-label={`Foto ${i + 1}`}
                      aria-pressed={i === foto}
                      className="relative size-16 overflow-hidden rounded-md opacity-65 ring-accent transition hover:opacity-100 aria-pressed:opacity-100 aria-pressed:ring-3"
                    >
                      <Image
                        src={fotoKarya(p.slug, i, true)}
                        alt=""
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="min-w-0">
              <p className="text-[0.95rem] text-muted">{getCategory(p.category).name}</p>
              <h2
                id="judul-pekerjaan"
                className="mt-1 font-serif text-[clamp(1.4rem,1.1rem+1.6vw,2.3rem)] leading-tight font-semibold text-balance [overflow-wrap:anywhere]"
              >
                {p.name}
              </h2>
              <p className="mt-3 text-[1.05rem] leading-relaxed">{p.text}</p>
              <dl className="mt-5 grid gap-x-5 gap-y-2.5 border-y border-line py-4 min-[360px]:grid-cols-[auto_minmax(0,1fr)]">
                <dt className="text-muted">Lingkup</dt>
                <dd>{lingkup[p.category]}</dd>
                <dt className="text-muted">Ukuran</dt>
                <dd>Mengikuti lahan dan kebutuhan Anda</dd>
                <dt className="text-muted">Biaya</dt>
                <dd>Dihitung di RAB sesudah survei lokasi</dd>
              </dl>
              <div className="mt-5 flex flex-wrap gap-2">
                <a
                  href={buildWhatsAppLink(productMessage(p))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 flex-1 basis-52 items-center justify-center gap-2.5 rounded-md bg-accent px-5 max-[219px]:px-2 text-center font-semibold text-background transition hover:bg-accent-strong"
                >
                  <WhatsAppIcon className="size-5 shrink-0" />
                  Tanya biaya
                  <span className="sr-only"> lewat WhatsApp (tab baru)</span>
                </a>
                <button
                  type="button"
                  aria-pressed={simpan}
                  onClick={() => ubahSimpanan(p.slug)}
                  className="inline-flex min-h-12 items-center gap-2 rounded-md border border-line px-4 font-semibold transition hover:border-foreground aria-pressed:border-accent aria-pressed:text-accent-strong"
                >
                  <FontAwesomeIcon icon={faBookmark} className="size-4" />
                  {simpan ? 'Tersimpan' : 'Simpan'}
                </button>
                <button
                  type="button"
                  onClick={bagikan}
                  className="inline-flex min-h-12 items-center gap-2 rounded-md border border-line px-4 font-semibold transition hover:border-foreground"
                >
                  <FontAwesomeIcon icon={faShareNodes} className="size-4" />
                  Bagikan
                </button>
              </div>
              <p role="status" className="mt-2 min-h-6 text-[0.95rem] break-all text-sage">
                {kabar}
              </p>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
