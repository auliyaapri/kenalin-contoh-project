# Contoh Furniture – Website Katalog

Website katalog satu halaman untuk **Contoh Furniture**, furnitur kayu jati solid buatan pengrajin lokal
(nakas, bufet & credenza, meja TV, meja tamu, meja makan). Konten dari Instagram
[@contohfurniture](https://www.instagram.com/): 71 produk, 448 foto, 72 video.
Semua pemesanan lewat WhatsApp (0812-3456-7890).

## Stack

Next.js 16 (App Router, `output: 'export'`), TypeScript strict, Tailwind CSS v4. Tanpa backend.

## Perintah

```bash
npm install
npm run dev        # pengembangan
npm run build      # hasil statis di out/
npm run assets     # olah ulang foto & video dari "assets contoh-furniture/" lalu tulis ulang data
```

## Struktur konten

- `scripts/ruang-mebel-assets/manifest.py` – nama & kategori tiap produk (urutan = kelompok caption).
- `scripts/ruang-mebel-assets/build.py` – foto → `public/projects/<slug>/NN.webp`, video → `public/stories/`.
- `scripts/ruang-mebel-assets/gen_ts.py` – menulis `src/data/products.ts` & `src/data/stories.ts`.
- `src/lib/config.ts` – nama toko, nomor WA, media sosial, alamat workshop.
- Logo: `public/brand/logo-mask.png` (dipakai sebagai masker, warnanya ikut tema).

## Deploy

Vercel: Root Directory `contoh-furniture`, `vercel.json` mengatur output dan header keamanan.
