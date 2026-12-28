# Contoh Construction

Website **contoh** untuk kontraktor (Next.js static export). Konsultasi lewat WhatsApp, tanpa backend.
Nama usaha, alamat, dan pekerjaannya karangan. Semua foto dari Unsplash
([lisensi gratis, boleh komersial](https://unsplash.com/license)).

| Halaman        | Isi                                                                                           |
| -------------- | --------------------------------------------------------------------------------------------- |
| `/`            | Rumah 3D yang terbangun bertahap, perancang rumah, foto tiap tahap, contoh pekerjaan, pondasi |
| `/proyek/`     | 78 contoh pekerjaan: kategori, pencarian, dan simpanan                                        |
| `/konsultasi/` | Alur kerja, penyusun pesan WhatsApp, tanya jawab, kontak dan peta                             |
| `/p/<slug>/`   | Halaman share per pekerjaan supaya link di WhatsApp tampil bergambar                          |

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
- 3D: pilihan dan hitungan di `src/lib/rumah.ts`, bentuk di `src/lib/rumah3d.ts`, bahan di `src/lib/alat3d.ts`.

## Deploy

Vercel memakai `vercel.json` (Root Directory: `contoh-construction`). Header keamanan untuk hosting lain ada di
`public/_headers`.
