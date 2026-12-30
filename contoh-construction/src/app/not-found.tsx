import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Halaman tidak ditemukan' };

// Halaman 404 (diekspor menjadi out/404.html)
export default function NotFound() {
  return (
    <section className="wrap grid flex-1 content-center py-24">
      <h1 className="max-w-[16ch] font-judul text-[clamp(1.8rem,1rem+4.5vw,4rem)] leading-[1.05] font-bold text-balance [overflow-wrap:anywhere]">
        Halaman ini belum dibangun
      </h1>
      <p className="mt-4 max-w-[50ch] text-[1.08rem] leading-relaxed text-muted">
        Halaman yang Anda cari tidak ada atau sudah dipindahkan.
      </p>
      <div className="mt-7 flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex min-h-12 items-center rounded-full bg-accent px-6 font-semibold text-background hover:bg-accent-strong"
        >
          Ke Beranda
        </Link>
        <Link
          href="/proyek/"
          className="inline-flex min-h-12 items-center rounded-full border border-line px-6 font-semibold hover:border-foreground"
        >
          Lihat proyek
        </Link>
      </div>
    </section>
  );
}
