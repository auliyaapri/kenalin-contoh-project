# Foto stok gratis dari Unsplash (lisensi Unsplash: boleh dipakai komersial, tanpa atribusi wajib)
# diunduh SEKALI sebagai file ke public/projects/<slug>/01.webp dan public/stories/<slug>.webp.
# Semua nama, harga, ukuran di sini DUMMY untuk website contoh.
# Jalankan dari folder project:  python scripts/contoh-assets/build.py
import io, json, os, shutil, urllib.request
from PIL import Image

PUB = 'public'
U = 'https://images.unsplash.com/photo-{}?w=1600&q=80&fm=jpg'

# (slug, nama, kategori, foto Unsplash, harga dummy, ukuran dummy)
P = [
 ('nakas-kubus-rak', 'Nakas Arunika', 'nakas', '1532372320572-cda25653a26d', 650000, '40 x 35 x 45 cm'),
 ('nakas-kaki-skandinavia', 'Nakas Senja', 'nakas', '1611486212557-88be5ff6f941', 790000, '45 x 35 x 55 cm'),
 ('nakas-laci-klasik', 'Nakas Kirana', 'nakas', '1688384452579-a90e7a7f1aff', 850000, '45 x 38 x 55 cm'),
 ('nakas-vintage-dua-laci', 'Nakas Damar', 'nakas', '1688384452844-8364c3e2fc28', 920000, '48 x 40 x 60 cm'),
 ('nakas-rak-buku', 'Nakas Pustaka', 'nakas', '1766431014990-39bb54f64f50', 880000, '45 x 35 x 60 cm'),
 ('nakas-kayu-gelap', 'Nakas Bayu', 'nakas', '1761591671882-b1c7b84bd0d6', 950000, '50 x 40 x 55 cm'),
 ('nakas-putih-natural', 'Nakas Embun', 'nakas', '1770816855458-f2eb88247058', 720000, '42 x 35 x 50 cm'),
 ('bufet-laci-klasik', 'Bufet Wiratama', 'bufet', '1544691560-fc2053d97726', 3200000, '120 x 45 x 85 cm'),
 ('bufet-tiga-laci-oak', 'Bufet Lintang', 'bufet', '1653971858625-9cb23d0dca80', 2600000, '100 x 40 x 75 cm'),
 ('credenza-kisi-gelap', 'Credenza Samudra', 'bufet', '1713810958247-01dbd76b4a61', 3900000, '140 x 45 x 80 cm'),
 ('sideboard-retro-jati', 'Sideboard Kencana', 'bufet', '1758977404038-8aa1845d6635', 3400000, '150 x 45 x 80 cm'),
 ('credenza-pintu-geser', 'Credenza Rinjani', 'bufet', '1758977405163-f2595de08dfe', 3600000, '160 x 45 x 75 cm'),
 ('bufet-walnut-modern', 'Bufet Cakra', 'bufet', '1594580701468-e5678582b8ce', 3100000, '140 x 45 x 80 cm'),
 ('meja-tv-plywood', 'Meja TV Nusa', 'meja-tv', '1730131434819-084da0348b25', 4200000, '240 x 45 x 50 cm'),
 ('meja-tv-putih-laci', 'Meja TV Salju', 'meja-tv', '1776764586868-5a4c811d29ec', 2400000, '150 x 40 x 60 cm'),
 ('bufet-tv-oak', 'Bufet TV Prameswari', 'meja-tv', '1781032044213-571bc1faa592', 2900000, '180 x 45 x 55 cm'),
 ('meja-tv-kisi-retro', 'Meja TV Gema', 'meja-tv', '1763827657709-b1bbc3c4945b', 2700000, '160 x 40 x 55 cm'),
 ('meja-tv-gantung', 'Meja TV Awan', 'meja-tv', '1757862351345-c7957a8c8756', 2500000, '180 x 35 x 40 cm'),
 ('meja-tv-rendah-walnut', 'Meja TV Bentala', 'meja-tv', '1613136127325-0928da2821e5', 3300000, '200 x 40 x 45 cm'),
 ('panel-tv-walnut', 'Panel TV Mahameru', 'meja-tv', '1756906839147-2579ba33400b', 6500000, 'Custom sesuai dinding'),
 ('coffee-table-hairpin', 'Coffee Table Rinai', 'meja-tamu', '1647967527216-adea2f078e07', 1500000, '100 x 50 x 40 cm'),
 ('meja-tamu-silinder', 'Meja Tamu Candi', 'meja-tamu', '1692262089751-7e26b69ad8d1', 1700000, 'Diameter 60 cm'),
 ('coffee-table-kaca', 'Coffee Table Tirta', 'meja-tamu', '1566921895456-1cee64031c33', 1900000, '110 x 55 x 45 cm'),
 ('meja-tamu-rustic', 'Meja Tamu Rimba', 'meja-tamu', '1662733853648-329a0d258be4', 1300000, '100 x 60 x 40 cm'),
 ('coffee-table-dua-tingkat', 'Coffee Table Undak', 'meja-tamu', '1789104203757-fa48473fe038', 1600000, '110 x 55 x 35 cm'),
 ('meja-tamu-jati-tua', 'Meja Tamu Purnama', 'meja-tamu', '1738682767952-f85017e1a682', 1400000, '90 x 60 x 45 cm'),
 ('meja-makan-bundar-bangku', 'Meja Makan Guyub', 'meja-makan', '1487015307662-6ce6210680f1', 3500000, 'Diameter 90 cm'),
 ('meja-makan-bundar-oak', 'Meja Makan Sekar', 'meja-makan', '1749476101600-90b2eb7efa89', 2800000, 'Diameter 100 cm'),
 ('meja-makan-skandinavia', 'Meja Makan Nordia', 'meja-makan', '1615920606214-6428b3324c74', 2600000, 'Diameter 90 cm'),
 ('meja-makan-pedestal', 'Meja Makan Pilar', 'meja-makan', '1719899913493-1e508c3833e8', 5200000, 'Diameter 140 cm'),
 ('meja-makan-walnut', 'Meja Makan Ratri', 'meja-makan', '1732575966442-b2d665c080d2', 3200000, 'Diameter 100 cm'),
 ('meja-makan-oval-fluted', 'Meja Makan Laras', 'meja-makan', '1516650556972-e9904734f467', 4800000, '180 x 100 x 75 cm'),
 ('dresser-cermin-klasik', 'Dresser Ayu', 'lemari', '1603112089080-3ef8f7bb9dcf', 4100000, '100 x 45 x 160 cm'),
 ('kabinet-tiga-laci', 'Kabinet Tiga', 'lemari', '1771039753570-b3a1ddf868ab', 1800000, '60 x 40 x 80 cm'),
 ('dresser-mahoni', 'Dresser Jenjang', 'lemari', '1774578342100-f779e988c83d', 2900000, '70 x 40 x 100 cm'),
 ('kabinet-laci-teras', 'Kabinet Pagi', 'lemari', '1774271694598-4619fb174764', 2100000, '80 x 40 x 85 cm'),
 ('lemari-laci-tinggi', 'Lemari Menara', 'lemari', '1784429611747-3aa5de61747d', 3300000, '80 x 45 x 130 cm'),
 ('kabinet-rak-gantung', 'Kabinet Gantari', 'lemari', '1774271694740-f7b48de5f439', 2400000, '100 x 40 x 85 cm'),
]
# Foto suasana ruangan (hero & sorotan)
SCENES = {
 'ruang-skandinavia': '1609081144289-eacc3108cd03', 'ruang-tamu-terang': '1649083048770-82e8ffd80431',
 'ruang-keluarga-tv': '1774199679021-db3b421867c3', 'ruang-santai-cermin': '1600493504591-aa1849716b36',
 'ruang-tamu-natural': '1631701601945-414a32dbef47', 'ruang-tamu-kayu': '1722649940224-4630a63acf8c',
}
CAT = {'nakas': 'Nakas', 'bufet': 'Bufet & Credenza', 'meja-tv': 'Meja & Bufet TV',
       'meja-tamu': 'Meja Tamu', 'meja-makan': 'Meja Makan', 'lemari': 'Lemari & Lainnya'}
DESC = {
 'nakas': 'pas di samping tempat tidur untuk lampu, buku, dan barang kecil',
 'bufet': 'penyimpanan lega yang sekaligus mempercantik ruang tamu atau ruang makan',
 'meja-tv': 'merapikan perangkat TV dan dekorasi di ruang keluarga',
 'meja-tamu': 'jadi pusat ruang tamu yang hangat dan nyaman',
 'meja-makan': 'menemani makan bersama keluarga setiap hari',
 'lemari': 'menambah ruang simpan tanpa membuat ruangan terasa penuh',
}


def get(pid, out, w=1400, cache='scripts/contoh-assets/cache'):
    os.makedirs(cache, exist_ok=True)
    c = f'{cache}/{pid}.jpg'
    if not os.path.exists(c):
        req = urllib.request.Request(U.format(pid), headers={'User-Agent': 'Mozilla/5.0'})
        open(c, 'wb').write(urllib.request.urlopen(req, timeout=60).read())
    im = Image.open(c).convert('RGB')
    im.thumbnail((w, w), Image.LANCZOS)
    os.makedirs(os.path.dirname(out), exist_ok=True)
    im.save(out, 'WEBP', quality=78, method=6)


def main():
    for d in ('projects', 'stories', 'scenes'):
        shutil.rmtree(f'{PUB}/{d}', ignore_errors=True)
    for slug, name, cat, pid, price, dim in P:
        get(pid, f'{PUB}/projects/{slug}/01.webp')
    for slug, pid in SCENES.items():
        get(pid, f'{PUB}/scenes/{slug}.webp', w=2000)
    # Sorotan = foto (bukan video), 2 produk pertama tiap kategori
    picks = []
    for cat in CAT:
        picks += [p for p in P if p[2] == cat][:2]
    for p in picks:
        get(p[3], f'{PUB}/stories/{p[0]}.webp', w=800)

    L = []
    for i, (slug, name, cat, pid, price, dim) in enumerate(P):
        L.append(f'''  {{
    slug: '{slug}',
    name: '{name}',
    category: '{cat}',
    year: 2026,
    description: '{name} berbahan kayu solid, {DESC[cat]}. Ukuran dan warna bisa custom.',
    images: gallery('{slug}', ['{name} (foto contoh)']),
    specs: {{ material: 'Kayu solid', dimensions: '{dim}', colors: ['Natural', 'Bisa custom warna'] }},
    price: {price},
    featured: {'true' if i % 6 == 0 else 'false'},
  }},''')
    p = 'src/data/products.ts'
    s = open(p, encoding='utf8').read()
    head = s[:s.index('export const products')]
    head = head.replace(head[:head.index('export type')], '''// Data produk DUMMY untuk website contoh (nama, harga, ukuran karangan).
// Foto: Unsplash (lisensi gratis), diunduh oleh scripts/contoh-assets/build.py ke public/projects/<slug>/.

''')
    tail = s[s.index('\n];\n', s.index('export const products')) + 4:]
    open(p, 'w', encoding='utf8').write(head + 'export const products: readonly Product[] = [\n' + '\n'.join(L) + '\n];\n' + tail)

    S = []
    for slug, name, cat, *_ in picks:
        S.append(f'''  {{
    slug: '{slug}',
    product: '{slug}',
    tag: '{CAT[cat]}',
    title: '{name}',
    video: false,
    sound: false,
    alt: '{name} (foto contoh)',
  }},''')
    p = 'src/data/stories.ts'
    s = open(p, encoding='utf8').read()
    head = s[s.index('export type StoryTag'):s.index('export const stories')]
    tail = s[s.index('\n];\n', s.index('export const stories')) + 4:]
    open(p, 'w', encoding='utf8').write('// Sorotan produk (foto contoh dari Unsplash, tanpa video). Gambar di /stories/[slug].webp.\n\n'
                                        + head + 'export const stories: readonly Story[] = [\n' + '\n'.join(S) + '\n];\n' + tail)
    print('produk', len(P), 'sorotan', len(picks))


if __name__ == '__main__':
    main()
