import type { CategorySlug } from '@/data/products';

/** Lingkup kerja per kategori, dipakai di pop-up detail dan pemilih pekerjaan di Beranda */
export const lingkup: Record<CategorySlug, string> = {
  rumah: 'Gambar kerja, struktur, atap, sampai finishing',
  gedung: 'Struktur, fasad, dan instalasi',
  renovasi: 'Bongkar, perkuatan, dan perapian',
  interior: 'Gambar, pembuatan, dan pemasangan',
  taman: 'Perkerasan, tanaman, dan bangunan taman',
  struktur: 'Pondasi, beton bertulang, atau baja',
};
