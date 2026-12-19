import type {
  Formasi,
  FormasiCardData,
  StatistikInstansiTerhitung,
  StatistikKategori,
} from "./types";
import { bulat1, hitungRasio, kategoriKeketatan } from "./rasio";

/**
 * Estimasi rasio submit per formasi — MODEL RELATIF SITUS INI, BUKAN DATA BKN.
 *
 * BKN hanya merilis angka pelamar & submit per instansi. Untuk memberi gambaran
 * per formasi, dipakai rasio resmi instansi (R = submit / kebutuhan) yang
 * diskalakan dengan "kepadatan jurusan" formasi tersebut:
 *
 *   est(formasi) = R_instansi × (m_i / q_i) ÷ (Σm / Σq)
 *
 * dengan m = jumlah pilihan jurusan, q = kuota formasi, dan Σm/Σq = rata-rata
 * tertimbang kuota atas SELURUH formasi S-1 Informatika di instansi tersebut
 * (termasuk formasi non-UMUM). Formasi dengan pilihan jurusan lebih sedikit per
 * kursi dianggap relatif lebih longgar; yang lebih banyak dianggap lebih ketat.
 *
 * Estimasi ini tidak memakai data pelamar per formasi (tidak tersedia) dan
 * bukan peluang lulus.
 */

export const ESTIMASI = {
  rasioMin: 0.5,
  rasioMaks: 30,
  bobotKuota: 0.4,
  bobotJurusan: 0.3,
  bobotRasio: 0.3,
  kuotaMinPool: 2,
  estimasiMaksPool: 15,
  maksPerJabatan: 5,
  maksPerInstansi: 8,
  jumlahRekomendasi: 30,
} as const;

export type EstimasiFormasi = {
  id: string;
  /** Estimasi rasio submit relatif (belum dibulatkan), null bila instansi tanpa data BKN. */
  estRasio: number | null;
  /** Estimasi yang ditampilkan (1 desimal); kategori dihitung dari angka ini. */
  estRasioBulat: number | null;
  estKategori: string | null;
  estKategoriLabel: string | null;
  /** Rasio resmi instansi: submit / kebutuhan. */
  rasioInstansi: number;
  rasioPelamarInstansi: number;
  kategoriInstansi: string;
  kategoriInstansiLabel: string;
  /** (m/q formasi) ÷ (Σm/Σq instansi) — seberapa padat jurusan formasi ini dibanding rata-rata instansi. */
  faktorRelatif: number | null;
  rataRataMJQ: number;
  totalJurusanInstansi: number;
  totalKuotaInstansi: number;
};

export function hitungEstimasiFormasi(
  formasi: Formasi[],
  instansi: StatistikInstansiTerhitung[],
  ambang: StatistikKategori[],
): Map<string, EstimasiFormasi> {
  const hasil = new Map<string, EstimasiFormasi>();
  const statByNama = new Map(instansi.map((row) => [row.nama, row]));

  const perInstansi = new Map<string, Formasi[]>();
  for (const item of formasi) {
    const list = perInstansi.get(item.instansi);
    if (list) list.push(item);
    else perInstansi.set(item.instansi, [item]);
  }

  for (const [nama, list] of perInstansi) {
    const stat = statByNama.get(nama);
    if (!stat) continue;
    const totalJurusan = list.reduce((sum, item) => sum + item.jumlah_jurusan, 0);
    const totalKuota = list.reduce((sum, item) => sum + item.jumlah, 0);
    const rataRata = totalKuota > 0 ? totalJurusan / totalKuota : 0;
    const rasioInstansi = hitungRasio(stat.submit, stat.kebutuhan);
    const rasioPelamar = hitungRasio(stat.pelamar, stat.kebutuhan);
    const kategoriInstansi = kategoriKeketatan(rasioInstansi, ambang);

    for (const item of list) {
      if (!(rataRata > 0) || !(item.jumlah > 0)) {
        hasil.set(item.id, {
          id: item.id,
          estRasio: null,
          estRasioBulat: null,
          estKategori: null,
          estKategoriLabel: null,
          rasioInstansi,
          rasioPelamarInstansi: rasioPelamar,
          kategoriInstansi: kategoriInstansi.kode,
          kategoriInstansiLabel: kategoriInstansi.label,
          faktorRelatif: null,
          rataRataMJQ: rataRata,
          totalJurusanInstansi: totalJurusan,
          totalKuotaInstansi: totalKuota,
        });
        continue;
      }
      const mjq = item.jumlah_jurusan / item.jumlah;
      const faktorRelatif = mjq / rataRata;
      const estRasio = rasioInstansi * faktorRelatif;
      const kategori = kategoriKeketatan(estRasio, ambang);
      hasil.set(item.id, {
        id: item.id,
        estRasio,
        estRasioBulat: bulat1(estRasio),
        estKategori: kategori.kode,
        estKategoriLabel: kategori.label,
        rasioInstansi,
        rasioPelamarInstansi: rasioPelamar,
        kategoriInstansi: kategoriInstansi.kode,
        kategoriInstansiLabel: kategoriInstansi.label,
        faktorRelatif,
        rataRataMJQ: rataRata,
        totalJurusanInstansi: totalJurusan,
        totalKuotaInstansi: totalKuota,
      });
    }
  }

  return hasil;
}

/* ------------------------------------------------------------------ */
/* Skor & pemilihan 30 formasi rekomendasi                             */
/* ------------------------------------------------------------------ */

export type AnchorRekomendasi = {
  maxKuota: number;
  minJurusan: number;
  maxJurusan: number;
  rasioMin: number;
  rasioMaks: number;
};

export type KomponenSkor = {
  kuota: number;
  jurusan: number;
  rasio: number;
};

export type RekomendasiFormasi = {
  peringkat: number;
  formasi: FormasiCardData;
  /** Estimasi rasio submit (belum dibulatkan) & versi tampil. */
  estRasio: number;
  estRasioBulat: number;
  estKategori: string;
  estKategoriLabel: string;
  /** Rasio submit resmi instansi sebagai konteks. */
  rasioInstansi: number;
  kategoriInstansiLabel: string;
  /** Skor total 0–100 (mentah untuk urutan, bulat untuk tampilan). */
  skor: number;
  skorBulat: number;
  komponen: KomponenSkor;
};

export type RingkasanRekomendasi = {
  total: number;
  kursi: number;
  instansi: number;
  pool: number;
  estMin: number;
  estMaks: number;
  kuotaMin: number;
  kuotaMaks: number;
  jumlah10: number;
  jumlah5: number;
  fokus10: number;
  lt20: number;
  lt30: number;
  eksklusif: number;
  perInstansi: Array<{
    instansi: string;
    singkat: string;
    formasi: number;
    kebutuhan: number;
  }>;
  anchor: AnchorRekomendasi;
  batas: {
    kuotaMin: number;
    estimasiMaks: number;
    maksPerJabatan: number;
    maksPerInstansi: number;
  };
};

export type HasilRekomendasi = {
  items: RekomendasiFormasi[];
  ringkasan: RingkasanRekomendasi;
};

function clamp(nilai: number, min: number, maks: number): number {
  return Math.min(maks, Math.max(min, nilai));
}

export function anchorRekomendasi(formasi: Formasi[]): AnchorRekomendasi {
  return {
    maxKuota: Math.max(...formasi.map((item) => item.jumlah), 1),
    minJurusan: Math.min(...formasi.map((item) => item.jumlah_jurusan), 1),
    maxJurusan: Math.max(...formasi.map((item) => item.jumlah_jurusan), 1),
    rasioMin: ESTIMASI.rasioMin,
    rasioMaks: ESTIMASI.rasioMaks,
  };
}

/**
 * Tiga komponen skor absolut 0–100 dengan anchor dataset S-1 Informatika:
 *  - kuota   : 100 · ln(1+q) / ln(1+maxKuota)
 *  - jurusan : 100 · (ln(maxJurusan+1) − ln(m+1)) / (ln(maxJurusan+1) − ln(minJurusan+1))
 *  - rasio   : clamp(100 · (ln(rasioMaks) − ln(est)) / (ln(rasioMaks) − ln(rasioMin)), 0, 100)
 */
export function komponenSkor(
  kuota: number,
  jurusan: number,
  estRasio: number,
  anchor: AnchorRekomendasi,
): KomponenSkor {
  const ln = Math.log;
  const sKuota = (100 * ln(1 + kuota)) / ln(1 + anchor.maxKuota);
  const sJurusan =
    (100 * (ln(anchor.maxJurusan + 1) - ln(jurusan + 1))) /
    (ln(anchor.maxJurusan + 1) - ln(anchor.minJurusan + 1));
  const sRasio = clamp(
    (100 * (ln(anchor.rasioMaks) - ln(estRasio))) /
      (ln(anchor.rasioMaks) - ln(anchor.rasioMin)),
    0,
    100,
  );
  return { kuota: sKuota, jurusan: sJurusan, rasio: sRasio };
}

function keCardData(item: Formasi): FormasiCardData {
  // Bentuk ringkas tanpa array pendidikan (payload halaman tetap ringan).
  const { pendidikan: _pendidikan, ...rest } = item;
  void _pendidikan;
  return rest;
}

/**
 * Pilih formasi rekomendasi:
 *  1. Pool: formasi UMUM, kuota >= 2, estimasi rasio < 15 (kategori estimasi
 *     Longgar/Moderat — "tidak terlalu bersaing").
 *  2. Urutkan skor total menurun (tie-break: kuota desc, jurusan asc, estimasi
 *     asc, nama jabatan A–Z, id).
 *  3. Ambil berurutan dengan batas maks 5 formasi per (instansi + nama jabatan)
 *     dan maks 8 formasi per instansi sampai 30 terpilih.
 */
export function hitungRekomendasi(
  formasi: Formasi[],
  estimasi: Map<string, EstimasiFormasi>,
  ambang: StatistikKategori[],
): HasilRekomendasi {
  const anchor = anchorRekomendasi(formasi);

  type Kandidat = {
    item: Formasi;
    est: EstimasiFormasi;
    estRasio: number;
    estRasioBulat: number;
    estKategori: string;
    estKategoriLabel: string;
    skor: number;
    komponen: KomponenSkor;
  };

  const pool = formasi.filter((item) => {
    if (item.jenis_formasi !== "UMUM") return false;
    if (item.jumlah < ESTIMASI.kuotaMinPool) return false;
    const est = estimasi.get(item.id);
    if (!est || est.estRasio == null || est.estRasioBulat == null) return false;
    // Kategori estimasi harus Longgar/Moderat (angka tampil 1 desimal < 15,0).
    return est.estRasioBulat < ESTIMASI.estimasiMaksPool && est.estRasio > 0;
  });

  const kandidat: Kandidat[] = pool
    .map((item) => {
      const est = estimasi.get(item.id) as EstimasiFormasi;
      const estRasio = est.estRasio as number;
      const komponen = komponenSkor(
        item.jumlah,
        item.jumlah_jurusan,
        estRasio,
        anchor,
      );
      const skor =
        ESTIMASI.bobotKuota * komponen.kuota +
        ESTIMASI.bobotJurusan * komponen.jurusan +
        ESTIMASI.bobotRasio * komponen.rasio;
      const kategori = kategoriKeketatan(estRasio, ambang);
      return {
        item,
        est,
        estRasio,
        estRasioBulat: est.estRasioBulat as number,
        estKategori: kategori.kode,
        estKategoriLabel: kategori.label,
        skor,
        komponen,
      };
    })
    .sort(
      (a, b) =>
        b.skor - a.skor ||
        b.item.jumlah - a.item.jumlah ||
        a.item.jumlah_jurusan - b.item.jumlah_jurusan ||
        a.estRasio - b.estRasio ||
        a.item.nama_jabatan.localeCompare(b.item.nama_jabatan, "id") ||
        a.item.id.localeCompare(b.item.id),
    );

  const hitungJabatan = new Map<string, number>();
  const hitungInstansi = new Map<string, number>();
  const terpilih: Kandidat[] = [];

  for (const row of kandidat) {
    if (terpilih.length >= ESTIMASI.jumlahRekomendasi) break;
    const kunciJabatan = `${row.item.instansi}|${row.item.nama_jabatan}`;
    if ((hitungJabatan.get(kunciJabatan) ?? 0) >= ESTIMASI.maksPerJabatan) continue;
    if ((hitungInstansi.get(row.item.instansi) ?? 0) >= ESTIMASI.maksPerInstansi) continue;
    hitungJabatan.set(kunciJabatan, (hitungJabatan.get(kunciJabatan) ?? 0) + 1);
    hitungInstansi.set(row.item.instansi, (hitungInstansi.get(row.item.instansi) ?? 0) + 1);
    terpilih.push(row);
  }

  const items: RekomendasiFormasi[] = terpilih.map((row, index) => ({
    peringkat: index + 1,
    formasi: keCardData(row.item),
    estRasio: row.estRasio,
    estRasioBulat: row.estRasioBulat,
    estKategori: row.estKategori,
    estKategoriLabel: row.estKategoriLabel,
    rasioInstansi: row.est.rasioInstansi,
    kategoriInstansiLabel: row.est.kategoriInstansiLabel,
    skor: row.skor,
    skorBulat: bulat1(row.skor),
    komponen: {
      kuota: bulat1(row.komponen.kuota),
      jurusan: bulat1(row.komponen.jurusan),
      rasio: bulat1(row.komponen.rasio),
    },
  }));

  const perInstansiMap = new Map<string, { instansi: string; singkat: string; formasi: number; kebutuhan: number }>();
  for (const item of terpilih) {
    const current = perInstansiMap.get(item.item.instansi) ?? {
      instansi: item.item.instansi,
      singkat: item.item.instansi_singkat,
      formasi: 0,
      kebutuhan: 0,
    };
    current.formasi += 1;
    current.kebutuhan += item.item.jumlah;
    perInstansiMap.set(item.item.instansi, current);
  }
  const perInstansi = [...perInstansiMap.values()].sort(
    (a, b) => b.formasi - a.formasi || b.kebutuhan - a.kebutuhan || a.instansi.localeCompare(b.instansi, "id"),
  );

  const estList = terpilih.map((row) => row.estRasioBulat);
  const kuotaList = terpilih.map((row) => row.item.jumlah);

  const ringkasan: RingkasanRekomendasi = {
    total: items.length,
    kursi: terpilih.reduce((sum, row) => sum + row.item.jumlah, 0),
    instansi: perInstansiMap.size,
    pool: kandidat.length,
    estMin: estList.length ? Math.min(...estList) : 0,
    estMaks: estList.length ? Math.max(...estList) : 0,
    kuotaMin: kuotaList.length ? Math.min(...kuotaList) : 0,
    kuotaMaks: kuotaList.length ? Math.max(...kuotaList) : 0,
    jumlah10: kuotaList.filter((q) => q >= 10).length,
    jumlah5: kuotaList.filter((q) => q >= 5).length,
    fokus10: terpilih.filter((row) => row.item.jumlah_jurusan < 10).length,
    lt20: terpilih.filter((row) => row.item.jumlah_jurusan < 20).length,
    lt30: terpilih.filter((row) => row.item.jumlah_jurusan < 30).length,
    eksklusif: terpilih.filter((row) => row.item.hanya_s1_informatika).length,
    perInstansi,
    anchor,
    batas: {
      kuotaMin: ESTIMASI.kuotaMinPool,
      estimasiMaks: ESTIMASI.estimasiMaksPool,
      maksPerJabatan: ESTIMASI.maksPerJabatan,
      maksPerInstansi: ESTIMASI.maksPerInstansi,
    },
  };

  return { items, ringkasan };
}

/** Data ringkas satu formasi untuk panel "daftar formasi" di tabel rasio instansi. */
export type FormasiInformatikaRingkas = {
  id: string;
  nama_jabatan: string;
  jenis_formasi: string;
  jenis_formasi_label: string;
  jenis_formasi_slug: string;
  lokasi_ringkas: string;
  jumlah: number;
  jumlah_jurusan: number;
  fokus_kurang_dari_10: boolean;
  hanya_s1_informatika: boolean;
  estRasioBulat: number | null;
  estKategori: string | null;
  estKategoriLabel: string | null;
};
