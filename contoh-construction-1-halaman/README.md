# Contoh Construction (1 halaman) – Website Contoh Kontraktor

Website contoh satu halaman (Next.js 16, static export) untuk jasa bangun rumah, renovasi, dan interior. Semua pemesanan lewat
WhatsApp. **Semua nama, alamat, proyek, dan harga adalah data dummy.**

## Perintah

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Server pengembangan |
| `npm run build` | Build statis ke `out/` |
| `npm run assets` | Unduh foto Unsplash (sekali, ada cache) → WebP di `public/images/` + tulis `src/data/projects.ts` |

## Foto

Semua foto dari [Unsplash](https://unsplash.com) (lisensi Unsplash: gratis, boleh komersial, tanpa atribusi wajib),
disimpan sebagai file di `public/images/`. Daftar foto & data proyek dummy ada di `scripts/contoh-assets/build.py`.
