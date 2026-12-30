// Isi Beranda di bawah penyusun denah: jenis pekerjaan, urutan di lapangan, contoh pekerjaan, dan ajakan.
import Image from 'next/image';
import Link from 'next/link';
import { ArrowIcon } from './icons';
import { ProductCard } from './ProductCard';
import { SectionHeading } from './SectionHeading';
import { UrutanLapangan } from './UrutanLapangan';
import { WhatsAppButton } from './WhatsAppButton';
import { categories, fotoKarya, getCategory, getProduct, products } from '@/data/products';

// Urutan, foto sampul, dan lebar petak tiap jenis pekerjaan
const petak = [
  ['rumah', 'rumah-sayap-panjang', 'min-[340px]:col-span-2 lg:col-span-7'],
  ['interior', 'dapur-kayu-hitam', 'lg:col-span-5'],
  ['taman', 'pergola-deck', 'lg:col-span-4'],
  ['renovasi', 'bongkar-dinding', 'lg:col-span-4'],
  ['struktur', 'besi-kolom-utama', 'lg:col-span-4'],
  ['gedung', 'gudang-baja', 'min-[340px]:col-span-2 lg:col-span-12'],
] as const satisfies readonly (readonly [(typeof categories)[number]['slug'], string, string])[];

export function JenisSection() {
  return (
    <section aria-labelledby="judul-jenis" className="py-[clamp(3.5rem,8vw,7.5rem)]">
      <div className="wrap">
        <SectionHeading
          id="judul-jenis"
          title="Cari yang mirip rencana Anda"
          description={`${products.length} contoh pekerjaan, dari galian sampai rumah siap huni.`}
        />
        <ul className="mt-9 grid gap-2.5 min-[340px]:grid-cols-2 sm:gap-3.5 lg:grid-cols-12">
          {petak.map(([slug, foto, lebar]) => (
            <li key={slug} className={`reveal min-w-0 ${lebar}`}>
              <Link
                href={`/proyek/?kategori=${slug}`}
                className="theme-dark group relative flex h-[clamp(11rem,30vw,27rem)] items-end overflow-hidden rounded-[clamp(1.5rem,2.6vw,2.5rem)]"
              >
                <Image
                  src={fotoKarya(foto)}
                  alt=""
                  fill
                  sizes={slug === 'gedung' ? '100vw' : '(min-width: 640px) 55vw, 100vw'}
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-[#04150e]/85 via-[#04150e]/15 to-transparent" />
                <span className="relative w-full p-4 pr-18 sm:p-6 sm:pr-20">
                  <span className="block font-judul text-[clamp(1.05rem,0.8rem+1.4vw,2.1rem)] leading-tight font-bold [overflow-wrap:anywhere]">
                    {getCategory(slug).name}
                  </span>
                </span>
                <span className="lekuk">
                  <span className="grid size-12 place-items-center rounded-full bg-helm text-[1.05rem] font-bold text-[#1d1206] tabular-nums transition-transform duration-500 group-hover:scale-110">
                    {products.filter((p) => p.category === slug).length}
                    <span className="sr-only"> contoh</span>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function LapanganSection() {
  return (
    <section
      aria-labelledby="judul-lapangan"
      className="panel theme-dark bg-[#0f4a35] py-[clamp(2.5rem,6vw,6rem)]"
    >
      <div className="wrap">
        <SectionHeading
          id="judul-lapangan"
          title="Tiap tahap difoto dan dilaporkan"
          description="Tahap berikutnya baru jalan sesudah yang ini diperiksa."
        />
        <UrutanLapangan />
      </div>
    </section>
  );
}

const pilihan = [
  'rumah-panel-merah-batu',
  'kamar-kayu-merah',
  'kanopi-kisi-besi',
  'tangga-kayu-baja',
  'rumah-kaca-lebar',
  'kamar-mandi-kisi',
  'gedung-teras-kayu',
  'kolam-teras-kayu',
];

export function ContohSection() {
  return (
    <section aria-labelledby="judul-contoh" className="py-[clamp(3.5rem,8vw,7.5rem)]">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <SectionHeading id="judul-contoh" title="Simpan contohnya, tanyakan sekaligus" />
          <Link
            href="/proyek/"
            className="group inline-flex min-h-11 items-center gap-2.5 font-semibold text-accent-strong underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
          >
            Lihat {products.length} pekerjaan
            <ArrowIcon className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <ul className="mt-8 grid gap-x-4 gap-y-9 min-[360px]:grid-cols-2 sm:gap-x-6 lg:grid-cols-4">
          {pilihan.map((s) => (
            <li key={s} className="min-w-0">
              <ProductCard product={getProduct(s)!} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function AjakanSection() {
  return (
    <section
      aria-labelledby="judul-ajakan"
      className="panel theme-dark relative isolate flex min-h-[clamp(24rem,52vw,40rem)] items-end overflow-hidden"
    >
      <Image
        src={fotoKarya('perancah-pipa')}
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover object-[60%_40%]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#04150e]/95 via-[#04150e]/80 to-[#04150e]/20" />
      <div className="wrap py-[clamp(2.5rem,6vw,5rem)]">
        <SectionHeading
          id="judul-ajakan"
          title="Lahannya sudah ada?"
          description="Kirim lokasi dan ukurannya. Survei dulu, lalu biaya dan jadwal ditulis di RAB sebelum pekerjaan dimulai."
        />
        <div className="mt-7 flex flex-wrap gap-3">
          <WhatsAppButton>Tanya lewat WhatsApp</WhatsAppButton>
          <Link
            href="/konsultasi/"
            className="inline-flex min-h-12 items-center rounded-full border border-foreground/60 px-6 font-semibold transition-colors hover:bg-foreground hover:text-background max-[259px]:px-3"
          >
            Isi data survei
          </Link>
        </div>
      </div>
    </section>
  );
}
