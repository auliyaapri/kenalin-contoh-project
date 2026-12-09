// Portofolio DUMMY untuk website contoh (nama, lokasi, tahun karangan).
// Foto: Unsplash (lisensi gratis), diunduh oleh scripts/contoh-assets/build.py ke public/images/proyek/<slug>/.
import type { Project, ProjectImage } from './types';

function img(
  slug: string,
  name: string,
  alt: string,
  width: number,
  height: number,
  kind: ProjectImage['kind'] = 'foto',
): ProjectImage {
  const base = `/images/proyek/${slug}/${name}`;
  return { src: `${base}.webp`, thumb: `${base}-thumb.webp`, alt, width, height, kind };
}

const list: Project[] = [
  {
    slug: 'villa-tropis',
    name: 'Villa Tropis Dua Lantai',
    workType: 'bangun-baru',
    location: 'Bogor',
    status: 'berjalan',
    year: 2026,
    scope: 'Pembangunan villa dua lantai dari pondasi, struktur, rangka atap, hingga finishing.',
    cover: img('villa-tropis', '01', 'Struktur villa dua lantai dengan perancah', 1600, 1200, 'progress'),
    images: [
      img('villa-tropis', '01', 'Struktur villa dua lantai dengan perancah', 1600, 1200, 'progress'),
      img('villa-tropis', '02', 'Pemasangan besi dan bekisting lantai', 1600, 1060, 'progress'),
      img('villa-tropis', '03', 'Pengecoran lantai dengan beton', 1067, 1600, 'progress'),
      img('villa-tropis', '04', 'Rangka atap kayu terpasang', 1067, 1600, 'progress'),
      img('villa-tropis', '05', 'Contoh hasil akhir villa dengan kolam renang', 1600, 1200, 'render'),
    ],
    progress: [
      { date: '2026-05-12', stage: 'Pekerjaan pondasi & sloof', images: [img('villa-tropis', '02', 'Pemasangan besi dan bekisting lantai', 1600, 1060, 'progress')] },
      { date: '2026-06-20', stage: 'Pengecoran lantai dua', images: [img('villa-tropis', '03', 'Pengecoran lantai dengan beton', 1067, 1600, 'progress')] },
      { date: '2026-08-03', stage: 'Struktur dua lantai berdiri', images: [img('villa-tropis', '01', 'Struktur villa dua lantai dengan perancah', 1600, 1200, 'progress')] },
      { date: '2026-09-15', stage: 'Pemasangan rangka atap', images: [img('villa-tropis', '04', 'Rangka atap kayu terpasang', 1067, 1600, 'progress')] },
    ],
    featured: true,
    sourcePosts: [],
  },
  {
    slug: 'rumah-modern-minimalis',
    name: 'Rumah Modern Minimalis',
    workType: 'bangun-baru',
    location: 'Depok',
    status: 'selesai',
    year: 2025,
    scope: 'Bangun rumah tinggal dua lantai bergaya modern dengan fasad kayu dan kaca lebar.',
    cover: img('rumah-modern-minimalis', '01', 'Fasad rumah modern dua lantai di malam hari', 1600, 1600, 'foto'),
    images: [
      img('rumah-modern-minimalis', '01', 'Fasad rumah modern dua lantai di malam hari', 1600, 1600, 'foto'),
      img('rumah-modern-minimalis', '02', 'Rumah modern dengan kaca lebar dan teras', 1600, 1244, 'foto'),
      img('rumah-modern-minimalis', '03', 'Tampak samping rumah modern dua lantai', 1600, 1068, 'foto'),
    ],
    featured: true,
    sourcePosts: [],
  },
  {
    slug: 'rumah-tropis-satu-lantai',
    name: 'Rumah Tropis Satu Lantai',
    workType: 'bangun-baru',
    location: 'Tangerang',
    status: 'selesai',
    year: 2024,
    scope: 'Rumah satu lantai dengan atap datar, taman depan, dan bukaan besar untuk sirkulasi udara.',
    cover: img('rumah-tropis-satu-lantai', '01', 'Rumah tropis satu lantai dengan aksen kayu', 1600, 1067, 'foto'),
    images: [
      img('rumah-tropis-satu-lantai', '01', 'Rumah tropis satu lantai dengan aksen kayu', 1600, 1067, 'foto'),
      img('rumah-tropis-satu-lantai', '02', 'Teras dan halaman rumah tropis', 1600, 900, 'foto'),
      img('rumah-tropis-satu-lantai', '03', 'Fasad samping rumah dengan taman', 1600, 900, 'foto'),
    ],
    featured: true,
    sourcePosts: [],
  },
  {
    slug: 'gedung-kantor',
    name: 'Gedung Kantor Lima Lantai',
    workType: 'bangun-baru',
    location: 'Jakarta',
    status: 'berjalan',
    year: 2026,
    scope: 'Pekerjaan struktur gedung kantor lima lantai lengkap dengan fasad kaca.',
    cover: img('gedung-kantor', '01', 'Struktur gedung kantor dengan tower crane', 1280, 1600, 'progress'),
    images: [
      img('gedung-kantor', '01', 'Struktur gedung kantor dengan tower crane', 1280, 1600, 'progress'),
      img('gedung-kantor', '02', 'Area kerja proyek gedung bertingkat', 1600, 1066, 'progress'),
      img('gedung-kantor', '03', 'Contoh fasad kaca gedung kantor', 1600, 1067, 'render'),
    ],
    progress: [
      { date: '2026-04-10', stage: 'Pekerjaan pondasi tiang pancang', images: [img('gedung-kantor', '02', 'Area kerja proyek gedung bertingkat', 1600, 1066, 'progress')] },
      { date: '2026-08-22', stage: 'Struktur lantai 1–5', images: [img('gedung-kantor', '01', 'Struktur gedung kantor dengan tower crane', 1280, 1600, 'progress')] },
    ],
    featured: false,
    sourcePosts: [],
  },
  {
    slug: 'renovasi-rumah-total',
    name: 'Renovasi Rumah Total',
    workType: 'renovasi',
    location: 'Bekasi',
    status: 'selesai',
    year: 2025,
    scope: 'Bongkar sebagian, perbaikan struktur, plester ulang, dan pengecatan seluruh rumah.',
    cover: img('renovasi-rumah-total', '01', 'Ruangan rumah saat proses pembongkaran', 1600, 1067, 'progress'),
    images: [
      img('renovasi-rumah-total', '01', 'Ruangan rumah saat proses pembongkaran', 1600, 1067, 'progress'),
      img('renovasi-rumah-total', '02', 'Tukang memasang dinding baru', 1067, 1600, 'progress'),
      img('renovasi-rumah-total', '03', 'Pengecatan plafon setelah renovasi', 1067, 1600, 'progress'),
      img('renovasi-rumah-total', '04', 'Ruang keluarga setelah renovasi selesai', 1600, 1067, 'foto'),
    ],
    progress: [
      { date: '2025-03-04', stage: 'Pembongkaran', images: [img('renovasi-rumah-total', '01', 'Ruangan rumah saat proses pembongkaran', 1600, 1067, 'progress')] },
      { date: '2025-03-28', stage: 'Pasang dinding baru', images: [img('renovasi-rumah-total', '02', 'Tukang memasang dinding baru', 1067, 1600, 'progress')] },
      { date: '2025-04-30', stage: 'Finishing & pengecatan', images: [img('renovasi-rumah-total', '03', 'Pengecatan plafon setelah renovasi', 1067, 1600, 'progress')] },
    ],
    featured: true,
    sourcePosts: [],
  },
  {
    slug: 'renovasi-dapur',
    name: 'Renovasi Dapur Terbuka',
    workType: 'renovasi',
    location: 'Bogor',
    status: 'selesai',
    year: 2025,
    scope: 'Membongkar dapur lama menjadi dapur terbuka dengan island dan kabinet baru.',
    cover: img('renovasi-dapur', '01', 'Dapur terbuka hasil renovasi dengan island', 1600, 706, 'foto'),
    images: [
      img('renovasi-dapur', '01', 'Dapur terbuka hasil renovasi dengan island', 1600, 706, 'foto'),
      img('renovasi-dapur', '02', 'Dapur saat proses renovasi', 1600, 1067, 'progress'),
      img('renovasi-dapur', '03', 'Detail kabinet dapur baru', 1067, 1600, 'foto'),
    ],
    featured: false,
    sourcePosts: [],
  },
  {
    slug: 'interior-ruang-keluarga',
    name: 'Interior Ruang Keluarga',
    workType: 'interior',
    location: 'Jakarta',
    status: 'selesai',
    year: 2026,
    scope: 'Desain dan pengerjaan interior ruang keluarga: plafon drop ceiling, backdrop TV, dan pencahayaan.',
    cover: img('interior-ruang-keluarga', '01', 'Ruang keluarga modern dengan sofa abu-abu', 1600, 1000, 'foto'),
    images: [
      img('interior-ruang-keluarga', '01', 'Ruang keluarga modern dengan sofa abu-abu', 1600, 1000, 'foto'),
      img('interior-ruang-keluarga', '02', 'Backdrop TV gelap dengan rak lampu', 1600, 1600, 'foto'),
      img('interior-ruang-keluarga', '03', 'Ruang keluarga hangat dengan jendela besar', 1600, 900, 'foto'),
    ],
    featured: true,
    sourcePosts: [],
  },
  {
    slug: 'kitchen-set-modern',
    name: 'Kitchen Set Modern',
    workType: 'interior',
    location: 'Tangerang Selatan',
    status: 'selesai',
    year: 2025,
    scope: 'Kitchen set custom dengan kabinet tinggi, island, dan lampu LED di bawah kabinet.',
    cover: img('kitchen-set-modern', '01', 'Kitchen set hitam dengan lampu LED', 1280, 1600, 'foto'),
    images: [
      img('kitchen-set-modern', '01', 'Kitchen set hitam dengan lampu LED', 1280, 1600, 'foto'),
      img('kitchen-set-modern', '02', 'Kitchen set kayu dengan island hitam', 1600, 1067, 'foto'),
      img('kitchen-set-modern', '03', 'Kitchen set dengan rak display kayu', 1600, 966, 'foto'),
    ],
    featured: true,
    sourcePosts: [],
  },
  {
    slug: 'gazebo-taman',
    name: 'Gazebo & Taman Belakang',
    workType: 'taman',
    location: 'Bogor',
    status: 'selesai',
    year: 2024,
    scope: 'Pembuatan gazebo kayu dan penataan taman belakang rumah.',
    cover: img('gazebo-taman', '01', 'Gazebo kayu di taman dengan jalan setapak', 1600, 991, 'foto'),
    images: [
      img('gazebo-taman', '01', 'Gazebo kayu di taman dengan jalan setapak', 1600, 991, 'foto'),
      img('gazebo-taman', '02', 'Gazebo kayu di tengah taman hijau', 1600, 1067, 'foto'),
    ],
    featured: false,
    sourcePosts: [],
  },
];

// Urut tahun pengerjaan 2020 -> 2026 (permintaan pemilik); tahun sama mengikuti urutan data
export const projects: readonly Project[] = [...list].sort((a, b) => a.year - b.year);

export const workTypeLabel: Record<Project['workType'], string> = {
  'bangun-baru': 'Bangun Baru',
  renovasi: 'Renovasi',
  interior: 'Interior',
  taman: 'Taman',
};

export const statusLabel: Record<Project['status'], string> = {
  selesai: 'Selesai',
  berjalan: 'Sedang Berjalan',
};

export const projectSlugs = new Set(projects.map((p) => p.slug));
