# Gambar share 1200x630 untuk pratinjau link di WhatsApp: public/og/<slug>.jpg, public/og.jpg, dan ikon tab.
# Jalankan dari folder project: python scripts/contoh-assets/og.py (butuh font Segoe UI dari Windows)
import os, re, shutil
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageDraw, ImageFont, ImageOps

F = 'C:/Windows/Fonts/'
KATEGORI = dict(re.findall(r"^  \{ slug: '([^']+)', name: '([^']+)', text", open('src/data/products.ts', encoding='utf8').read(), re.M))
KARYA = re.findall(r"slug: '([^']+)',\s+name: '([^']+)',\s+category: '([^']+)'", open('src/data/products.ts', encoding='utf8').read())
HIJAU, PUTIH, HELM = (12, 61, 44), (238, 245, 240), (255, 122, 31)


def tanda(d, x, y, s, warna):
    # Denah dua ruang dengan daun pintu terbuka, sama dengan src/components/Logo.tsx
    k = lambda *p: tuple(v * s + (x if i % 2 == 0 else y) for i, v in enumerate(p))
    t = max(2, round(4 * s))
    bulat = lambda px, py, w: d.ellipse(k(px - 2, py - 2, px + 2, py + 2), fill=w)
    for (a, b, c, e), mulai in (((1, 1, 19, 19), 180), ((17, 1, 35, 19), 270), ((17, 17, 35, 35), 0), ((1, 17, 19, 35), 90)):
        d.arc(k(a, b, c, e), mulai, mulai + 90, fill=warna, width=t)
    for r in ((10, 1, 26, 5), (31, 10, 35, 26), (1, 10, 5, 26), (22, 31, 26, 35), (10, 31, 12, 35), (17, 3, 21, 12), (23, 14, 33, 18)):
        d.rectangle(k(*r), fill=warna)
    d.arc(k(17, 6, 29, 18), 90, 180, fill=warna, width=t)
    bulat(22, 33, warna)
    bulat(12, 33, warna)
    d.arc(k(0, 21, 24, 45), 270, 360, fill=HELM, width=t)
    d.rectangle(k(10, 23, 14, 33), fill=HELM)
    for p in ((12, 23), (12, 33), (22, 33)):
        bulat(*p, HELM)


def kartu(foto, judul, sub, dst):
    im = Image.new('RGB', (1200, 630), HIJAU)
    f = ImageOps.fit(Image.open(foto).convert('RGB'), (500, 590), Image.LANCZOS)
    d = ImageDraw.Draw(im)
    topeng = Image.new('L', (1000, 1180), 0)
    ImageDraw.Draw(topeng).rounded_rectangle((0, 0, 999, 1179), 96, fill=255)
    im.paste(f, (680, 20), topeng.resize((500, 590), Image.LANCZOS))
    tanda(d, 60, 56, 1.9, PUTIH)
    d.text((146, 74), 'Contoh Construction', font=ImageFont.truetype(F + 'seguibl.ttf', 34), fill=PUTIH)
    ukuran = 68
    while True:  # kecilkan huruf sampai muat 3 baris
        fn, baris, kini = ImageFont.truetype(F + 'seguibl.ttf', ukuran), [], ''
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
        d.text((58, y), b, font=fn, fill=PUTIH)
        y += int(ukuran * 1.1)
    d.text((60, 506), sub, font=ImageFont.truetype(F + 'seguisb.ttf', 28), fill=(180, 205, 190))
    d.rounded_rectangle((60, 566, 180, 578), 6, fill=HELM)
    im.save(dst, quality=84, optimize=True, progressive=True)


def main():
    shutil.rmtree('public/og', ignore_errors=True)
    os.makedirs('public/og')
    tugas = [(f'public/karya/{s}.webp', n, KATEGORI[c], f'public/og/{s}.jpg') for s, n, c in KARYA]
    tugas.append(('public/karya/rumah-sayap-panjang.webp', 'Susun denah, lihat rumahnya', 'Bangun baru, renovasi & interior', 'public/og.jpg'))
    with ThreadPoolExecutor(6) as ex:
        list(ex.map(lambda t: kartu(*t), tugas))
    for nama, s in (('icon', 96), ('apple-icon', 180)):
        im = Image.new('RGB', (s * 4, s * 4), HIJAU)
        tanda(ImageDraw.Draw(im), s * .29, s * .3, s * .095, PUTIH)
        im.resize((s, s), Image.LANCZOS).save(f'src/app/{nama}.png')
    print(len(tugas), 'gambar share')


if __name__ == '__main__':
    main()
