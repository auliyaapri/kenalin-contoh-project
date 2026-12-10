// Galeri foto untuk modal layanan (Unsplash, diunduh oleh scripts/contoh-assets/layanan.py).
import type { Service } from './types';

const alts: Record<Service['id'], readonly string[]> = {
  'bangun-rumah': [
    'Tukang memasang rangka kayu dinding rumah',
    'Gedung bertingkat dalam tahap struktur',
    'Pekerja memasang besi tulangan dari atas',
    'Rangka atap kayu rumah baru dengan perancah',
    'Rumah dua lantai yang sudah selesai dibangun',
    'Perencana menggambar denah rumah di meja',
  ],
  renovasi: [
    'Dinding rumah dibongkar untuk renovasi',
    'Tukang meratakan plester dinding',
    'Tukang memotong kayu dengan gergaji meja',
    'Mandor memeriksa gambar kerja renovasi',
    'Nampan cat dan roller untuk pengecatan ulang',
    'Dapur terbuka hasil renovasi dengan meja bar',
  ],
  interior: [
    'Ruang keluarga minimalis dengan sofa abu-abu',
    'Ruang tamu klasik modern dengan karpet putih',
    'Sudut santai dengan sofa kulit cokelat',
    'Ruang keluarga gelap dengan sofa kulit',
    'Ruang keluarga berlangit-langit tinggi',
    'Ruang tamu modern dengan lukisan besar',
  ],
  taman: [
    'Rumah dengan halaman rumput hijau dan pepohonan',
    'Taman bergaya Jepang dengan pondok kecil',
    'Teras taman dengan kursi kayu',
    'Taman bunga tulip di depan rumah',
    'Jalan setapak di antara pagar tanaman',
    'Taman samping rumah modern',
  ],
  material: [
    'Dinding bata merah tersusun rapi',
    'Tumpukan bata merah',
    'Tumpukan bata berongga di halaman',
    'Bata ekspos tersusun di gudang',
    'Bata merah siap kirim',
    'Rak material bangunan di gudang',
  ],
};

export function serviceImages(id: Service['id']) {
  return (alts[id] ?? []).map((alt, i) => {
    const base = `/images/layanan/${id}/${String(i + 1).padStart(2, '0')}`;
    return { src: `${base}.webp`, thumb: `${base}-thumb.webp`, alt };
  });
}
