// Profil usaha DUMMY untuk website contoh (nama, alamat, kontak karangan).

export const site = {
  brand: 'Contoh',
  legalName: 'PT Contoh Konstruksi Indonesia',
  subtitle: 'Construction & Interior',
  tagline: 'Membangun hunian yang kokoh, rapi, dan nyaman ditinggali',
  area: 'Jabodetabek',
  areaDetail: ['Jakarta', 'Bogor', 'Depok', 'Tangerang', 'Bekasi'],
  office: 'Jl. Contoh Raya No. 1, Jakarta Selatan (alamat dummy)',
  email: 'halo@contohconstruction.id',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Jakarta+Selatan',
  // Embed peta umum (frame-src https://www.google.com sudah diizinkan di CSP)
  mapsEmbed: 'https://www.google.com/maps?q=Jakarta%20Selatan&output=embed',
  hours: 'Senin–Sabtu, 08.00–17.00 WIB' as string | undefined,
  social: {
    instagram: 'https://www.instagram.com/',
    threads: 'https://www.threads.com/',
    tiktok: 'https://www.tiktok.com/',
    facebook: 'https://www.facebook.com/',
  },
} as const;

// Menu satu halaman: tiap link menuju section
export const navLinks = [
  { href: '#proyek', label: 'Proyek' },
  { href: '#layanan', label: 'Layanan' },
  { href: '#alur', label: 'Alur kerja' },
  { href: '#faq', label: 'FAQ' },
  { href: '#kontak', label: 'Kontak' },
] as const;
