# Kartu preview WhatsApp (1200x630): public/og.jpg, public/og/<halaman>.jpg, dan public/og/<slug proyek>.jpg
# Jalankan dari folder project: python scripts/contoh-assets/og.py (setiap kali proyek ditambah)
import os
import re

from PIL import Image, ImageDraw, ImageFont, ImageOps

F = 'C:/Windows/Fonts/'
KUNING, GELAP, PUTIH, ABU = (242, 183, 5), (23, 24, 26), (255, 255, 255), (200, 202, 205)
LABEL = {'bangun-baru': 'Bangun Baru', 'renovasi': 'Renovasi', 'interior': 'Interior', 'taman': 'Taman'}


def huruf(nama, n):
    return ImageFont.truetype(F + nama, n)


def kartu(foto, judul, sub, dst):
    im = Image.new('RGB', (1200, 630), GELAP)
    f = ImageOps.fit(Image.open(foto).convert('RGB'), (690, 630), Image.LANCZOS)
    topeng = Image.new('L', (1380, 1260), 0)
    ImageDraw.Draw(topeng).polygon([(200, 0), (1380, 0), (1380, 1260), (0, 1260)], fill=255)
    im.paste(f, (510, 0), topeng.resize((690, 630), Image.LANCZOS))
    d = ImageDraw.Draw(im)
    d.line([(610, 0), (510, 630)], fill=KUNING, width=12)
    d.text((56, 48), 'CONTOH', font=huruf('seguibl.ttf', 42), fill=PUTIH)
    d.text((58, 98), 'C O N S T R U C T I O N', font=huruf('seguisb.ttf', 17), fill=ABU)
    n = 62
    while True:  # kecilkan huruf sampai muat 4 baris
        fn, baris, kini = huruf('seguibl.ttf', n), [], ''
        for w in judul.split():
            t = f'{kini} {w}'.strip()
            if kini and d.textlength(t, font=fn) > 440:
                baris.append(kini)
                kini = w
            else:
                kini = t
        baris.append(kini)
        if len(baris) <= 4 and all(d.textlength(b, font=fn) <= 440 for b in baris):
            break
        n -= 2
    y = 500 - len(baris) * int(n * 1.12)
    for b in baris:
        d.text((56, y), b, font=fn, fill=PUTIH)
        y += int(n * 1.12)
    d.text((58, 516), sub, font=huruf('seguisb.ttf', 26), fill=KUNING)
    im.save(dst, quality=84, optimize=True, progressive=True)


data = open('src/data/projects.ts', encoding='utf8').read()
proyek = re.findall(r"slug: '([^']+)',\s+name: '([^']+)',\s+workType: '([^']+)',\s+location: '([^']+)'.*?cover: img\('[^']+', '(\d+)'", data, re.S)
assert len(proyek) == len(re.findall(r"^    slug: '", data, re.M)), 'ada proyek yang tidak terbaca'
foto = lambda s, n='01': f'public/images/proyek/{s}/{n}.webp'
os.makedirs('public/og', exist_ok=True)
for slug, nama, jenis, lokasi, n in proyek:
    kartu(foto(slug, n), nama, f'{LABEL[jenis]}, {lokasi}', f'public/og/{slug}.jpg')
for asal, judul, sub, dst in [
    ('rumah-modern-minimalis', 'Bangun rumah & renovasi', 'Konsultasi lewat WhatsApp', 'og.jpg'),
    ('interior-ruang-keluarga', 'Galeri proyek & progress', 'Foto dari lapangan', 'og/halaman-proyek.jpg'),
    ('kitchen-set-modern', 'Layanan & katalog', 'Rumah, renovasi, interior', 'og/halaman-layanan.jpg'),
    ('gedung-kantor', 'Tentang kami', 'Cara kerja & keunggulan', 'og/halaman-tentang.jpg'),
    ('rumah-tropis-satu-lantai', 'Konsultasi gratis', 'Kirim rencana lewat WhatsApp', 'og/halaman-kontak.jpg'),
]:
    kartu(foto(asal), judul, sub, 'public/' + dst)
print(len(proyek), 'proyek')
