# Gambar share 1200x630 untuk pratinjau link di WhatsApp: public/og/<slug>.jpg, public/og.jpg, dan ikon tab.
# Jalankan dari folder project: python scripts/contoh-assets/og.py (butuh font Rockwell & Segoe UI dari Windows)
import os, re, shutil
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageDraw, ImageFont, ImageOps

F = 'C:/Windows/Fonts/'
KATEGORI = dict(re.findall(r"^  \{ slug: '([^']+)', name: '([^']+)', text", open('src/data/products.ts', encoding='utf8').read(), re.M))
KARYA = re.findall(r"slug: '([^']+)',\s+name: '([^']+)',\s+category: '([^']+)'", open('src/data/products.ts', encoding='utf8').read())
SEMEN, TINTA, BATA, METERAN = (230, 228, 222), (33, 28, 23), (151, 55, 26), (243, 194, 43)


def tanda(d, x, y, s, warna):
    k = lambda *p: [(x + a * s, y + b * s) for a, b in p]
    d.polygon(k((1, 15.5), (18, 3), (35, 15.5), (35, 20.5), (18, 8), (1, 20.5)), fill=warna)
    d.polygon(k((12, 19), (12, 14.5), (18, 10), (24, 14.5), (24, 19)), fill=BATA)
    for a, b, w in ((5, 21, 12), (19, 21, 12), (5, 28, 5), (12, 28, 12), (26, 28, 5)):
        d.polygon(k((a, b), (a + w, b), (a + w, b + 5), (a, b + 5)), fill=BATA)


def kartu(foto, judul, sub, dst):
    im = Image.new('RGB', (1200, 630), SEMEN)
    f = ImageOps.fit(Image.open(foto).convert('RGB'), (510, 630), Image.LANCZOS)
    d = ImageDraw.Draw(im)
    im.paste(f, (690, 0))
    tanda(d, 60, 56, 1.9, TINTA)
    d.text((146, 74), 'Contoh Construction', font=ImageFont.truetype(F + 'ROCKB.TTF', 34), fill=TINTA)
    ukuran = 68
    while True:  # kecilkan huruf sampai muat 3 baris
        fn, baris, kini = ImageFont.truetype(F + 'ROCKB.TTF', ukuran), [], ''
        for w in judul.split():
            t = f'{kini} {w}'.strip()
            if d.textlength(t, font=fn) > 590 and kini:
                baris.append(kini)
                kini = w
            else:
                kini = t
        baris.append(kini)
        if len(baris) <= 3 and all(d.textlength(b, font=fn) <= 595 for b in baris):
            break
        ukuran -= 2
    y = 488 - len(baris) * int(ukuran * 1.1)
    for b in baris:
        d.text((58, y), b, font=fn, fill=TINTA)
        y += int(ukuran * 1.1)
    d.text((60, 506), sub, font=ImageFont.truetype(F + 'seguisb.ttf', 28), fill=(87, 79, 70))
    d.rectangle((0, 588, 690, 630), fill=METERAN)
    for i in range(0, 690, 14):
        d.line((i, 588, i, 588 + (24 if i % 70 == 0 else 13)), fill=TINTA, width=2)
    im.save(dst, quality=84, optimize=True, progressive=True)


def main():
    shutil.rmtree('public/og', ignore_errors=True)
    os.makedirs('public/og')
    tugas = [(f'public/karya/{s}.webp', n, KATEGORI[c], f'public/og/{s}.jpg') for s, n, c in KARYA]
    tugas.append(('public/karya/rumah-tropis-limasan.webp', 'Dari pondasi jadi rumah', 'Bangun baru, renovasi & interior', 'public/og.jpg'))
    with ThreadPoolExecutor(6) as ex:
        list(ex.map(lambda t: kartu(*t), tugas))
    for nama, s in (('icon', 96), ('apple-icon', 180)):
        im = Image.new('RGB', (s * 4, s * 4), SEMEN)
        tanda(ImageDraw.Draw(im), s * .29, s * .3, s * .095, TINTA)
        im.resize((s, s), Image.LANCZOS).save(f'src/app/{nama}.png')
    print(len(tugas), 'gambar share')


if __name__ == '__main__':
    main()
