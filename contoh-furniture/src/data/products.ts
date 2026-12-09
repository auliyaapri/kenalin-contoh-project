// Data produk DUMMY untuk website contoh (nama, harga, ukuran karangan).
// Foto: Unsplash (lisensi gratis), diunduh oleh scripts/contoh-assets/build.py ke public/projects/<slug>/.

export type CategorySlug = 'nakas' | 'bufet' | 'meja-tv' | 'meja-tamu' | 'meja-makan' | 'lemari';

export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
}

export interface ProductImage {
  src: string;
  alt: string;
}

export interface Product {
  slug: string;
  name: string;
  category: CategorySlug;
  /** Tahun pengerjaan (dari tanggal posting Instagram) */
  year: number;
  description: string;
  /** Minimal satu gambar; gambar pertama dipakai sebagai sampul */
  images: readonly [ProductImage, ...ProductImage[]];
  specs: {
    material: string;
    dimensions: string;
    colors: readonly string[];
  };
  /** Harga dalam Rupiah. Kosongkan untuk "harga sesuai ukuran" */
  price?: number;
  featured: boolean;
}

export const categories: readonly Category[] = [
  { slug: 'nakas', name: 'Nakas', description: 'Meja samping tempat tidur dengan laci dan rak.' },
  { slug: 'bufet', name: 'Bufet & Credenza', description: 'Bufet, credenza, dan sideboard untuk ruang tamu & makan.' },
  { slug: 'meja-tv', name: 'Meja & Bufet TV', description: 'Meja TV dan bufet TV untuk ruang keluarga.' },
  { slug: 'meja-tamu', name: 'Meja Tamu', description: 'Coffee table, meja tamu, dan side table.' },
  { slug: 'meja-makan', name: 'Meja Makan', description: 'Meja makan bundar untuk ruang makan dan kafe.' },
  { slug: 'lemari', name: 'Lemari & Lainnya', description: 'Kabinet, dresser, rak sepatu, dan pelengkap rumah.' },
];

// Pembuat daftar gambar: /projects/<slug>/01.webp, 02.webp, ...
export function gallery(slug: string, alts: readonly [string, ...string[]]) {
  const [first, ...rest] = alts.map((alt, i) => ({
    src: `/projects/${slug}/${String(i + 1).padStart(2, '0')}.webp`,
    alt,
  }));
  return [first!, ...rest] as const;
}

export const products: readonly Product[] = [
  {
    slug: 'nakas-kubus-rak',
    name: 'Nakas Arunika',
    category: 'nakas',
    year: 2026,
    description: 'Nakas Arunika berbahan kayu solid, pas di samping tempat tidur untuk lampu, buku, dan barang kecil. Ukuran dan warna bisa custom.',
    images: gallery('nakas-kubus-rak', ['Nakas Arunika (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '40 x 35 x 45 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 650000,
    featured: true,
  },
  {
    slug: 'nakas-kaki-skandinavia',
    name: 'Nakas Senja',
    category: 'nakas',
    year: 2026,
    description: 'Nakas Senja berbahan kayu solid, pas di samping tempat tidur untuk lampu, buku, dan barang kecil. Ukuran dan warna bisa custom.',
    images: gallery('nakas-kaki-skandinavia', ['Nakas Senja (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '45 x 35 x 55 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 790000,
    featured: false,
  },
  {
    slug: 'nakas-laci-klasik',
    name: 'Nakas Kirana',
    category: 'nakas',
    year: 2026,
    description: 'Nakas Kirana berbahan kayu solid, pas di samping tempat tidur untuk lampu, buku, dan barang kecil. Ukuran dan warna bisa custom.',
    images: gallery('nakas-laci-klasik', ['Nakas Kirana (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '45 x 38 x 55 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 850000,
    featured: false,
  },
  {
    slug: 'nakas-vintage-dua-laci',
    name: 'Nakas Damar',
    category: 'nakas',
    year: 2026,
    description: 'Nakas Damar berbahan kayu solid, pas di samping tempat tidur untuk lampu, buku, dan barang kecil. Ukuran dan warna bisa custom.',
    images: gallery('nakas-vintage-dua-laci', ['Nakas Damar (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '48 x 40 x 60 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 920000,
    featured: false,
  },
  {
    slug: 'nakas-rak-buku',
    name: 'Nakas Pustaka',
    category: 'nakas',
    year: 2026,
    description: 'Nakas Pustaka berbahan kayu solid, pas di samping tempat tidur untuk lampu, buku, dan barang kecil. Ukuran dan warna bisa custom.',
    images: gallery('nakas-rak-buku', ['Nakas Pustaka (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '45 x 35 x 60 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 880000,
    featured: false,
  },
  {
    slug: 'nakas-kayu-gelap',
    name: 'Nakas Bayu',
    category: 'nakas',
    year: 2026,
    description: 'Nakas Bayu berbahan kayu solid, pas di samping tempat tidur untuk lampu, buku, dan barang kecil. Ukuran dan warna bisa custom.',
    images: gallery('nakas-kayu-gelap', ['Nakas Bayu (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '50 x 40 x 55 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 950000,
    featured: false,
  },
  {
    slug: 'nakas-putih-natural',
    name: 'Nakas Embun',
    category: 'nakas',
    year: 2026,
    description: 'Nakas Embun berbahan kayu solid, pas di samping tempat tidur untuk lampu, buku, dan barang kecil. Ukuran dan warna bisa custom.',
    images: gallery('nakas-putih-natural', ['Nakas Embun (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '42 x 35 x 50 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 720000,
    featured: true,
  },
  {
    slug: 'bufet-laci-klasik',
    name: 'Bufet Wiratama',
    category: 'bufet',
    year: 2026,
    description: 'Bufet Wiratama berbahan kayu solid, penyimpanan lega yang sekaligus mempercantik ruang tamu atau ruang makan. Ukuran dan warna bisa custom.',
    images: gallery('bufet-laci-klasik', ['Bufet Wiratama (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '120 x 45 x 85 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 3200000,
    featured: false,
  },
  {
    slug: 'bufet-tiga-laci-oak',
    name: 'Bufet Lintang',
    category: 'bufet',
    year: 2026,
    description: 'Bufet Lintang berbahan kayu solid, penyimpanan lega yang sekaligus mempercantik ruang tamu atau ruang makan. Ukuran dan warna bisa custom.',
    images: gallery('bufet-tiga-laci-oak', ['Bufet Lintang (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '100 x 40 x 75 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 2600000,
    featured: false,
  },
  {
    slug: 'credenza-kisi-gelap',
    name: 'Credenza Samudra',
    category: 'bufet',
    year: 2026,
    description: 'Credenza Samudra berbahan kayu solid, penyimpanan lega yang sekaligus mempercantik ruang tamu atau ruang makan. Ukuran dan warna bisa custom.',
    images: gallery('credenza-kisi-gelap', ['Credenza Samudra (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '140 x 45 x 80 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 3900000,
    featured: false,
  },
  {
    slug: 'sideboard-retro-jati',
    name: 'Sideboard Kencana',
    category: 'bufet',
    year: 2026,
    description: 'Sideboard Kencana berbahan kayu solid, penyimpanan lega yang sekaligus mempercantik ruang tamu atau ruang makan. Ukuran dan warna bisa custom.',
    images: gallery('sideboard-retro-jati', ['Sideboard Kencana (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '150 x 45 x 80 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 3400000,
    featured: false,
  },
  {
    slug: 'credenza-pintu-geser',
    name: 'Credenza Rinjani',
    category: 'bufet',
    year: 2026,
    description: 'Credenza Rinjani berbahan kayu solid, penyimpanan lega yang sekaligus mempercantik ruang tamu atau ruang makan. Ukuran dan warna bisa custom.',
    images: gallery('credenza-pintu-geser', ['Credenza Rinjani (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '160 x 45 x 75 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 3600000,
    featured: false,
  },
  {
    slug: 'bufet-walnut-modern',
    name: 'Bufet Cakra',
    category: 'bufet',
    year: 2026,
    description: 'Bufet Cakra berbahan kayu solid, penyimpanan lega yang sekaligus mempercantik ruang tamu atau ruang makan. Ukuran dan warna bisa custom.',
    images: gallery('bufet-walnut-modern', ['Bufet Cakra (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '140 x 45 x 80 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 3100000,
    featured: true,
  },
  {
    slug: 'meja-tv-plywood',
    name: 'Meja TV Nusa',
    category: 'meja-tv',
    year: 2026,
    description: 'Meja TV Nusa berbahan kayu solid, merapikan perangkat TV dan dekorasi di ruang keluarga. Ukuran dan warna bisa custom.',
    images: gallery('meja-tv-plywood', ['Meja TV Nusa (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '240 x 45 x 50 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 4200000,
    featured: false,
  },
  {
    slug: 'meja-tv-putih-laci',
    name: 'Meja TV Salju',
    category: 'meja-tv',
    year: 2026,
    description: 'Meja TV Salju berbahan kayu solid, merapikan perangkat TV dan dekorasi di ruang keluarga. Ukuran dan warna bisa custom.',
    images: gallery('meja-tv-putih-laci', ['Meja TV Salju (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '150 x 40 x 60 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 2400000,
    featured: false,
  },
  {
    slug: 'bufet-tv-oak',
    name: 'Bufet TV Prameswari',
    category: 'meja-tv',
    year: 2026,
    description: 'Bufet TV Prameswari berbahan kayu solid, merapikan perangkat TV dan dekorasi di ruang keluarga. Ukuran dan warna bisa custom.',
    images: gallery('bufet-tv-oak', ['Bufet TV Prameswari (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '180 x 45 x 55 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 2900000,
    featured: false,
  },
  {
    slug: 'meja-tv-kisi-retro',
    name: 'Meja TV Gema',
    category: 'meja-tv',
    year: 2026,
    description: 'Meja TV Gema berbahan kayu solid, merapikan perangkat TV dan dekorasi di ruang keluarga. Ukuran dan warna bisa custom.',
    images: gallery('meja-tv-kisi-retro', ['Meja TV Gema (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '160 x 40 x 55 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 2700000,
    featured: false,
  },
  {
    slug: 'meja-tv-gantung',
    name: 'Meja TV Awan',
    category: 'meja-tv',
    year: 2026,
    description: 'Meja TV Awan berbahan kayu solid, merapikan perangkat TV dan dekorasi di ruang keluarga. Ukuran dan warna bisa custom.',
    images: gallery('meja-tv-gantung', ['Meja TV Awan (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '180 x 35 x 40 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 2500000,
    featured: false,
  },
  {
    slug: 'meja-tv-rendah-walnut',
    name: 'Meja TV Bentala',
    category: 'meja-tv',
    year: 2026,
    description: 'Meja TV Bentala berbahan kayu solid, merapikan perangkat TV dan dekorasi di ruang keluarga. Ukuran dan warna bisa custom.',
    images: gallery('meja-tv-rendah-walnut', ['Meja TV Bentala (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '200 x 40 x 45 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 3300000,
    featured: true,
  },
  {
    slug: 'panel-tv-walnut',
    name: 'Panel TV Mahameru',
    category: 'meja-tv',
    year: 2026,
    description: 'Panel TV Mahameru berbahan kayu solid, merapikan perangkat TV dan dekorasi di ruang keluarga. Ukuran dan warna bisa custom.',
    images: gallery('panel-tv-walnut', ['Panel TV Mahameru (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: 'Custom sesuai dinding', colors: ['Natural', 'Bisa custom warna'] },
    price: 6500000,
    featured: false,
  },
  {
    slug: 'coffee-table-hairpin',
    name: 'Coffee Table Rinai',
    category: 'meja-tamu',
    year: 2026,
    description: 'Coffee Table Rinai berbahan kayu solid, jadi pusat ruang tamu yang hangat dan nyaman. Ukuran dan warna bisa custom.',
    images: gallery('coffee-table-hairpin', ['Coffee Table Rinai (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '100 x 50 x 40 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 1500000,
    featured: false,
  },
  {
    slug: 'meja-tamu-silinder',
    name: 'Meja Tamu Candi',
    category: 'meja-tamu',
    year: 2026,
    description: 'Meja Tamu Candi berbahan kayu solid, jadi pusat ruang tamu yang hangat dan nyaman. Ukuran dan warna bisa custom.',
    images: gallery('meja-tamu-silinder', ['Meja Tamu Candi (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: 'Diameter 60 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 1700000,
    featured: false,
  },
  {
    slug: 'coffee-table-kaca',
    name: 'Coffee Table Tirta',
    category: 'meja-tamu',
    year: 2026,
    description: 'Coffee Table Tirta berbahan kayu solid, jadi pusat ruang tamu yang hangat dan nyaman. Ukuran dan warna bisa custom.',
    images: gallery('coffee-table-kaca', ['Coffee Table Tirta (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '110 x 55 x 45 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 1900000,
    featured: false,
  },
  {
    slug: 'meja-tamu-rustic',
    name: 'Meja Tamu Rimba',
    category: 'meja-tamu',
    year: 2026,
    description: 'Meja Tamu Rimba berbahan kayu solid, jadi pusat ruang tamu yang hangat dan nyaman. Ukuran dan warna bisa custom.',
    images: gallery('meja-tamu-rustic', ['Meja Tamu Rimba (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '100 x 60 x 40 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 1300000,
    featured: false,
  },
  {
    slug: 'coffee-table-dua-tingkat',
    name: 'Coffee Table Undak',
    category: 'meja-tamu',
    year: 2026,
    description: 'Coffee Table Undak berbahan kayu solid, jadi pusat ruang tamu yang hangat dan nyaman. Ukuran dan warna bisa custom.',
    images: gallery('coffee-table-dua-tingkat', ['Coffee Table Undak (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '110 x 55 x 35 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 1600000,
    featured: true,
  },
  {
    slug: 'meja-tamu-jati-tua',
    name: 'Meja Tamu Purnama',
    category: 'meja-tamu',
    year: 2026,
    description: 'Meja Tamu Purnama berbahan kayu solid, jadi pusat ruang tamu yang hangat dan nyaman. Ukuran dan warna bisa custom.',
    images: gallery('meja-tamu-jati-tua', ['Meja Tamu Purnama (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '90 x 60 x 45 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 1400000,
    featured: false,
  },
  {
    slug: 'meja-makan-bundar-bangku',
    name: 'Meja Makan Guyub',
    category: 'meja-makan',
    year: 2026,
    description: 'Meja Makan Guyub berbahan kayu solid, menemani makan bersama keluarga setiap hari. Ukuran dan warna bisa custom.',
    images: gallery('meja-makan-bundar-bangku', ['Meja Makan Guyub (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: 'Diameter 90 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 3500000,
    featured: false,
  },
  {
    slug: 'meja-makan-bundar-oak',
    name: 'Meja Makan Sekar',
    category: 'meja-makan',
    year: 2026,
    description: 'Meja Makan Sekar berbahan kayu solid, menemani makan bersama keluarga setiap hari. Ukuran dan warna bisa custom.',
    images: gallery('meja-makan-bundar-oak', ['Meja Makan Sekar (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: 'Diameter 100 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 2800000,
    featured: false,
  },
  {
    slug: 'meja-makan-skandinavia',
    name: 'Meja Makan Nordia',
    category: 'meja-makan',
    year: 2026,
    description: 'Meja Makan Nordia berbahan kayu solid, menemani makan bersama keluarga setiap hari. Ukuran dan warna bisa custom.',
    images: gallery('meja-makan-skandinavia', ['Meja Makan Nordia (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: 'Diameter 90 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 2600000,
    featured: false,
  },
  {
    slug: 'meja-makan-pedestal',
    name: 'Meja Makan Pilar',
    category: 'meja-makan',
    year: 2026,
    description: 'Meja Makan Pilar berbahan kayu solid, menemani makan bersama keluarga setiap hari. Ukuran dan warna bisa custom.',
    images: gallery('meja-makan-pedestal', ['Meja Makan Pilar (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: 'Diameter 140 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 5200000,
    featured: false,
  },
  {
    slug: 'meja-makan-walnut',
    name: 'Meja Makan Ratri',
    category: 'meja-makan',
    year: 2026,
    description: 'Meja Makan Ratri berbahan kayu solid, menemani makan bersama keluarga setiap hari. Ukuran dan warna bisa custom.',
    images: gallery('meja-makan-walnut', ['Meja Makan Ratri (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: 'Diameter 100 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 3200000,
    featured: true,
  },
  {
    slug: 'meja-makan-oval-fluted',
    name: 'Meja Makan Laras',
    category: 'meja-makan',
    year: 2026,
    description: 'Meja Makan Laras berbahan kayu solid, menemani makan bersama keluarga setiap hari. Ukuran dan warna bisa custom.',
    images: gallery('meja-makan-oval-fluted', ['Meja Makan Laras (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '180 x 100 x 75 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 4800000,
    featured: false,
  },
  {
    slug: 'dresser-cermin-klasik',
    name: 'Dresser Ayu',
    category: 'lemari',
    year: 2026,
    description: 'Dresser Ayu berbahan kayu solid, menambah ruang simpan tanpa membuat ruangan terasa penuh. Ukuran dan warna bisa custom.',
    images: gallery('dresser-cermin-klasik', ['Dresser Ayu (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '100 x 45 x 160 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 4100000,
    featured: false,
  },
  {
    slug: 'kabinet-tiga-laci',
    name: 'Kabinet Tiga',
    category: 'lemari',
    year: 2026,
    description: 'Kabinet Tiga berbahan kayu solid, menambah ruang simpan tanpa membuat ruangan terasa penuh. Ukuran dan warna bisa custom.',
    images: gallery('kabinet-tiga-laci', ['Kabinet Tiga (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '60 x 40 x 80 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 1800000,
    featured: false,
  },
  {
    slug: 'dresser-mahoni',
    name: 'Dresser Jenjang',
    category: 'lemari',
    year: 2026,
    description: 'Dresser Jenjang berbahan kayu solid, menambah ruang simpan tanpa membuat ruangan terasa penuh. Ukuran dan warna bisa custom.',
    images: gallery('dresser-mahoni', ['Dresser Jenjang (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '70 x 40 x 100 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 2900000,
    featured: false,
  },
  {
    slug: 'kabinet-laci-teras',
    name: 'Kabinet Pagi',
    category: 'lemari',
    year: 2026,
    description: 'Kabinet Pagi berbahan kayu solid, menambah ruang simpan tanpa membuat ruangan terasa penuh. Ukuran dan warna bisa custom.',
    images: gallery('kabinet-laci-teras', ['Kabinet Pagi (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '80 x 40 x 85 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 2100000,
    featured: false,
  },
  {
    slug: 'lemari-laci-tinggi',
    name: 'Lemari Menara',
    category: 'lemari',
    year: 2026,
    description: 'Lemari Menara berbahan kayu solid, menambah ruang simpan tanpa membuat ruangan terasa penuh. Ukuran dan warna bisa custom.',
    images: gallery('lemari-laci-tinggi', ['Lemari Menara (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '80 x 45 x 130 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 3300000,
    featured: true,
  },
  {
    slug: 'kabinet-rak-gantung',
    name: 'Kabinet Gantari',
    category: 'lemari',
    year: 2026,
    description: 'Kabinet Gantari berbahan kayu solid, menambah ruang simpan tanpa membuat ruangan terasa penuh. Ukuran dan warna bisa custom.',
    images: gallery('kabinet-rak-gantung', ['Kabinet Gantari (foto contoh)']),
    specs: { material: 'Kayu solid', dimensions: '100 x 40 x 85 cm', colors: ['Natural', 'Bisa custom warna'] },
    price: 2400000,
    featured: false,
  },
];

export function getAllProducts(): readonly Product[] {
  return products;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts(): readonly Product[] {
  return products.filter((p) => p.featured);
}

/** Kategori yang memiliki minimal satu produk */
export function getCategories(): readonly Category[] {
  return categories.filter((c) => products.some((p) => p.category === c.slug));
}

export function getCategory(slug: CategorySlug): Category {
  return categories.find((c) => c.slug === slug)!;
}
