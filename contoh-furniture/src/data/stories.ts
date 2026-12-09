// Sorotan produk (foto contoh dari Unsplash, tanpa video). Gambar di /stories/[slug].webp.

export type StoryTag = 'Nakas' | 'Bufet & Credenza' | 'Meja & Bufet TV' | 'Meja Tamu' | 'Meja Makan' | 'Lemari & Lainnya';

export const storyTags: readonly StoryTag[] = ['Nakas', 'Bufet & Credenza', 'Meja & Bufet TV', 'Meja Tamu', 'Meja Makan', 'Lemari & Lainnya'];

export type Story = {
  slug: string;
  /** Slug produk terkait (untuk tombol "Lihat produk") */
  product: string;
  tag: StoryTag;
  title: string;
  place?: string;
  /** true = ada /stories/[slug].mp4, poster di /stories/[slug].webp */
  video: boolean;
  /** true = video punya suara */
  sound: boolean;
  alt: string;
};

export const stories: readonly Story[] = [
  {
    slug: 'nakas-kubus-rak',
    product: 'nakas-kubus-rak',
    tag: 'Nakas',
    title: 'Nakas Arunika',
    video: false,
    sound: false,
    alt: 'Nakas Arunika (foto contoh)',
  },
  {
    slug: 'nakas-kaki-skandinavia',
    product: 'nakas-kaki-skandinavia',
    tag: 'Nakas',
    title: 'Nakas Senja',
    video: false,
    sound: false,
    alt: 'Nakas Senja (foto contoh)',
  },
  {
    slug: 'bufet-laci-klasik',
    product: 'bufet-laci-klasik',
    tag: 'Bufet & Credenza',
    title: 'Bufet Wiratama',
    video: false,
    sound: false,
    alt: 'Bufet Wiratama (foto contoh)',
  },
  {
    slug: 'bufet-tiga-laci-oak',
    product: 'bufet-tiga-laci-oak',
    tag: 'Bufet & Credenza',
    title: 'Bufet Lintang',
    video: false,
    sound: false,
    alt: 'Bufet Lintang (foto contoh)',
  },
  {
    slug: 'meja-tv-plywood',
    product: 'meja-tv-plywood',
    tag: 'Meja & Bufet TV',
    title: 'Meja TV Nusa',
    video: false,
    sound: false,
    alt: 'Meja TV Nusa (foto contoh)',
  },
  {
    slug: 'meja-tv-putih-laci',
    product: 'meja-tv-putih-laci',
    tag: 'Meja & Bufet TV',
    title: 'Meja TV Salju',
    video: false,
    sound: false,
    alt: 'Meja TV Salju (foto contoh)',
  },
  {
    slug: 'coffee-table-hairpin',
    product: 'coffee-table-hairpin',
    tag: 'Meja Tamu',
    title: 'Coffee Table Rinai',
    video: false,
    sound: false,
    alt: 'Coffee Table Rinai (foto contoh)',
  },
  {
    slug: 'meja-tamu-silinder',
    product: 'meja-tamu-silinder',
    tag: 'Meja Tamu',
    title: 'Meja Tamu Candi',
    video: false,
    sound: false,
    alt: 'Meja Tamu Candi (foto contoh)',
  },
  {
    slug: 'meja-makan-bundar-bangku',
    product: 'meja-makan-bundar-bangku',
    tag: 'Meja Makan',
    title: 'Meja Makan Guyub',
    video: false,
    sound: false,
    alt: 'Meja Makan Guyub (foto contoh)',
  },
  {
    slug: 'meja-makan-bundar-oak',
    product: 'meja-makan-bundar-oak',
    tag: 'Meja Makan',
    title: 'Meja Makan Sekar',
    video: false,
    sound: false,
    alt: 'Meja Makan Sekar (foto contoh)',
  },
  {
    slug: 'dresser-cermin-klasik',
    product: 'dresser-cermin-klasik',
    tag: 'Lemari & Lainnya',
    title: 'Dresser Ayu',
    video: false,
    sound: false,
    alt: 'Dresser Ayu (foto contoh)',
  },
  {
    slug: 'kabinet-tiga-laci',
    product: 'kabinet-tiga-laci',
    tag: 'Lemari & Lainnya',
    title: 'Kabinet Tiga',
    video: false,
    sound: false,
    alt: 'Kabinet Tiga (foto contoh)',
  },
];
