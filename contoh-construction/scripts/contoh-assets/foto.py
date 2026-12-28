# Unduh foto dari Unsplash (lisensi gratis, boleh komersial: https://unsplash.com/license) sesuai katalog.txt,
# kecilkan ke public/karya, lalu tulis src/data/products.ts.
# Jalankan dari folder project: python scripts/contoh-assets/foto.py
import os, shutil, urllib.request
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageOps

DI = 'scripts/contoh-assets'
CACHE = f'{DI}/cache'
KATEGORI = [
    ('rumah', 'Rumah Tinggal', 'Satu dan dua lantai, dari nol sampai huni.'),
    ('gedung', 'Gedung & Usaha', 'Kantor, gudang, dan tempat usaha.'),
    ('renovasi', 'Renovasi', 'Bongkar, perkuat, dan rapikan lagi.'),
    ('interior', 'Interior', 'Dapur, kamar mandi, tangga, ruang keluarga.'),
    ('taman', 'Taman & Teras', 'Pergola, kolam, dan halaman.'),
    ('struktur', 'Struktur & Lapangan', 'Pondasi, besi, beton, dan baja.'),
]


def unduh(pid):
    f = f'{CACHE}/{pid}.jpg'
    if not os.path.exists(f):
        with urllib.request.urlopen(f'https://images.unsplash.com/photo-{pid}?w=1600&q=80&fm=jpg', timeout=60) as r:
            isi = r.read()
        open(f, 'wb').write(isi)
    return ImageOps.exif_transpose(Image.open(f)).convert('RGB')


def olah(t):
    slug, i, pid = t
    im = unduh(pid)
    dst = f"public/karya/{slug}{f'-{i + 1}' if i else ''}"
    ImageOps.fit(im, (640, 480), Image.LANCZOS).save(f'{dst}-k.webp', quality=74, method=6)
    im.thumbnail((1400, 1400), Image.LANCZOS)
    im.save(f'{dst}.webp', quality=76, method=6)
    return im.size


def main():
    os.makedirs(CACHE, exist_ok=True)
    shutil.rmtree('public/karya', ignore_errors=True)
    os.makedirs('public/karya')
    karya = [[x.strip() for x in b.split('|')] for b in open(f'{DI}/katalog.txt', encoding='utf8') if b.strip() and b[0] != '#']
    assert len({k[1] for k in karya}) == len(karya), 'slug kembar'
    tugas = [(k[1], i, p) for k in karya for i, p in enumerate(k[3].split())]
    assert len({t[2] for t in tugas}) == len(tugas), 'foto kembar'
    with ThreadPoolExecutor(6) as ex:
        ukuran = dict(zip(((t[0], t[1]) for t in tugas), ex.map(olah, tugas)))
    out = ["""// Contoh pekerjaan konstruksi untuk website contoh: nama dan keterangan karangan, foto dari Unsplash.
// Dibuat oleh scripts/contoh-assets/foto.py; ubah isinya di katalog.txt, bukan di sini.
// Foto: /karya/<slug>.webp (besar) dan /karya/<slug>-k.webp (kartu).
export type CategorySlug = """ + ' | '.join(f"'{k[0]}'" for k in KATEGORI) + """;
export type Category = { slug: CategorySlug; name: string; text: string };
export type Product = {
  slug: string;
  name: string;
  category: CategorySlug;
  text: string;
  /** Ukuran piksel tiap foto; foto pertama = sampul */
  photos: readonly (readonly [number, number])[];
};

export const categories: readonly Category[] = ["""]
    out += [f"  {{ slug: '{a}', name: '{b}', text: '{c}' }}," for a, b, c in KATEGORI]
    out.append('];\n\nexport const products: readonly Product[] = [')
    for kat, slug, nama, foto, ket in karya:
        s = ', '.join('[%d, %d]' % ukuran[slug, i] for i in range(len(foto.split())))
        out.append(f"  {{\n    slug: '{slug}',\n    name: '{nama}',\n    category: '{kat}',\n    text: '{ket}',\n    photos: [{s}],\n  }},")
    out.append("""];

export const fotoKarya = (slug: string, i = 0, kecil = false) =>
  `/karya/${slug}${i ? `-${i + 1}` : ''}${kecil ? '-k' : ''}.webp`;
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getCategory = (slug: CategorySlug) => categories.find((c) => c.slug === slug)!;
""")
    open('src/data/products.ts', 'w', encoding='utf8', newline='\n').write('\n'.join(out))
    print(len(karya), 'pekerjaan', len(tugas), 'foto')


if __name__ == '__main__':
    main()
