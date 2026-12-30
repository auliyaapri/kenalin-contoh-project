# Contoh Construction

Website **contoh** untuk kontraktor (Next.js static export). Konsultasi lewat WhatsApp, tanpa backend.
Nama usaha, alamat, dan pekerjaannya karangan. Semua foto dari Unsplash
([lisensi gratis, boleh komersial](https://unsplash.com/license)).

| Halaman        | Isi                                                                                         |
| -------------- | ------------------------------------------------------------------------------------------- |
| `/`            | Penyusun denah 3D (lahan, lantai, kamar, atap), jenis pekerjaan, urutan di lapangan, contoh |
| `/proyek/`     | 100 contoh pekerjaan: kategori, pencarian, dan simpanan                                     |
| `/konsultasi/` | Penyusun pesan WhatsApp, alur kerja, tanya jawab, kontak dan peta                           |
| `/p/<slug>/`   | Halaman share per pekerjaan supaya link di WhatsApp tampil bergambar                        |

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # hasil statis di folder out/
```

## Mengubah isi

- Kontak, alamat, nomor WhatsApp: `src/lib/config.ts` atau variabel `NEXT_PUBLIC_*`.
- Pekerjaan dan foto: ubah `scripts/contoh-assets/katalog.txt`, lalu `npm run foto` (menulis `src/data/products.ts`
  dan `public/karya`) dan `npm run og` (gambar share). Nomor foto ada di alamat gambarnya:
  `https://images.unsplash.com/photo-<nomor>`. Pilih yang lisensinya gratis, bukan Unsplash+.
- 3D: susunan ruang di `src/lib/denah.ts`, bentuk rumah di `src/lib/denah3d.ts`, perabot di `src/lib/perabot3d.ts`,
  bahan dan kamera di `src/lib/alat3d.ts`.

## Deploy

Vercel memakai `vercel.json` (Root Directory: `contoh-construction`). Header keamanan untuk hosting lain ada di
`public/_headers`.
