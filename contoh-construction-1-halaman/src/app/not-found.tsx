import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Halaman Tidak Ditemukan | Contoh Construction' };

// Halaman 404 custom (diekspor menjadi out/404.html)
export default function NotFound() {
  return (
    <section className="wrap flex flex-1 flex-col items-center justify-center gap-5 py-28 text-center">
      <p className="font-display text-8xl font-extrabold text-accent">404</p>
      <h1 className="font-display text-3xl font-semibold sm:text-5xl">Halaman tidak ditemukan</h1>
      <p className="text-muted">Halaman yang Anda cari tidak ada atau sudah dipindahkan.</p>
      <Link
        href="/"
        className="mt-2 inline-flex min-h-12 items-center rounded-full bg-accent px-6 font-medium text-accent-ink"
      >
        Kembali ke beranda
      </Link>
    </section>
  );
}
