#!/usr/bin/env node
/**
 * Verifikasi integritas dataset CPNS 2026 — S-1 Informatika.
 *
 * Menjalankan assertion terhadap:
 *  - data/cpns-2026-s1-informatika.json (dataset website)
 *  - data/raw/formasi-cpns-2026-s1-informatika.json (snapshot asli API)
 *
 * Jalankan: npm run verify:data
 * Exit code 0 jika semua assertion lolos, 1 jika ada yang gagal.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DATA_PATH = path.join(ROOT, "data", "cpns-2026-s1-informatika.json");
const RAW_PATH = path.join(
  ROOT,
  "data",
  "raw",
  "formasi-cpns-2026-s1-informatika.json",
);
const TOKEN = "S-1 INFORMATIKA";

let passed = 0;
const failures = [];

function check(name, condition, detail = "") {
  if (condition) {
    passed += 1;
    console.log(`  \u2713 ${name}`);
  } else {
    failures.push(detail ? `${name} — ${detail}` : name);
    console.log(`  \u2717 ${name}${detail ? ` — ${detail}` : ""}`);
  }
}

function section(title) {
  console.log(`\n${title}`);
}

function uniqueTokens(raw) {
  return [
    ...new Set(
      String(raw ?? "")
        .split("|")
        .map((token) => token.trim())
        .filter(Boolean),
    ),
  ];
}

if (!fs.existsSync(DATA_PATH)) {
  console.error(`Dataset tidak ditemukan: ${DATA_PATH}`);
  process.exit(1);
}

const dataset = JSON.parse(fs.readFileSync(DATA_PATH, "utf8"));
const raw = fs.existsSync(RAW_PATH)
  ? JSON.parse(fs.readFileSync(RAW_PATH, "utf8"))
  : null;
const { meta, formasi } = dataset;

/* ------------------------------------------------------------------ */
section("1. Struktur & metadata");
/* ------------------------------------------------------------------ */
check("schema_version = 1", meta?.schema_version === 1);
check("judul tersedia", typeof meta?.judul === "string" && meta.judul.length > 0);
check("event.id sesuai target SSCASN Nasional 2026", meta?.event?.id === "01a1f6d0-b9de-7098-8ffc-ea929f5ad285");
check("event.nama = Seleksi CASN Nasional 2026", meta?.event?.nama === "Seleksi CASN Nasional 2026");
check("kriteria.jenis_pengadaan = CPNS", meta?.kriteria?.jenis_pengadaan === "CPNS");
check("kriteria.pendidikan = S-1 INFORMATIKA", meta?.kriteria?.pendidikan === TOKEN);
check("kriteria.fokus_maks_jurusan = 9", meta?.kriteria?.fokus_maks_jurusan === 9);
check("waktu pengambilan valid", !Number.isNaN(Date.parse(meta?.diambil_pada ?? "")));
check("formasi berupa array", Array.isArray(formasi));

/* ------------------------------------------------------------------ */
section("2. Angka kunci (data formasi snapshot 19 Des 2026)");
/* ------------------------------------------------------------------ */
const totalKebutuhan = formasi.reduce((sum, item) => sum + item.jumlah, 0);
const instansiSet = new Set(formasi.map((item) => item.instansi));
const fokus = formasi.filter((item) => item.fokus_kurang_dari_10);
const eksklusif = formasi.filter((item) => item.hanya_s1_informatika);
const kebutuhanFokus = fokus.reduce((sum, item) => sum + item.jumlah, 0);
const instansiFokus = new Set(fokus.map((item) => item.instansi));

check("total formasi = 526", formasi.length === 526, `dapat ${formasi.length}`);
check("total kebutuhan = 2.381", totalKebutuhan === 2381, `dapat ${totalKebutuhan}`);
check("total instansi = 14", instansiSet.size === 14, `dapat ${instansiSet.size}`);
check("total jenis formasi = 4", new Set(formasi.map((item) => item.jenis_formasi)).size === 4);
check("formasi fokus < 10 jurusan = 54", fokus.length === 54, `dapat ${fokus.length}`);
check("kebutuhan formasi fokus = 826", kebutuhanFokus === 826, `dapat ${kebutuhanFokus}`);
check("instansi dengan formasi fokus = 9", instansiFokus.size === 9, `dapat ${instansiFokus.size}`);
check("formasi eksklusif hanya S-1 Informatika = 2", eksklusif.length === 2, `dapat ${eksklusif.length}`);
check(
  "meta.ringkasan konsisten dengan isi data",
  meta?.ringkasan?.total_formasi_s1_informatika === formasi.length &&
    meta?.ringkasan?.total_kebutuhan_s1_informatika === totalKebutuhan &&
    meta?.ringkasan?.jumlah_instansi === instansiSet.size &&
    meta?.ringkasan?.jumlah_jenis_formasi === new Set(formasi.map((item) => item.jenis_formasi)).size &&
    meta?.ringkasan?.total_formasi_fokus === fokus.length &&
    meta?.ringkasan?.total_kebutuhan_fokus === kebutuhanFokus &&
    meta?.ringkasan?.jumlah_instansi_fokus === instansiFokus.size &&
    meta?.ringkasan?.total_formasi_eksklusif === eksklusif.length,
);

/* ------------------------------------------------------------------ */
section("3. Integritas per record");
/* ------------------------------------------------------------------ */
const ids = new Set();
const duplicateIds = [];
const missingS1 = [];
const badJurusan = [];
const badFokus = [];
const badEksklusif = [];
const badEksklusifFlag = [];
const missingFields = [];
const emptyPersyaratan = [];
const badGaji = [];
const badUsia = [];
const badLokasi = [];
const badCount = [];

for (const item of formasi) {
  if (ids.has(item.id)) duplicateIds.push(item.id);
  ids.add(item.id);

  const tokens = uniqueTokens(item.pendidikan_raw ?? (item.pendidikan ?? []).join("|"));
  if (!item.s1_informatika || !item.pendidikan?.includes(TOKEN)) missingS1.push(item.id);
  if (item.jumlah_jurusan !== item.pendidikan?.length || item.jumlah_jurusan !== tokens.length || item.jumlah_jurusan < 1) {
    badJurusan.push(`${item.id}: jumlah_jurusan=${item.jumlah_jurusan}, panjang=${item.pendidikan?.length}, unik=${tokens.length}`);
  }
  if (item.fokus_kurang_dari_10 !== (item.jumlah_jurusan >= 1 && item.jumlah_jurusan <= 9)) badFokus.push(item.id);
  const isExclusive = item.pendidikan?.length === 1 && item.pendidikan[0] === TOKEN;
  if (item.hanya_s1_informatika !== isExclusive) badEksklusifFlag.push(item.id);
  if (item.hanya_s1_informatika && !item.fokus_kurang_dari_10) badEksklusif.push(item.id);

  for (const field of [
    "id",
    "instansi",
    "instansi_singkat",
    "jenis_formasi",
    "jenis_formasi_label",
    "jenis_formasi_slug",
    "jabatan_kode",
    "nama_jabatan",
    "group_pendidikan",
    "lokasi_ringkas",
    "lokasi_formasi_resmi",
  ]) {
    if (typeof item[field] !== "string" || item[field].trim() === "") {
      missingFields.push(`${item.id}: ${field}`);
    }
  }
  if (!Array.isArray(item.persyaratan) || item.persyaratan.length === 0) emptyPersyaratan.push(item.id);
  if (!(item.penghasilan_min > 0) || !(item.penghasilan_max > 0) || item.penghasilan_min > item.penghasilan_max) {
    badGaji.push(item.id);
  }
  if (!(item.usia_min >= 18) || !(item.usia_max > item.usia_min)) badUsia.push(item.id);
  if (!Array.isArray(item.lokasi_path) || item.lokasi_path.length === 0 || item.lokasi_path.some((part) => part.trim() === "")) {
    badLokasi.push(item.id);
  }
  if (!Number.isInteger(item.jumlah) || item.jumlah < 1) badCount.push(item.id);
}

check("tidak ada ID duplikat", duplicateIds.length === 0, duplicateIds.slice(0, 3).join(", "));
check("semua record punya token tepat 'S-1 INFORMATIKA'", missingS1.length === 0, missingS1.slice(0, 3).join(", "));
check("jumlah_jurusan konsisten dengan banyak token unik", badJurusan.length === 0, badJurusan.slice(0, 3).join("; "));
check("flag fokus konsisten (1–9 jurusan)", badFokus.length === 0, badFokus.slice(0, 3).join(", "));
check("flag eksklusif konsisten (hanya token S-1 INFORMATIKA)", badEksklusifFlag.length === 0, badEksklusifFlag.slice(0, 3).join(", "));
check("semua eksklusif termasuk fokus", badEksklusif.length === 0, badEksklusif.slice(0, 3).join(", "));
check("field wajib terisi", missingFields.length === 0, missingFields.slice(0, 3).join("; "));
check("semua record punya minimal 1 persyaratan", emptyPersyaratan.length === 0, emptyPersyaratan.slice(0, 3).join(", "));
check("rentang penghasilan valid", badGaji.length === 0, badGaji.slice(0, 3).join(", "));
check("rentang usia valid", badUsia.length === 0, badUsia.slice(0, 3).join(", "));
check("lokasi_path terisi dan bersih", badLokasi.length === 0, badLokasi.slice(0, 3).join(", "));
check("jumlah kebutuhan adalah bilangan bulat >= 1", badCount.length === 0, badCount.slice(0, 3).join(", "));

/* ------------------------------------------------------------------ */
section("4. Distribusi & irisan");
/* ------------------------------------------------------------------ */
const bucket = Array.from({ length: 9 }, () => 0);
for (const item of fokus) bucket[item.jumlah_jurusan - 1] += 1;
const expectedBucket = [2, 6, 6, 7, 3, 6, 4, 10, 10];
check(
  "distribusi jumlah jurusan 1–9 = [2, 6, 6, 7, 3, 6, 4, 10, 10]",
  bucket.every((value, index) => value === expectedBucket[index]),
  `dapat [${bucket.join(", ")}]`,
);

const jenisFokus = {};
for (const item of fokus) jenisFokus[item.jenis_formasi] = (jenisFokus[item.jenis_formasi] ?? 0) + 1;
check(
  "komposisi jenis formasi fokus = UMUM 52, LULUSAN TERBAIK 1, PENYANDANG DISABILITAS 1",
  jenisFokus.UMUM === 52 && jenisFokus["LULUSAN TERBAIK"] === 1 && jenisFokus["PENYANDANG DISABILITAS"] === 1 && Object.keys(jenisFokus).length === 3,
  JSON.stringify(jenisFokus),
);

const eksklusifIds = eksklusif.map((item) => item.id).sort();
const expectedEksklusif = [
  "Penata Kelola Sistem dan Teknologi Informasi",
  "Penelaah Teknis Intelijen",
];
check(
  "dua formasi eksklusif sesuai daftar resmi",
  eksklusif.length === 2 &&
    eksklusifIds.length === 2 &&
    eksklusif.every((item) => expectedEksklusif.includes(item.nama_jabatan)) &&
    eksklusif.some((item) => item.instansi_singkat === "BIN") &&
    eksklusif.some((item) => item.instansi_singkat === "Kemendikdasmen"),
  eksklusif.map((item) => `${item.instansi_singkat}: ${item.nama_jabatan}`).join("; "),
);

const perInstansi = {};
for (const item of formasi) {
  perInstansi[item.instansi_singkat] ??= { formasi: 0, kebutuhan: 0 };
  perInstansi[item.instansi_singkat].formasi += 1;
  perInstansi[item.instansi_singkat].kebutuhan += item.jumlah;
}
check("Kementerian Kehutanan = 260 formasi / 350 kebutuhan", perInstansi.Kemenhut?.formasi === 260 && perInstansi.Kemenhut?.kebutuhan === 350);
check("BGN = 85 formasi / 116 kebutuhan", perInstansi.BGN?.formasi === 85 && perInstansi.BGN?.kebutuhan === 116);
check("BPS = 71 formasi / 283 kebutuhan", perInstansi.BPS?.formasi === 71 && perInstansi.BPS?.kebutuhan === 283);
check("Kemendiktisaintek = 43 formasi / 120 kebutuhan", perInstansi.Kemendiktisaintek?.formasi === 43 && perInstansi.Kemendiktisaintek?.kebutuhan === 120);
check("KKP = 24 formasi / 24 kebutuhan", perInstansi.KKP?.formasi === 24 && perInstansi.KKP?.kebutuhan === 24);
check("Kemendikdasmen = 14 formasi / 22 kebutuhan", perInstansi.Kemendikdasmen?.formasi === 14 && perInstansi.Kemendikdasmen?.kebutuhan === 22);
check("Kemenimipas = 10 formasi / 49 kebutuhan", perInstansi.Kemenimipas?.formasi === 10 && perInstansi.Kemenimipas?.kebutuhan === 49);
check("BIN = 5 formasi / 5 kebutuhan", perInstansi.BIN?.formasi === 5 && perInstansi.BIN?.kebutuhan === 5);
check("Kemenkum = 5 formasi / 200 kebutuhan", perInstansi.Kemenkum?.formasi === 5 && perInstansi.Kemenkum?.kebutuhan === 200);
check("Kejaksaan RI = 3 formasi / 260 kebutuhan", perInstansi["Kejaksaan RI"]?.formasi === 3 && perInstansi["Kejaksaan RI"]?.kebutuhan === 260);
check("Kementan = 2 formasi / 5 kebutuhan", perInstansi.Kementan?.formasi === 2 && perInstansi.Kementan?.kebutuhan === 5);
check("MA RI = 2 formasi / 716 kebutuhan", perInstansi["MA RI"]?.formasi === 2 && perInstansi["MA RI"]?.kebutuhan === 716);
check("BPKP = 1 formasi / 225 kebutuhan", perInstansi.BPKP?.formasi === 1 && perInstansi.BPKP?.kebutuhan === 225);
check("Kemenham = 1 formasi / 6 kebutuhan", perInstansi.Kemenham?.formasi === 1 && perInstansi.Kemenham?.kebutuhan === 6);

const disabilitas = formasi.filter((item) => item.jenis_formasi === "PENYANDANG DISABILITAS");
check(
  "58 formasi disabilitas memiliki 2 persyaratan tambahan resmi",
  disabilitas.length === 58 && disabilitas.every((item) => item.persyaratan.filter((p) => p.tambahan).length === 2),
  `${disabilitas.length} formasi`,
);

/* ------------------------------------------------------------------ */
section("5. Snapshot asli (raw)");
/* ------------------------------------------------------------------ */
if (!raw) {
  check("snapshot raw tersedia", false, RAW_PATH);
} else {
  check("snapshot raw berisi 526 record", Array.isArray(raw.formasi) && raw.formasi.length === 526, `dapat ${raw.formasi?.length}`);
  check("total_cocok_s1_informatika = 526", raw.total_cocok_s1_informatika === 526);
  check("total CPNS Nasional 2026 = 28.683", raw.total_cpns_nasional === 28683, `dapat ${raw.total_cpns_nasional}`);

  // Setiap record raw harus cocok exact token, dan seluruh record exact-token di raw harus ada di dataset.
  const rawMatches = raw.formasi.filter((item) =>
    String(item.nama_pendidikan ?? "")
      .split("|")
      .map((token) => token.trim())
      .includes(TOKEN),
  );
  check("semua record raw cocok exact token 'S-1 INFORMATIKA'", rawMatches.length === raw.formasi.length, `${rawMatches.length}/${raw.formasi.length}`);

  const rawIds = new Set(raw.formasi.map((item) => item.formasi_id ?? item.id));
  const missingFromDataset = [...rawIds].filter((id) => !ids.has(id));
  check("semua ID raw ada di dataset", missingFromDataset.length === 0, missingFromDataset.slice(0, 3).join(", "));

  // Tidak boleh ada record non-CPNS atau di luar token.
  const nonCpns = raw.formasi.filter((item) => item.jenis_pengadaan !== "CPNS");
  check("semua record raw berjenis pengadaan CPNS", nonCpns.length === 0, `${nonCpns.length} record`);

  // Cek tidak ada token yang mirip tapi salah (mis. TEKNIK INFORMATIKA) dianggap pengganti S-1 INFORMATIKA.
  const pendidikanSet = new Set(formasi.flatMap((item) => item.pendidikan));
  check("token 'S-1 INFORMATIKA' ada di dataset", pendidikanSet.has(TOKEN));
  check(
    "token mirip tidak dianggap S-1 INFORMATIKA",
    !formasi.some((item) => item.pendidikan.includes("S-1 TEKNIK INFORMATIKA") && item.pendidikan.length === 1),
  );
}

/* ------------------------------------------------------------------ */
section("6. Statistik pelamar CPNS 2026 per instansi");
/* ------------------------------------------------------------------ */
const STATISTIK_PATH = path.join(ROOT, "data", "statistik-pelamar-cpns-2026.json");
if (!fs.existsSync(STATISTIK_PATH)) {
  check("berkas statistik pelamar tersedia", false, STATISTIK_PATH);
} else {
  const stat = JSON.parse(fs.readFileSync(STATISTIK_PATH, "utf8"));
  const rows = Array.isArray(stat.instansi) ? stat.instansi : [];
  const riwayat = Array.isArray(stat.riwayat) ? stat.riwayat : [];

  check("schema_version statistik = 1", stat.schema_version === 1);
  check("jumlah instansi = 23", rows.length === 23, `dapat ${rows.length}`);
  check(
    "waktu snapshot = 24 Des 2026 13.15 WIB",
    stat.snapshot?.waktu === "2026-12-24T13:15:00+07:00",
    stat.snapshot?.waktu,
  );
  check(
    "jadwal pendaftaran diperpanjang ke 27 Des 2026 23.59 WIB",
    stat.jadwal?.pendaftaran_tutup === "2026-12-27T23:59:00+07:00" &&
      /9002\/B-KS\.04\.01\/SD\/K\/2026/.test(stat.jadwal?.catatan ?? ""),
    stat.jadwal?.pendaftaran_tutup,
  );
  check("sumber menyebut kanal resmi BKN", /bkngoidofficial/.test(stat.sumber?.url_kanal ?? ""));

  const sumPelamar = rows.reduce((sum, row) => sum + row.pelamar, 0);
  const sumSubmit = rows.reduce((sum, row) => sum + row.submit, 0);
  const sumKebutuhan = rows.reduce((sum, row) => sum + row.kebutuhan, 0);
  check("total pelamar = 3.523.588", sumPelamar === 3523588, `dapat ${sumPelamar}`);
  check("total submit = 3.064.348", sumSubmit === 3064348, `dapat ${sumSubmit}`);
  check("total kebutuhan = 142.954", sumKebutuhan === 142954, `dapat ${sumKebutuhan}`);
  check(
    "ringkasan berkas cocok dengan jumlah baris",
    stat.ringkasan?.instansi === rows.length &&
      stat.ringkasan?.pelamar === sumPelamar &&
      stat.ringkasan?.submit === sumSubmit &&
      stat.ringkasan?.kebutuhan === sumKebutuhan,
  );

  const singkatUnik = new Set(rows.map((row) => row.singkat));
  const namaUnik = new Set(rows.map((row) => row.nama));
  check("singkatan instansi unik", singkatUnik.size === rows.length);
  check("nama instansi unik", namaUnik.size === rows.length);
  check(
    "semua angka pelamar, submit, kebutuhan bilangan bulat positif",
    rows.every(
      (row) =>
        Number.isInteger(row.pelamar) &&
        Number.isInteger(row.submit) &&
        Number.isInteger(row.kebutuhan) &&
        row.pelamar > 0 &&
        row.submit >= 0 &&
        row.kebutuhan > 0,
    ),
  );
  check(
    "submit tidak melebihi pelamar di setiap instansi",
    rows.every((row) => row.submit <= row.pelamar),
    rows
      .filter((row) => row.submit > row.pelamar)
      .map((row) => row.singkat)
      .join(", "),
  );

  // Instansi di dataset S-1 Informatika harus semuanya ada di statistik pelamar.
  check(
    "instansi di dataset S-1 Informatika semuanya ada di statistik pelamar",
    [...new Set(formasi.map((item) => item.instansi))].every((nama) =>
      rows.some((row) => row.nama === nama),
    ),
  );

  // Rasio & kategori dihitung ulang di sini, harus cocok dengan angka yang ditampilkan.
  const ambang = stat.kategori?.ambang ?? [];
  const hitungKategori = (rasio) => {
    const nilai = Math.round(rasio * 10) / 10;
    const cocok = ambang.find(
      (item) => nilai >= item.min && (item.max == null || nilai <= item.max),
    );
    return cocok?.kode ?? null;
  };
  check(
    "ambang kategori lengkap 4 tingkat (longgar/moderat/ketat/sangat-ketat)",
    ambang.length === 4 &&
      ambang[0].kode === "longgar" &&
      ambang[3].kode === "sangat-ketat" &&
      ambang[3].max === null,
  );
  check(
    "setiap instansi masuk tepat satu kategori berdasarkan rasio submit 1 desimal",
    rows.every((row) => hitungKategori(row.submit / row.kebutuhan) != null),
  );
  const jumlahKategori = {};
  for (const row of rows) {
    const kode = hitungKategori(row.submit / row.kebutuhan);
    jumlahKategori[kode] = (jumlahKategori[kode] ?? 0) + 1;
  }
  check(
    "sebaran kategori = longgar 0, moderat 5, ketat 3, sangat ketat 15",
    (jumlahKategori.longgar ?? 0) === 0 &&
      jumlahKategori.moderat === 5 &&
      jumlahKategori.ketat === 3 &&
      jumlahKategori["sangat-ketat"] === 15,
    JSON.stringify(jumlahKategori),
  );

  // Cek beberapa angka yang dikutip langsung dari infografis BKN.
  const cari = (singkat) => rows.find((row) => row.singkat === singkat);
  check("Kemenhut = 565.489 pelamar / 485.746 submit / 70.000 kursi", cari("Kemenhut")?.pelamar === 565489 && cari("Kemenhut")?.submit === 485746 && cari("Kemenhut")?.kebutuhan === 70000);
  check("Kemenkum = 322.722 pelamar / 286.242 submit / 1.297 kursi", cari("Kemenkum")?.pelamar === 322722 && cari("Kemenkum")?.submit === 286242 && cari("Kemenkum")?.kebutuhan === 1297);
  check("BGN = 146.470 pelamar / 125.277 submit / 1.618 kursi", cari("BGN")?.pelamar === 146470 && cari("BGN")?.submit === 125277 && cari("BGN")?.kebutuhan === 1618);
  check("BIN = 10.066 pelamar / 5.563 submit / 300 kursi", cari("BIN")?.pelamar === 10066 && cari("BIN")?.submit === 5563 && cari("BIN")?.kebutuhan === 300);
  check("MA RI = 116.385 pelamar / 94.542 submit / 4.430 kursi", cari("MA RI")?.pelamar === 116385 && cari("MA RI")?.submit === 94542 && cari("MA RI")?.kebutuhan === 4430);
  check(
    "rasio resmi MA RI 24 Des = 21,3 submit/kursi dan 26,3 pelamar/kursi",
    Math.round((cari("MA RI").submit / cari("MA RI").kebutuhan) * 10) / 10 === 21.3 &&
      Math.round((cari("MA RI").pelamar / cari("MA RI").kebutuhan) * 10) / 10 === 26.3,
  );
  check(
    "rasio submit instansi: Kemenkum 220,7 / Kemenham 198,6 / BSSN 66,0 / Kemenkes 5,8",
    Math.round((cari("Kemenkum").submit / cari("Kemenkum").kebutuhan) * 10) / 10 === 220.7 &&
      Math.round((cari("Kemenham").submit / cari("Kemenham").kebutuhan) * 10) / 10 === 198.6 &&
      Math.round((cari("BSSN").submit / cari("BSSN").kebutuhan) * 10) / 10 === 66 &&
      Math.round((cari("Kemenkes").submit / cari("Kemenkes").kebutuhan) * 10) / 10 === 5.8,
  );

  check("riwayat nasional 14 rilis (1-24 Des, tanpa 20 Des)", riwayat.length === 14, `dapat ${riwayat.length}`);
  check(
    "riwayat nasional naik monoton",
    riwayat.every(
      (row, index) =>
        index === 0 ||
        (row.pelamar >= riwayat[index - 1].pelamar && row.submit >= riwayat[index - 1].submit),
    ),
  );
  check(
    "riwayat terakhir = snapshot 24 Des 2026 13.15 WIB (3.523.588 / 3.064.348)",
    riwayat[riwayat.length - 1]?.pelamar === 3523588 &&
      riwayat[riwayat.length - 1]?.submit === 3064348 &&
      riwayat[riwayat.length - 1]?.tanggal === stat.snapshot?.waktu,
  );
  check(
    "riwayat tetap memuat rilis 19 Des 2026 (2.521.247 / 1.691.797)",
    riwayat.some((row) => row.tanggal === "2026-12-19T12:30:00+07:00" && row.pelamar === 2521247 && row.submit === 1691797),
  );
  check(
    "riwayat pertama = 1 Des 2026 (297.061 / 65.389)",
    riwayat[0]?.pelamar === 297061 && riwayat[0]?.submit === 65389,
  );
  check(
    "submit tidak melebihi pelamar di riwayat nasional",
    riwayat.every((row) => row.submit <= row.pelamar),
  );

  // Riwayat per instansi: jumlah per tanggal harus sama dengan total nasional.
  const tanggal = riwayat.map((row) => row.tanggal);
  const perTanggal = new Map(tanggal.map((t) => [t, { pelamar: 0, submit: 0, instansi: 0 }]));
  let riwayatLengkap = true;
  for (const row of rows) {
    if (!Array.isArray(row.riwayat) || row.riwayat.length === 0) {
      riwayatLengkap = false;
      continue;
    }
    const terakhir = row.riwayat[row.riwayat.length - 1];
    if (terakhir.pelamar !== row.pelamar || terakhir.submit !== row.submit) {
      riwayatLengkap = false;
    }
    for (const snap of row.riwayat) {
      const acc = perTanggal.get(snap.tanggal);
      if (!acc) {
        riwayatLengkap = false;
        continue;
      }
      acc.pelamar += snap.pelamar;
      acc.submit += snap.submit;
      acc.instansi += 1;
    }
  }
  check("setiap instansi punya riwayat dan snapshot terakhir = angka 24 Des", riwayatLengkap);
  check(
    "jumlah riwayat per instansi per tanggal = total nasional rilis tersebut",
    riwayat.every((row) => {
      const acc = perTanggal.get(row.tanggal);
      return acc && acc.pelamar === row.pelamar && acc.submit === row.submit && acc.instansi === row.instansi;
    }),
    riwayat
      .map((row) => {
        const acc = perTanggal.get(row.tanggal);
        return `${row.label}: ${acc?.pelamar}/${acc?.submit} vs ${row.pelamar}/${row.submit}`;
      })
      .join("; "),
  );
  check(
    "riwayat per instansi tidak turun (kecuali submit BSSN 4 Des yang turun dari rilis 1 Des)",
    rows.every((row) =>
      row.riwayat.every(
        (snap, index) =>
          index === 0 ||
          (snap.pelamar >= row.riwayat[index - 1].pelamar &&
            (snap.submit >= row.riwayat[index - 1].submit ||
              (row.singkat === "BSSN" && snap.tanggal === "2026-12-04T11:00:00+07:00"))),
      ),
    ),
  );
  check(
    "Kemenpora tercatat belum ada data pelamar",
    Array.isArray(stat.belum_ada_data) &&
      stat.belum_ada_data.some((item) => item.singkat === "Kemenpora") &&
      !rows.some((row) => row.singkat === "Kemenpora"),
  );
  check(
    "total formasi CPNS nasional 2026 = 154.052",
    stat.konteks?.total_formasi_cpns_nasional_2026 === 154052,
  );
}

/* ------------------------------------------------------------------ */
section("7. Tier jurusan, estimasi per formasi & 30 rekomendasi");
/* ------------------------------------------------------------------ */
{
  const stat = fs.existsSync(STATISTIK_PATH)
    ? JSON.parse(fs.readFileSync(STATISTIK_PATH, "utf8"))
    : null;

  // 7a. Tier kumulatif < 10, < 20, < 30 jurusan.
  const tier = (batas) => formasi.filter((item) => item.jumlah_jurusan >= 1 && item.jumlah_jurusan < batas);
  const lt10 = tier(10);
  const lt20 = tier(20);
  const lt30 = tier(30);
  const rekap = (rows) => ({
    formasi: rows.length,
    kebutuhan: rows.reduce((sum, item) => sum + item.jumlah, 0),
    instansi: new Set(rows.map((item) => item.instansi)).size,
  });
  const r10 = rekap(lt10);
  const r20 = rekap(lt20);
  const r30 = rekap(lt30);
  check("tier < 10 jurusan = 54 formasi / 826 kebutuhan / 9 instansi", r10.formasi === 54 && r10.kebutuhan === 826 && r10.instansi === 9, JSON.stringify(r10));
  check("tier < 20 jurusan = 328 formasi / 1.876 kebutuhan / 13 instansi", r20.formasi === 328 && r20.kebutuhan === 1876 && r20.instansi === 13, JSON.stringify(r20));
  check("tier < 30 jurusan = 332 formasi / 1.885 kebutuhan / 13 instansi", r30.formasi === 332 && r30.kebutuhan === 1885 && r30.instansi === 13, JSON.stringify(r30));
  check(
    "tier bersifat kumulatif: < 10 ⊂ < 20 ⊂ < 30 ⊂ semua",
    lt10.every((item) => item.jumlah_jurusan < 20) &&
      lt20.every((item) => item.jumlah_jurusan < 30) &&
      lt30.every((item) => item.jumlah_jurusan < 30) &&
      lt30.length < formasi.length,
  );
  check(
    "selisih < 30 dan < 20 hanya 4 formasi (20–29 jurusan)",
    lt30.length - lt20.length === 4 && formasi.filter((item) => item.jumlah_jurusan >= 20 && item.jumlah_jurusan < 30).length === 4,
  );
  check("semua formasi fokus < 10 masuk tier < 20 dan < 30", fokus.length === lt10.length && lt10.every((item) => fokus.includes(item)));

  if (stat) {
    // 7b. Hitung ulang estimasi relatif per formasi (model situs, bukan BKN).
    const rows = stat.instansi;
    const ambang = stat.kategori.ambang;
    const statByNama = new Map(rows.map((row) => [row.nama, row]));
    const bulat1 = (value) => Math.round(value * 10) / 10;
    const kategori = (rasio) => {
      const nilai = bulat1(rasio);
      return ambang.find((item) => nilai >= item.min && (item.max == null || nilai <= item.max))?.kode ?? null;
    };
    const byInstansi = new Map();
    for (const item of formasi) {
      if (!byInstansi.has(item.instansi)) byInstansi.set(item.instansi, []);
      byInstansi.get(item.instansi).push(item);
    }
    const estimasi = new Map();
    for (const [nama, list] of byInstansi) {
      const st = statByNama.get(nama);
      if (!st) continue;
      const sumM = list.reduce((sum, item) => sum + item.jumlah_jurusan, 0);
      const sumQ = list.reduce((sum, item) => sum + item.jumlah, 0);
      const rasioInstansi = st.submit / st.kebutuhan;
      const rata = sumM / sumQ;
      for (const item of list) {
        estimasi.set(item.id, {
          est: rasioInstansi * (item.jumlah_jurusan / item.jumlah) / rata,
          rasioInstansi,
        });
      }
    }
    check("estimasi tersedia untuk 526 formasi", estimasi.size === 526, `dapat ${estimasi.size}`);
    check(
      "semua estimasi positif & berkategori valid",
      [...estimasi.values()].every((row) => Number.isFinite(row.est) && row.est > 0 && kategori(row.est) != null),
    );
    const estFormasi = (pred) => formasi.find(pred);
    const ma = estFormasi((item) => item.instansi_singkat === "MA RI" && item.jumlah === 632);
    const sandiman = estFormasi((item) => item.instansi_singkat === "Kejaksaan RI" && item.nama_jabatan === "Sandiman Ahli Pertama" && item.jumlah === 226);
    const bgnPranata = estFormasi((item) => item.instansi_singkat === "BGN" && item.nama_jabatan === "Pranata Komputer Ahli Pertama" && item.jumlah === 18);
    check(
      "spot check estimasi: MA RI q=632 -> 12,1 | Sandiman q=226 -> 3,2 | BGN Pranata q=18 -> 3,3",
      bulat1(estimasi.get(ma.id).est) === 12.1 &&
        bulat1(estimasi.get(sandiman.id).est) === 3.2 &&
        bulat1(estimasi.get(bgnPranata.id).est) === 3.3,
      `${bulat1(estimasi.get(ma.id).est)} / ${bulat1(estimasi.get(sandiman.id).est)} / ${bulat1(estimasi.get(bgnPranata.id).est)}`,
    );
    const psti = formasi.find((item) => item.id === "71048d33-626f-4f08-a5a0-8adad177fdb1");
    check(
      "formasi pantau MA RI (JP4291350, 632 kursi, 6 jurusan): estimasi 12,1 : 1 kategori moderat",
      psti?.instansi_singkat === "MA RI" &&
        psti?.jabatan_kode === "JP4291350" &&
        psti?.jenis_formasi === "UMUM" &&
        psti?.jumlah === 632 &&
        psti?.jumlah_jurusan === 6 &&
        psti?.fokus_kurang_dari_10 === true &&
        bulat1(estimasi.get(psti.id).est) === 12.1 &&
        kategori(estimasi.get(psti.id).est) === "moderat",
      psti ? `${bulat1(estimasi.get(psti.id).est)} / ${kategori(estimasi.get(psti.id).est)}` : "tidak ditemukan",
    );
    check(
      "estimasi berada dalam rentang wajar 0-3.000 : 1 (tidak negatif/NaN)",
      [...estimasi.values()].every((row) => row.est < 3000),
      `maks ${Math.max(...[...estimasi.values()].map((row) => row.est)).toFixed(1)}`,
    );

    // 7c. Hitung ulang 30 rekomendasi sesuai src/lib/estimasi.ts.
    const KUOTA_MIN = 2;
    const EST_MAKS = 15;
    const MAKS_JABATAN = 5;
    const MAKS_INSTANSI = 8;
    const TARGET = 30;
    const anchor = {
      maxKuota: Math.max(...formasi.map((item) => item.jumlah)),
      minJurusan: Math.min(...formasi.map((item) => item.jumlah_jurusan)),
      maxJurusan: Math.max(...formasi.map((item) => item.jumlah_jurusan)),
      rasioMin: 0.5,
      rasioMaks: 30,
    };
    const clamp = (nilai, min, maks) => Math.min(maks, Math.max(min, nilai));
    const ln = Math.log;
    const pool = formasi.filter((item) => {
      if (item.jenis_formasi !== "UMUM" || item.jumlah < KUOTA_MIN) return false;
      const est = estimasi.get(item.id);
      return est && est.est > 0 && bulat1(est.est) < EST_MAKS;
    });
    check("pool rekomendasi = 112 formasi (UMUM, kuota >= 2, estimasi < 15 : 1)", pool.length === 112, `dapat ${pool.length}`);
    check(
      "Kemenkum (estimasi minimum > 30) tidak masuk pool",
      !pool.some((item) => item.instansi_singkat === "Kemenkum"),
    );

    const kandidat = pool
      .map((item) => {
        const { est } = estimasi.get(item.id);
        const q = item.jumlah;
        const m = item.jumlah_jurusan;
        const sKuota = (100 * ln(1 + q)) / ln(1 + anchor.maxKuota);
        const sJurusan = (100 * (ln(anchor.maxJurusan + 1) - ln(m + 1))) / (ln(anchor.maxJurusan + 1) - ln(anchor.minJurusan + 1));
        const sRasio = clamp((100 * (ln(anchor.rasioMaks) - ln(est))) / (ln(anchor.rasioMaks) - ln(anchor.rasioMin)), 0, 100);
        const skor = 0.4 * sKuota + 0.3 * sJurusan + 0.3 * sRasio;
        return { item, est, skor, sKuota, sJurusan, sRasio, kategori: kategori(est) };
      })
      .sort(
        (a, b) =>
          b.skor - a.skor ||
          b.item.jumlah - a.item.jumlah ||
          a.item.jumlah_jurusan - b.item.jumlah_jurusan ||
          a.est - b.est ||
          a.item.nama_jabatan.localeCompare(b.item.nama_jabatan, "id") ||
          a.item.id.localeCompare(b.item.id),
      );

    const hitungJabatan = new Map();
    const hitungInstansi = new Map();
    const terpilih = [];
    for (const row of kandidat) {
      if (terpilih.length >= TARGET) break;
      const kunciJabatan = `${row.item.instansi}|${row.item.nama_jabatan}`;
      if ((hitungJabatan.get(kunciJabatan) ?? 0) >= MAKS_JABATAN) continue;
      if ((hitungInstansi.get(row.item.instansi) ?? 0) >= MAKS_INSTANSI) continue;
      hitungJabatan.set(kunciJabatan, (hitungJabatan.get(kunciJabatan) ?? 0) + 1);
      hitungInstansi.set(row.item.instansi, (hitungInstansi.get(row.item.instansi) ?? 0) + 1);
      terpilih.push(row);
    }

    check("rekomendasi berisi 28 formasi (kandidat lolos batas diversitas habis sebelum target 30)", terpilih.length === 28, `dapat ${terpilih.length}`);
    check("semua formasi rekomendasi unik", new Set(terpilih.map((row) => row.item.id)).size === terpilih.length);
    check("semua rekomendasi berjenis UMUM & kuota ≥ 2", terpilih.every((row) => row.item.jenis_formasi === "UMUM" && row.item.jumlah >= 2));
    check("semua estimasi rekomendasi < 15 : 1 & berkategori Longgar/Moderat", terpilih.every((row) => bulat1(row.est) < 15 && ["longgar", "moderat"].includes(row.kategori)));
    check(
      "diversitas: maks 5 per (instansi + jabatan) dan maks 8 per instansi",
      terpilih.every((row) => (hitungJabatan.get(`${row.item.instansi}|${row.item.nama_jabatan}`) ?? 0) <= MAKS_JABATAN) &&
        terpilih.every((row) => (hitungInstansi.get(row.item.instansi) ?? 0) <= MAKS_INSTANSI),
    );
    const kursi = terpilih.reduce((sum, row) => sum + row.item.jumlah, 0);
    const jumlahInstansi = new Set(terpilih.map((row) => row.item.instansi)).size;
    check("total kursi rekomendasi = 1.033", kursi === 1033, `dapat ${kursi}`);
    check("instansi rekomendasi = 7", jumlahInstansi === 7, `dapat ${jumlahInstansi}`);
    check("kuota minimum rekomendasi = 2 & maksimum = 632", Math.min(...terpilih.map((row) => row.item.jumlah)) === 2 && Math.max(...terpilih.map((row) => row.item.jumlah)) === 632);
    check("9 rekomendasi berkuota >= 10", terpilih.filter((row) => row.item.jumlah >= 10).length === 9);
    check("11 rekomendasi masuk tier < 10 jurusan", terpilih.filter((row) => row.item.jumlah_jurusan < 10).length === 11);
    check("18 rekomendasi masuk tier < 20 jurusan", terpilih.filter((row) => row.item.jumlah_jurusan < 20).length === 18);
    check("19 rekomendasi masuk tier < 30 jurusan", terpilih.filter((row) => row.item.jumlah_jurusan < 30).length === 19);
    const sebaran = {};
    for (const row of terpilih) sebaran[row.item.instansi_singkat] = (sebaran[row.item.instansi_singkat] ?? 0) + 1;
    check(
      "sebaran instansi: Kemendiktisaintek 8 | Kemenhut 8 | BGN 4 | BPS 5 | Kemendikdasmen 1 | MA RI 1 | Kejaksaan RI 1",
      sebaran.Kemendiktisaintek === 8 &&
        sebaran.Kemenhut === 8 &&
        sebaran.BGN === 4 &&
        sebaran.BPS === 5 &&
        sebaran.Kemendikdasmen === 1 &&
        sebaran["MA RI"] === 1 &&
        sebaran["Kejaksaan RI"] === 1 &&
        Object.keys(sebaran).length === 7,
      JSON.stringify(sebaran),
    );
    check(
      "urutan skor menurun (sebelum batas diversitas, 30 terpilih mengikuti urutan kandidat)",
      terpilih.every((row, index) => index === 0 || terpilih[index - 1].skor >= row.skor - 1e-9),
    );

    const top5 = terpilih.slice(0, 5).map((row) => `${row.item.instansi_singkat} | ${row.item.nama_jabatan} | q=${row.item.jumlah} | m=${row.item.jumlah_jurusan} | est=${bulat1(row.est)} | skor=${bulat1(row.skor)}`);
    check(
      "5 besar sesuai simulasi final (MA RI, Kemendiktisaintek, Kejaksaan, Kemendiktisaintek, BGN)",
      terpilih[0]?.item.instansi_singkat === "MA RI" &&
        terpilih[0]?.item.nama_jabatan === "Penata Kelola Sistem dan Teknologi Informasi" &&
        terpilih[0]?.item.jumlah === 632 &&
        bulat1(terpilih[0].skor) === 66.6 &&
        terpilih[1]?.item.instansi_singkat === "Kemendiktisaintek" &&
        terpilih[1]?.item.nama_jabatan === "Analis Kerja Sama Ahli Pertama" &&
        bulat1(terpilih[1].skor) === 66.1 &&
        terpilih[2]?.item.instansi_singkat === "Kejaksaan RI" &&
        terpilih[2]?.item.nama_jabatan === "Sandiman Ahli Pertama" &&
        terpilih[2]?.item.jumlah === 226 &&
        bulat1(terpilih[2].skor) === 64.5 &&
        terpilih[3]?.item.instansi_singkat === "Kemendiktisaintek" &&
        terpilih[3]?.item.nama_jabatan === "Pranata Komputer Ahli Pertama" &&
        terpilih[3]?.item.lokasi_ringkas.includes("Mulawarman") &&
        bulat1(terpilih[3].skor) === 64.3 &&
        terpilih[4]?.item.instansi_singkat === "BGN" &&
        terpilih[4]?.item.nama_jabatan === "Pranata Komputer Ahli Pertama" &&
        bulat1(terpilih[4].skor) === 51.6,
      top5.join(" || "),
    );
    check(
      "komponen skor berada di rentang 0–100 dan skor total = 0,4K + 0,3J + 0,3R",
      kandidat.every(
        (row) =>
          row.sKuota >= 0 && row.sKuota <= 100 &&
          row.sJurusan >= 0 && row.sJurusan <= 100 &&
          row.sRasio >= 0 && row.sRasio <= 100 &&
          Math.abs(row.skor - (0.4 * row.sKuota + 0.3 * row.sJurusan + 0.3 * row.sRasio)) < 1e-9,
      ),
    );
  }

  // 7d. Snapshot data harus terbaru (diambil 19 Des 2026 atau setelahnya).
  check(
    "data formasi diambil 19 Des 2026 atau setelahnya",
    Date.parse(meta?.diambil_pada ?? "") >= Date.parse("2026-12-19T00:00:00+07:00"),
    meta?.diambil_pada,
  );
}

/* ------------------------------------------------------------------ */
console.log(`\n${"-".repeat(56)}`);
if (failures.length === 0) {
  console.log(`SEMUA LOLOS — ${passed} assertion berhasil.`);
  console.log(
    `Ringkasan: ${formasi.length} formasi · ${totalKebutuhan} kebutuhan · ${instansiSet.size} instansi · ${fokus.length} fokus · ${eksklusif.length} eksklusif · tier < 20: ${formasi.filter((item) => item.jumlah_jurusan < 20).length} · tier < 30: ${formasi.filter((item) => item.jumlah_jurusan < 30).length}.`,
  );
  process.exit(0);
} else {
  console.error(`GAGAL — ${failures.length} dari ${passed + failures.length} assertion tidak lolos:`);
  for (const failure of failures) console.error(`  - ${failure}`);
  process.exit(1);
}
