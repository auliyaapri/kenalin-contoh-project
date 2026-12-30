// Penyusun denah di Beranda: dari ukuran lahan, jumlah lantai, dan kamar menjadi daftar ruang beserta ukurannya.
// Satuan meter. x = kiri ke kanan, z = belakang (-) ke depan (+), titik nol di tengah bangunan.
export type Atap = 'pelana' | 'dak';
export type Denah = {
  l: number;
  p: number;
  lantai: 1 | 2;
  kamar: number;
  atap: Atap;
  balik: boolean;
};
export type Jenis =
  | 'kamar'
  | 'mandi'
  | 'kerja'
  | 'cuci'
  | 'mushola'
  | 'taman'
  | 'keluarga'
  | 'dapur'
  | 'santai'
  | 'belajar';
/** `sisi` = lajur kiri (-1), tengah (0), atau kanan (1). Pintu ruang kiri dan kanan menghadap lajur tengah. */
export type Ruang = {
  nama: string;
  jenis: Jenis;
  f: 0 | 1;
  sisi: -1 | 0 | 1;
  x: number;
  z: number;
  w: number;
  d: number;
};

export const batas = { l: [7, 14], p: [12, 20] } as const;
export const awal: Denah = { l: 9, p: 15, lantai: 2, kamar: 3, atap: 'pelana', balik: false };
export const DEPAN = 4; // halaman depan dan carport
export const BELAKANG = 1.5;
const SAMPING = 1; // jarak ke batas lahan supaya kamar punya jendela
export const TINGGI = 3;

const perLantai = (lantai: 1 | 2, kamar: number) =>
  lantai === 1 ? [kamar] : kamar > 4 ? [2, kamar - 2] : [1, kamar - 1];
const mandiUntuk = (kamar: number) => Math.max(1, Math.ceil(kamar / 2));
const LEBAR_TIGA = 11;

const kamarMin = (lantai: 1 | 2) => (lantai === 2 ? 2 : 1);
/** Tiap kamar butuh paling sedikit 2,5 m dan kamar mandi 1,4 m di sepanjang lajurnya */
export function kamarMuat({ l, p, lantai }: Denah, n: number) {
  const dalam = p - DEPAN - BELAKANG;
  return (
    n >= kamarMin(lantai) &&
    perLantai(lantai, n).every(
      (k) => k * 2.5 + mandiUntuk(k) * 1.4 <= dalam * (l >= LEBAR_TIGA && k > 2 ? 1.75 : 1),
    )
  );
}

/** Kalau lahannya mengecil, jumlah kamar ikut turun ke yang masih muat */
export function rapikan(d: Denah): Denah {
  const min = kamarMin(d.lantai);
  let kamar = Math.max(min, d.kamar);
  while (kamar > min && !kamarMuat(d, kamar)) kamar--;
  return { ...d, kamar };
}

const NAMA: Record<Jenis, string> = {
  kamar: 'Kamar',
  mandi: 'Kamar mandi',
  kerja: 'Ruang kerja',
  cuci: 'Cuci & jemur',
  mushola: 'Mushola',
  taman: 'Taman dalam',
  keluarga: 'Ruang keluarga',
  dapur: 'Dapur & makan',
  santai: 'Ruang santai',
  belajar: 'Ruang belajar',
};
type Sisi = 'kamar' | 'mandi' | 'kerja' | 'cuci' | 'mushola' | 'taman';
/** Panjang ideal tiap ruang samping; diregangkan sampai pas dengan panjang bangunan */
const PANJANG: Record<Sisi, number> = {
  kamar: 3,
  mandi: 1.7,
  kerja: 2.6,
  cuci: 2,
  mushola: 2.2,
  taman: 2.6,
};
const TAMBAHAN: readonly (readonly Sisi[])[] = [
  ['cuci', 'kerja', 'taman', 'mushola'],
  ['mushola', 'kerja', 'taman', 'cuci'],
];

export type Susunan = {
  w: number;
  d: number;
  /** Jarak bangunan ke batas lahan kiri dan kanan */
  kiri: number;
  kanan: number;
  ruang: Ruang[];
  /** Batas kiri dan kanan lajur tengah di tiap lantai */
  tengah: (readonly [number, number])[];
};

export function susun(q: Denah): Susunan {
  const d = q.p - DEPAN - BELAKANG;
  const isi = perLantai(q.lantai, q.kamar);
  const tiga = q.l >= LEBAR_TIGA && isi.some((k) => k > 2);
  const kiri = SAMPING;
  const kanan = tiga ? SAMPING : 0;
  const w = q.l - kiri - kanan;
  const ruang: Ruang[] = [];
  const tengah: (readonly [number, number])[] = [];
  let nomor = 0;
  isi.forEach((k, i) => {
    const f = i ? 1 : 0;
    const lajur: Sisi[][] = tiga && k > 2 ? [[], []] : [[]];
    let mandi = mandiUntuk(k);
    for (let n = 0; n < k; n++) {
      const t = lajur[n % lajur.length]!;
      t.push('kamar');
      // Kamar mandi diletakkan di antara kamar
      if (mandi && (lajur.length > 1 ? n < 2 : n % 2 === 0)) {
        t.push('mandi');
        mandi--;
      }
    }
    const lw = tiga ? Math.min(3.6, Math.max(2.8, w * 0.32)) : Math.min(4, Math.max(2.7, w * 0.43));
    const sisa = [...TAMBAHAN[i]!];
    lajur.forEach((t, j) => {
      const jumlah = () => t.reduce((a, x) => a + PANJANG[x], 0);
      while (sisa[0] && jumlah() + PANJANG[sisa[0]] <= d * 1.04) t.push(sisa.shift()!);
      const skala = d / jumlah();
      let z = d / 2;
      for (const jenis of t) {
        const dd = PANJANG[jenis] * skala;
        ruang.push({
          nama: jenis === 'kamar' ? `Kamar ${++nomor}` : NAMA[jenis],
          jenis,
          f,
          sisi: j ? 1 : -1,
          x: (j ? 1 : -1) * (w / 2 - lw / 2),
          z: z - dd / 2,
          w: lw,
          d: dd,
        });
        z -= dd;
      }
    });
    const a = -w / 2 + lw;
    const b = lajur.length > 1 ? w / 2 - lw : w / 2;
    tengah.push([a, b]);
    const depan = d * 0.55;
    for (const [jenis, z, dd] of [
      [f ? 'santai' : 'keluarga', d / 2 - depan / 2, depan],
      [f ? 'belajar' : 'dapur', -depan / 2, d - depan],
    ] as const)
      ruang.push({ nama: NAMA[jenis], jenis, f, sisi: 0, x: (a + b) / 2, z, w: b - a, d: dd });
  });
  return { w, d, kiri, kanan, ruang, tengah };
}

const koma = (n: number) => n.toLocaleString('id-ID', { maximumFractionDigits: 1 });
export const ukuranRuang = (r: Ruang) => `${koma(r.w)} x ${koma(r.d)} m`;
export function ringkasan(q: Denah) {
  const s = susun(q);
  return {
    bangunan: Math.round(s.w * s.d * q.lantai),
    lahan: q.l * q.p,
    mandi: s.ruang.filter((r) => r.jenis === 'mandi').length,
    ruang: s.ruang,
  };
}

/** Isi link pilihan: #denah=9-15-2-3-pelana, ditambah -balik kalau dicerminkan */
export const tulisDenah = (q: Denah) =>
  `#denah=${[q.l, q.p, q.lantai, q.kamar, q.atap].join('-')}${q.balik ? '-balik' : ''}`;
export function bacaDenah(hash: string): Denah | null {
  const m = /^#denah=(\d{1,2})-(\d{1,2})-([12])-([1-5])-(pelana|dak)(-balik)?$/.exec(hash);
  if (!m) return null;
  const jepit = (n: number, [a, b]: readonly [number, number]) => Math.min(b, Math.max(a, n));
  return rapikan({
    l: jepit(Number(m[1]), batas.l),
    p: jepit(Number(m[2]), batas.p),
    lantai: m[3] === '1' ? 1 : 2,
    kamar: Number(m[4]),
    atap: m[5] as Atap,
    balik: !!m[6],
  });
}
