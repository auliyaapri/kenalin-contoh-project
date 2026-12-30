// Perabot tiap jenis ruang. Titik nol di tengah ruang, pintu di sisi +x, jendela di sisi -x, belakang di -z.
import type { Alat, Bahan } from './alat3d';
import type { Ruang } from './denah';

function kursi(a: Alat, x: number, z: number, putar: number, b: Bahan = 'kayuTerang') {
  const k = a.grup(x, 0, z, putar);
  for (const u of [-0.17, 0.17])
    for (const v of [-0.17, 0.17]) k.kotak(0.035, 0.44, 0.035, u, 0, v, 'hitam');
  k.kotak(0.42, 0.05, 0.42, 0, 0.44, 0, b);
  k.kotak(0.42, 0.36, 0.04, 0, 0.52, -0.2, b);
}

function sofa(a: Alat, x: number, z: number, putar: number, p: number) {
  const k = a.grup(x, 0, z, putar);
  k.kotak(p, 0.24, 0.85, 0, 0.08, 0, 'kainTua');
  const n = p > 1.7 ? 3 : 2;
  for (let i = 0; i < n; i++) {
    const u = ((i + 0.5) / n - 0.5) * (p - 0.3);
    k.kotak((p - 0.36) / n, 0.16, 0.62, u, 0.32, 0.08, 'kain');
    k.kotak((p - 0.36) / n, 0.38, 0.18, u, 0.42, -0.28, 'kain');
  }
  k.kotak(p, 0.62, 0.14, 0, 0.1, -0.38, 'kainTua');
  for (const s of [-1, 1]) k.kotak(0.15, 0.48, 0.85, s * (p / 2 - 0.07), 0.08, 0, 'kainTua');
}

export function perabot(a: Alat, r: Ruang, tangga: boolean) {
  const [X, Z] = [r.w / 2 - 0.1, r.d / 2 - 0.1];
  switch (r.jenis) {
    case 'kamar': {
      const lebar = r.d > 3.2 && r.w > 3 ? 1.65 : 1.3;
      const lemari = r.d > 2.7;
      const z = lemari ? 0.3 : 0;
      const x = -X + 1.05;
      a.kotak(2.05, 0.28, lebar + 0.08, x, 0.06, z, 'kayu');
      a.kotak(0.08, 0.95, lebar + 0.25, -X + 0.04, 0, z, 'kayuTua');
      a.kotak(1.95, 0.22, lebar, x + 0.02, 0.31, z, 'bantal');
      a.kotak(1.3, 0.12, lebar + 0.05, x + 0.36, 0.46, z, 'selimut');
      for (const s of lebar > 1.5 ? [-1, 1] : [0])
        a.kotak(0.4, 0.15, 0.62, -X + 0.42, 0.5, z + s * 0.38, 'bantal');
      a.kotak(0.42, 0.4, 0.38, -X + 0.24, 0, Math.min(Z - 0.22, z + lebar / 2 + 0.3), 'kayu');
      if (!lemari) return;
      const p = Math.min(2.4, 2 * X - 0.1);
      a.kotak(p, 1.35, 0.55, -X + p / 2, 0, -Z + 0.27, 'kayuTerang');
      for (let i = 1; i < 4; i++)
        a.kotak(0.015, 1.2, 0.01, -X + (i * p) / 4, 0.08, -Z + 0.55, 'kayuTua');
      return;
    }
    case 'mandi': {
      a.kotak(0.03, 1.7, 2 * Z - 0.5, -X + 0.95, 0, -0.25, 'kaca');
      a.batang([-X + 0.08, 0, -Z + 0.35], [-X + 0.08, 1.9, -Z + 0.35], 0.02, 'krom');
      a.batang([-X + 0.08, 1.9, -Z + 0.35], [-X + 0.42, 1.9, -Z + 0.35], 0.02, 'krom');
      a.kotak(0.36, 0.36, 0.2, -X + 1.35, 0.38, -Z + 0.12, 'porselen');
      a.tabung(0.15, 0.36, -X + 1.35, 0, -Z + 0.42, 'porselen', 0.2);
      a.tabung(0.21, 0.05, -X + 1.35, 0.36, -Z + 0.44, 'porselen');
      const x = Math.min(X - 0.4, -X + 2.05);
      a.kotak(0.75, 0.72, 0.46, x, 0, -Z + 0.24, 'kayu');
      a.kotak(0.8, 0.1, 0.5, x, 0.72, -Z + 0.25, 'porselen');
      return;
    }
    case 'kerja':
    case 'belajar': {
      const p = Math.min(1.9, 2 * X - (r.sisi === 0 && tangga ? 1.3 : 0.4));
      a.kotak(p, 0.05, 0.6, -X + p / 2 + 0.05, 0.72, -Z + 0.35, 'kayuTerang');
      for (const s of [0, 1])
        a.kotak(0.05, 0.72, 0.55, -X + 0.1 + s * (p - 0.1), 0, -Z + 0.35, 'hitam');
      a.kotak(0.6, 0.36, 0.03, -X + p / 2, 0.83, -Z + 0.2, 'hitam');
      kursi(a, -X + p / 2, -Z + 1, Math.PI, 'oranye');
      if (r.d < 2.4) return;
      a.kotak(0.34, 1.1, 1.2, -X + 0.18, 0, Z - 0.7, 'kayuTua');
      for (const y of [0.15, 0.6]) a.kotak(0.26, 0.32, 1, -X + 0.24, y, Z - 0.7, 'krem');
      return;
    }
    case 'cuci':
      a.kotak(0.62, 0.85, 0.6, -X + 0.35, 0, -Z + 0.32, 'putih');
      a.tabung(0.2, 0.03, -X + 0.35, 0.42, -Z + 0.62, 'hitam').rotation.x = Math.PI / 2;
      a.kotak(1.1, 0.85, 0.55, -X + 1.25, 0, -Z + 0.3, 'kayuTerang');
      a.kotak(1.14, 0.05, 0.6, -X + 1.25, 0.85, -Z + 0.31, 'beton');
      return;
    case 'mushola':
      for (const s of [-0.45, 0.45]) {
        a.kotak(1.15, 0.015, 0.6, -0.2, 0.01, s, 'selimut');
        a.kotak(0.95, 0.018, 0.42, -0.2, 0.012, s, 'krem');
      }
      a.kotak(0.32, 0.8, 0.9, -X + 0.18, 0, 0, 'kayu');
      return;
    case 'taman':
      a.tanaman(-X + 0.7, 0, -Z + 0.7, 1.9);
      a.tanaman(X - 0.8, 0, Z - 0.6, 1.1);
      for (const [x, z] of [
        [0.1, 0.1],
        [0.65, 0.05],
        [-0.35, 0.5],
      ] as const)
        a.kotak(0.42, 0.04, 0.42, x, 0, z, 'beton');
      return;
    case 'keluarga':
    case 'santai': {
      const p = Math.min(2.1, r.d - 1.1);
      const x = Math.min(X - (tangga && r.d < 5 ? 1.2 : 0.55), -X + 3);
      const [z, tengah] = [0.1, (x - X) / 2 + 0.1];
      a.kotak(Math.min(2.3, x + X - 0.3), 0.02, p + 0.4, tengah, 0.01, z, 'karpet');
      sofa(a, x, z, -Math.PI / 2, p);
      a.kotak(0.4, 0.42, p, -X + 0.24, 0, z, 'kayuTua');
      a.kotak(0.05, 0.68, p * 0.62, -X + 0.16, 0.5, z, 'hitam');
      a.tabung(0.36, 0.05, tengah, 0.34, z, 'kayuTerang');
      a.tabung(0.05, 0.34, tengah, 0, z, 'hitam');
      a.tanaman(-X + 0.35, 0, z - p / 2 - 0.35, 0.85);
      return;
    }
    case 'dapur': {
      const p = 2 * X - 0.05;
      a.kotak(0.66, 1.4, 0.62, -X + 0.36, 0, -Z + 0.33, 'baja');
      a.kotak(p - 0.75, 0.84, 0.58, 0.36, 0, -Z + 0.31, 'kayuTua');
      a.kotak(p - 0.73, 0.05, 0.62, 0.36, 0.84, -Z + 0.32, 'marmer');
      a.kotak(0.56, 0.015, 0.42, X - 0.75, 0.89, -Z + 0.32, 'hitam');
      a.kotak(0.5, 0.012, 0.36, -0.1, 0.885, -Z + 0.32, 'baja');
      a.batang([-0.1, 0.88, -Z + 0.1], [-0.1, 1.15, -Z + 0.1], 0.016, 'krom');
      const x = tangga ? -0.5 : 0;
      const z = Math.min(Z - 0.6, 0.45);
      const m = Math.min(1.7, 2 * X - (tangga ? 1.9 : 1));
      a.kotak(m, 0.05, 0.8, x, 0.71, z, 'kayu');
      for (const s of [-1, 1]) a.kotak(0.06, 0.71, 0.6, x + s * (m / 2 - 0.15), 0, z, 'hitam');
      const n = m > 1.3 ? 2 : 1;
      for (let i = 0; i < n; i++) {
        const u = x + ((i + 0.5) / n - 0.5) * m * 0.9;
        kursi(a, u, z - 0.58, 0);
        kursi(a, u, z + 0.58, Math.PI);
      }
    }
  }
}
