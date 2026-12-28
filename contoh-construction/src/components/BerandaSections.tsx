// Isi Beranda di bawah rumah 3D: foto tiap tahap, contoh pekerjaan, jenis pondasi, dan ajakan.
import Image from 'next/image';
import Link from 'next/link';
import { ProductCard } from './ProductCard';
import { SectionHeading } from './SectionHeading';
import { WhatsAppButton } from './WhatsAppButton';
import { categories, fotoKarya, getProduct, products } from '@/data/products';
import { siteConfig } from '@/lib/config';

const bukti = [
  { slug: 'pondasi-galian', judul: 'Pondasi', isi: 'Galian dan rangka besi dicek sebelum dicor.' },
  {
    slug: 'pembesian-lantai',
    judul: 'Struktur',
    isi: 'Besi pelat lantai disusun di atas bekisting.',
  },
  { slug: 'dinding-bata-ringan', judul: 'Dinding', isi: 'Blok dinding dipasang lapis demi lapis.' },
  {
    slug: 'rumah-dua-lantai-kolam',
    judul: 'Siap huni',
    isi: 'Rumah selesai, halaman ikut dirapikan.',
  },
];

export function BuktiSection() {
  return (
    <section aria-labelledby="judul-bukti" className="bg-surface py-[clamp(3.5rem,8vw,7rem)]">
      <div className="wrap">
        <SectionHeading
          id="judul-bukti"
          title="Urutan yang sama di lapangan"
          description="Setiap tahap difoto dan dilaporkan sebelum lanjut ke tahap berikutnya."
        />
        <ol className="mt-9 grid grid-cols-2 gap-x-3 gap-y-8 max-[259px]:grid-cols-1 sm:gap-x-6 lg:grid-cols-4">
          {bukti.map((b) => (
            <li key={b.slug} className="reveal min-w-0">
              <a href={`#produk-${b.slug}`} className="group block">
                <span className="bingkai relative block aspect-[3/4] overflow-hidden">
                  <Image
                    src={fotoKarya(b.slug)}
                    alt={getProduct(b.slug)!.name}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </span>
                <h3 className="mt-3 font-serif text-xl font-semibold [overflow-wrap:anywhere]">
                  {b.judul}
                </h3>
              </a>
              <p className="mt-1 leading-relaxed text-muted">{b.isi}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const unggulan = [
  'rumah-tropis-limasan',
  'dapur-kayu-hitam',
  'kantor-kaca-lengkung',
  'pergola-deck',
  'rumah-fasad-abu',
  'penyangga-sementara',
  'kamar-mandi-kisi',
  'gudang-baja',
];

export function PilihanSection() {
  return (
    <section aria-labelledby="judul-pilihan" className="py-[clamp(3.5rem,8vw,7rem)]">
      <div className="wrap">
        <SectionHeading
          id="judul-pilihan"
          title={`${products.length} pekerjaan untuk dicontoh`}
          description="Pilih yang mendekati, lalu ceritakan lahan dan kebutuhan Anda."
        />
        <ul className="mt-9 grid gap-x-4 gap-y-9 min-[360px]:grid-cols-2 sm:gap-x-6 lg:grid-cols-4">
          {unggulan.map((s) => (
            <li key={s} className="reveal min-w-0">
              <ProductCard product={getProduct(s)!} />
            </li>
          ))}
        </ul>
        <ul className="mt-12 grid border-t border-line sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-3">
          {categories.map((c) => (
            <li key={c.slug} className="border-b border-line">
              <Link
                href={`/proyek/?kategori=${c.slug}`}
                className="group flex min-h-20 items-center gap-4 py-3 max-[219px]:block"
              >
                <Image
                  src={fotoKarya(products.find((p) => p.category === c.slug)!.slug, 0, true)}
                  alt=""
                  width={64}
                  height={64}
                  className="size-14 shrink-0 rounded-md object-cover"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[1.08rem] leading-snug font-semibold underline decoration-transparent underline-offset-4 transition group-hover:decoration-accent">
                    {c.name}
                  </span>
                  <span className="block text-[0.95rem] leading-snug text-muted">{c.text}</span>
                </span>
                <span className="text-lg text-muted tabular-nums">
                  {products.filter((p) => p.category === c.slug).length}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const pondasi = [
  {
    nama: 'Batu kali',
    isi: 'Umum untuk rumah satu lantai di tanah keras.',
    gambar: (
      <>
        <path d="M44 60h32l16 58H28z" fill="#8d8a83" stroke="#5f5b56" strokeWidth="1.5" />
        <path
          d="M40 74h20l4 14H36zM62 74h18l4 14H66zM35 90h22l3 13H31zM59 90h27l3 13H62zM30 105h28v12H28zM60 105h29l3 12H60z"
          fill="#a8a49b"
          stroke="#5f5b56"
          strokeWidth="1"
        />
        <path d="M22 118h76v7H22z" fill="#d8bd8b" />
        <path d="M48 46h24v15H48z" fill="#c4c1ba" stroke="#5f5b56" strokeWidth="1.5" />
        <path d="M51 8h18v38H51z" fill="#97371a" />
      </>
    ),
  },
  {
    nama: 'Cakar ayam',
    isi: 'Telapak beton di bawah kolom, umum untuk dua lantai.',
    gambar: (
      <>
        <path d="M18 142h84v7H18z" fill="#d8bd8b" />
        <path
          d="M50 8h20v110l28 12v12H22v-12l28-12z"
          fill="#c4c1ba"
          stroke="#5f5b56"
          strokeWidth="1.5"
        />
        <path
          d="M55 8v126M65 8v126M27 137h66M52 24h16M52 40h16M52 56h16M52 72h16M52 88h16M52 104h16"
          fill="none"
          stroke="#97371a"
          strokeWidth="2"
        />
      </>
    ),
  },
  {
    nama: 'Bored pile',
    isi: 'Tiang bor sampai tanah keras, untuk tanah lunak atau gedung.',
    gambar: (
      <>
        <path d="M50 8h20v42H50z" fill="#c4c1ba" stroke="#5f5b56" strokeWidth="1.5" />
        <path d="M24 50h72v22H24z" fill="#c4c1ba" stroke="#5f5b56" strokeWidth="1.5" />
        <path
          d="M32 72h18v112H32zM70 72h18v112H70z"
          fill="#b3b0a8"
          stroke="#5f5b56"
          strokeWidth="1.5"
        />
        <path
          d="M37 60v118M45 60v118M75 60v118M83 60v118M29 64h62M55 8v54M65 8v54"
          fill="none"
          stroke="#97371a"
          strokeWidth="2"
        />
      </>
    ),
  },
];

/** Potongan tiga jenis pondasi; garis atas = muka tanah */
export function PondasiSection() {
  return (
    <section aria-labelledby="judul-pondasi" className="bg-surface py-[clamp(3.5rem,8vw,7rem)]">
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-16">
        <div>
          <SectionHeading
            id="judul-pondasi"
            title="Batu kali, cakar ayam, atau bored pile?"
            description="Pilihannya mengikuti jumlah lantai dan kekuatan tanah. Jenis dan kedalamannya diputuskan sesudah lokasi dicek."
          />
          <p className="reveal mt-4 max-w-[62ch] leading-relaxed">
            Belum tahu yang mana? Kirim lokasi lahan dan rencana jumlah lantainya.
          </p>
          <div className="reveal mt-6">
            <WhatsAppButton
              message={`Halo ${siteConfig.name}, saya mau tanya pondasi. Lokasi lahan: ... Rencana jumlah lantai: ...`}
            >
              Tanya pondasi
            </WhatsAppButton>
          </div>
        </div>
        <ul className="reveal grid grid-cols-3 gap-[clamp(0.5rem,3vw,2.5rem)] max-[479px]:grid-cols-1">
          {pondasi.map((p) => (
            <li
              key={p.nama}
              className="min-w-0 max-[479px]:grid max-[479px]:grid-cols-[38%_minmax(0,1fr)] max-[479px]:items-center max-[479px]:gap-4 max-[259px]:block"
            >
              <svg viewBox="0 0 120 200" aria-hidden="true" className="block w-full rounded-md">
                <rect y="46" width="120" height="154" fill="var(--tanah)" />
                {p.gambar}
                <path d="M0 46h46M74 46h46" stroke="var(--foreground)" strokeWidth="2" />
              </svg>
              <div className="min-w-0">
                <h3 className="mt-3 font-serif text-[clamp(1.1rem,0.9rem+0.8vw,1.5rem)] leading-tight font-semibold [overflow-wrap:anywhere]">
                  {p.nama}
                </h3>
                <p className="mt-1.5 leading-snug text-muted">{p.isi}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function AjakanSection() {
  return (
    <section aria-labelledby="judul-ajakan" className="theme-dark relative isolate overflow-hidden">
      <Image
        src={fotoKarya('gedung-tower-crane')}
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover object-[50%_30%]"
      />
      <div className="absolute inset-0 -z-10 bg-[#1b1815]/80" />
      <div className="wrap py-[clamp(4rem,10vw,8rem)]">
        <h2
          id="judul-ajakan"
          className="reveal max-w-[18ch] font-serif text-[clamp(1.6rem,1rem+3.6vw,3.6rem)] leading-[1.06] font-semibold text-balance [overflow-wrap:anywhere]"
        >
          Punya lahan atau rumah lama?
        </h2>
        <p className="reveal mt-4 max-w-[56ch] text-[1.08rem] leading-relaxed">
          Ceritakan lewat WhatsApp. Lingkup kerja, biaya, dan jadwal ditulis di RAB sebelum
          pekerjaan dimulai.
        </p>
        <div className="reveal mt-7 flex flex-wrap gap-3">
          <WhatsAppButton>Mulai konsultasi</WhatsAppButton>
          <Link
            href="/konsultasi/"
            className="inline-flex min-h-12 items-center rounded-md border border-foreground/50 px-6 font-semibold transition hover:border-foreground hover:bg-foreground hover:text-background"
          >
            Lihat alur kerja
          </Link>
        </div>
      </div>
    </section>
  );
}
