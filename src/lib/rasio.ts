import type {
  StatistikInstansi,
  StatistikInstansiTerhitung,
  StatistikKategori,
  StatistikPelamar,
} from "./types";

/** Pembulatan 1 desimal, dipakai agar kategori konsisten dengan angka yang ditampilkan. */
export function bulat1(value: number): number {
  return Math.round(value * 10) / 10;
}

export function hitungRasio(pembilang: number, penyebut: number): number {
  if (!(penyebut > 0) || !(pembilang >= 0)) return 0;
  return pembilang / penyebut;
}

export function hitungPersen(bagian: number, total: number): number {
  if (!(total > 0) || !(bagian >= 0)) return 0;
  return (bagian / total) * 100;
}

/**
 * Kategori keketatan dihitung dari rasio submit yang sudah dibulatkan 1 desimal,
 * supaya angka yang tampil di tabel selalu cocok dengan kategorinya.
 * Kategori ini klasifikasi situs ini, bukan kategori resmi BKN.
 */
export function kategoriKeketatan(
  rasioSubmit: number,
  ambang: StatistikKategori[],
): StatistikKategori {
  const nilai = bulat1(rasioSubmit);
  const cocok = ambang.find(
    (item) => nilai >= item.min && (item.max == null || nilai <= item.max),
  );
  return cocok ?? ambang[ambang.length - 1];
}

export function hitungStatistikInstansi(
  data: StatistikPelamar,
): StatistikInstansiTerhitung[] {
  return data.instansi.map((row) => {
    const rasioPelamar = hitungRasio(row.pelamar, row.kebutuhan);
    const rasioSubmit = hitungRasio(row.submit, row.kebutuhan);
    const kategori = kategoriKeketatan(rasioSubmit, data.kategori.ambang);
    return {
      ...row,
      rasioPelamar,
      rasioSubmit,
      persenSubmit: hitungPersen(row.submit, row.pelamar),
      kategori: kategori.kode,
      kategoriLabel: kategori.label,
    };
  });
}

export type StatistikNasional = {
  instansi: number;
  pelamar: number;
  submit: number;
  belumSubmit: number;
  kebutuhan: number;
  persenSubmit: number;
  rasioPelamar: number;
  rasioSubmit: number;
  rataRasioPelamar: number;
  rataRasioSubmit: number;
  tanpaKemenhut: {
    pelamar: number;
    kebutuhan: number;
    rasioPelamar: number;
  };
  kategoriCount: Record<string, number>;
  tertinggi: StatistikInstansiTerhitung | null;
  terendah: StatistikInstansiTerhitung | null;
  pelamarTerbanyak: StatistikInstansiTerhitung | null;
  kebutuhanTerbesar: StatistikInstansiTerhitung | null;
};

export function hitungStatistikNasional(
  rows: StatistikInstansiTerhitung[],
): StatistikNasional {
  const pelamar = rows.reduce((sum, row) => sum + row.pelamar, 0);
  const submit = rows.reduce((sum, row) => sum + row.submit, 0);
  const kebutuhan = rows.reduce((sum, row) => sum + row.kebutuhan, 0);

  const kategoriCount: Record<string, number> = {};
  for (const row of rows) {
    kategoriCount[row.kategori] = (kategoriCount[row.kategori] ?? 0) + 1;
  }

  const sortedByRasioSubmit = [...rows].sort(
    (a, b) => b.rasioSubmit - a.rasioSubmit,
  );

  const tanpaKemenhutRows = rows.filter(
    (row) => row.singkat !== "Kemenhut",
  );
  const pelamarTanpaKemenhut = tanpaKemenhutRows.reduce(
    (sum, row) => sum + row.pelamar,
    0,
  );
  const kebutuhanTanpaKemenhut = tanpaKemenhutRows.reduce(
    (sum, row) => sum + row.kebutuhan,
    0,
  );

  return {
    instansi: rows.length,
    pelamar,
    submit,
    belumSubmit: pelamar - submit,
    kebutuhan,
    persenSubmit: hitungPersen(submit, pelamar),
    rasioPelamar: hitungRasio(pelamar, kebutuhan),
    rasioSubmit: hitungRasio(submit, kebutuhan),
    rataRasioPelamar:
      rows.length > 0
        ? rows.reduce((sum, row) => sum + row.rasioPelamar, 0) / rows.length
        : 0,
    rataRasioSubmit:
      rows.length > 0
        ? rows.reduce((sum, row) => sum + row.rasioSubmit, 0) / rows.length
        : 0,
    tanpaKemenhut: {
      pelamar: pelamarTanpaKemenhut,
      kebutuhan: kebutuhanTanpaKemenhut,
      rasioPelamar: hitungRasio(pelamarTanpaKemenhut, kebutuhanTanpaKemenhut),
    },
    kategoriCount,
    tertinggi: sortedByRasioSubmit[0] ?? null,
    terendah: sortedByRasioSubmit[sortedByRasioSubmit.length - 1] ?? null,
    pelamarTerbanyak:
      [...rows].sort((a, b) => b.pelamar - a.pelamar)[0] ?? null,
    kebutuhanTerbesar:
      [...rows].sort((a, b) => b.kebutuhan - a.kebutuhan)[0] ?? null,
  };
}

/** Data S-1 Informatika per instansi, untuk ditautkan ke tabel rasio. */
export type IrisanInformatika = {
  formasi: number;
  kebutuhan: number;
  fokus: number;
};

export type StatistikInstansiLengkap = StatistikInstansiTerhitung & {
  informatika: IrisanInformatika | null;
};

export function gabungIrisanInformatika(
  rows: StatistikInstansiTerhitung[],
  irisan: Map<string, IrisanInformatika>,
): StatistikInstansiLengkap[] {
  return rows.map((row) => ({
    ...row,
    informatika: irisan.get(row.nama) ?? null,
  }));
}

export type { StatistikInstansi };