// Katalog material & jasa pendukung (contoh). Foto dari Unsplash.

export type CatalogItem = {
  id: string;
  name: string;
  tag: string;
  text: string;
  /** Harga contoh (dummy) */
  price?: { amount: number; unit: string; note?: string };
  points: readonly string[];
  image: { src: string; alt: string; width: number; height: number };
  /** Isian jumlah di tab "Pesan Material"; tanpa unit = cukup deskripsi pekerjaan */
  order: { unit?: string; qtyLabel?: string; placeholder: string };
};

export const catalog: readonly CatalogItem[] = [
  {
    id: 'bata-merah-jumbo',
    name: 'Bata Merah Jumbo',
    tag: 'Material',
    text: 'Bata merah ukuran jumbo yang kuat, tahan lama, dan lebih efisien untuk dinding.',
        price: { amount: 1000, unit: 'pcs', note: 'Belum termasuk ongkir' },
    points: ['Ukuran ±22 × 10 × 8 cm', 'Kirim se-Jabodetabek', 'Kokoh & tahan lama'],
    image: {
      src: '/images/katalog/bata-merah.webp',
      alt: 'Dinding bata merah',
      width: 960,
      height: 640,
    },
    order: { unit: 'pcs', qtyLabel: 'Jumlah bata (pcs)', placeholder: 'mis. 5000' },
  },
  {
    id: 'beton-readymix',
    name: 'Beton Readymix & Concrete Pump',
    tag: 'Material',
    text: 'Suplai beton readymix lengkap dengan concrete pump untuk pengecoran dak, kolom, dan lantai.',
    points: ['Truk mixer + concrete pump', 'Untuk rumah & ruko', 'Area Jabodetabek'],
    image: {
      src: '/images/katalog/readymix.webp',
      alt: 'Truk mixer beton readymix di jalan',
      width: 960,
      height: 640,
    },
    order: { unit: 'm³', qtyLabel: 'Volume beton (m³)', placeholder: 'mis. 12' },
  },
  {
    id: 'granit-marmer',
    name: 'Granit & Marmer',
    tag: 'Material',
    text: 'Cari granit atau marmer untuk lantai, dinding, dan meja dapur? Konsultasikan motif dan ukurannya.',
    points: ['Lantai, dinding & meja dapur', 'Bisa sekalian pemasangan'],
    image: {
      src: '/images/katalog/granit-marmer.webp',
      alt: 'Lantai marmer putih mengilap',
      width: 960,
      height: 641,
    },
    order: { unit: 'm²', qtyLabel: 'Luas area (m²)', placeholder: 'mis. 40' },
  },
  {
    id: 'bongkaran-puing',
    name: 'Jasa Bongkaran & Buang Puing',
    tag: 'Jasa',
    text: 'Bongkar bangunan lama dan angkut puing dengan cepat, aman, dan bersih. Survei lokasi gratis.',
    points: [
      'Rumah, ruko, gudang, pabrik',
      'Excavator & dump truck',
      'Buang puing ke tempat resmi',
    ],
    image: {
      src: '/images/katalog/bongkaran.webp',
      alt: 'Excavator membongkar bangunan lama',
      width: 960,
      height: 720,
    },
    order: { placeholder: 'mis. bongkar rumah 1 lantai ±60 m², akses truk masuk' },
  },
];
