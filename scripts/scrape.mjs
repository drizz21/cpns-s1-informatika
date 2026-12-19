#!/usr/bin/env node
/**
 * Scraper data resmi CPNS 2026 untuk jurusan S-1 INFORMATIKA.
 *
 * Sumber:
 *   - Daftar event : https://api-rekrutmen.bkn.go.id/portal/api/event
 *   - Daftar formasi: https://api-rekrutmen.bkn.go.id/portal/api/spf/{event_id}
 *
 * Kedua endpoint adalah endpoint publik yang dipakai halaman resmi
 * https://sscasn.bkn.go.id/daftar-formasi.
 *
 * Output:
 *   - data/cpns-2026-s1-informatika.json      (data ter-normalisasi untuk website)
 *   - data/raw/formasi-cpns-2026-s1-informatika.json (snapshot record asli yang cocok)
 */

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

export const EVENT_API = "https://api-rekrutmen.bkn.go.id/portal/api/event";
export const SPF_API = "https://api-rekrutmen.bkn.go.id/portal/api/spf";
export const PORTAL_URL = "https://sscasn.bkn.go.id/daftar-formasi";

export const TARGET_EVENT_PATTERN = /Nasional 2026/i;
export const TARGET_PENGADAAN = "CPNS";
export const TARGET_PENDIDIKAN = "S-1 INFORMATIKA";
export const FOKUS_MAKS_JURUSAN = 9; // "kurang dari 10 jurusan" berarti 1-9

export const INSTANSI_SINGKAT = {
  "Badan Gizi Nasional": "BGN",
  "Badan Intelijen Negara": "BIN",
  "Badan Pengawasan Keuangan dan Pembangunan": "BPKP",
  "Badan Pusat Statistik": "BPS",
  "Kejaksaan Republik Indonesia": "Kejaksaan RI",
  "Kementerian Hak Asasi Manusia": "Kemenham",
  "Kementerian Hukum": "Kemenkum",
  "Kementerian Imigrasi dan Pemasyarakatan": "Kemenimipas",
  "Kementerian Kehutanan": "Kemenhut",
  "Kementerian Kelautan dan Perikanan": "KKP",
  "Kementerian Pendidikan Dasar dan Menengah": "Kemendikdasmen",
  "Kementerian Pendidikan Tinggi, Sains, dan Teknologi": "Kemendiktisaintek",
  "Kementerian Pertanian": "Kementan",
  "Mahkamah Agung RI": "MA RI",
};

const JENIS_FORMASI_LABEL = {
  UMUM: "Umum",
  "PENYANDANG DISABILITAS": "Penyandang Disabilitas",
  "PUTRA/PUTRI PAPUA": "Putra/Putri Papua",
  "LULUSAN TERBAIK": "Lulusan Terbaik",
};

const KATA_KECIL = new Set([
  "dan",
  "atau",
  "di",
  "ke",
  "dari",
  "untuk",
  "pada",
  "yang",
  "dalam",
  "oleh",
  "dengan",
  "serta",
  "bagi",
  "sebagai",
  "terhadap",
]);

const ROMAWI = /^(i|ii|iii|iv|v|vi|vii|viii|ix|x|xi|xii)$/i;

export function collapse(value) {
  return String(value ?? "").replace(/\s+/g, " ").trim();
}

export function upper(value) {
  return collapse(value).toUpperCase();
}

/** Title case untuk nama jabatan; kata sambung tetap huruf kecil. */
export function titleCase(value) {
  return collapse(value)
    .toLowerCase()
    .split(" ")
    .map((word, index) => {
      if (!word) return word;
      if (index > 0 && KATA_KECIL.has(word)) return word;
      if (ROMAWI.test(word)) return word.toUpperCase();
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");
}

/** Ubah teks persyaratan resmi (kadang berisi <b>) menjadi teks biasa. */
export function htmlToText(value) {
  const br = String(value ?? "")
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<\/(p|li|div)>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#0*39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">");
  return collapse(br);
}

export function jenisFormasiLabel(value) {
  const key = upper(value);
  return JENIS_FORMASI_LABEL[key] ?? titleCase(key);
}

export function jenisFormasiSlug(value) {
  return upper(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Pisahkan kualifikasi pendidikan berdasarkan "|" dan deduplikasi. */
export function splitPendidikan(value) {
  const tokens = String(value ?? "")
    .split("|")
    .map((token) => upper(token))
    .filter(Boolean);
  return [...new Set(tokens)];
}

/**
 * Bersihkan path lokasi resmi:
 * - rapikan spasi,
 * - buang segmen kosong,
 * - buang kode angka murni (mis. "6460" pada data Kemendiktisaintek).
 */
export function cleanLokasiParts(value) {
  return String(value ?? "")
    .split("|")
    .map((part) => collapse(part))
    .filter((part) => part.length > 0 && !/^\d+$/.test(part));
}

/** Pilih satu unit penempatan yang paling informatif untuk kartu. */
export function pilihLokasiRingkas(instansi, parts) {
  let rest = [...parts];

  if (rest.length > 1 && rest[0].toLowerCase() === instansi.toLowerCase()) {
    rest = rest.slice(1);
  }
  if (rest.length === 0) return instansi;

  if (rest.length === 1) return rest[0];

  const first = rest[0];
  if (
    /^(Universitas|Politeknik|Akademi Komunitas|SMA|Lembaga Layanan Pendidikan Tinggi)\b/i.test(
      first,
    )
  ) {
    return first;
  }
  if (/^Sekretariat\b/i.test(first)) {
    return rest[rest.length - 1];
  }
  if (rest.length >= 3) {
    return rest[1];
  }
  return first;
}

export function instansiSingkat(instansi) {
  if (INSTANSI_SINGKAT[instansi]) return INSTANSI_SINGKAT[instansi];
  const cleaned = instansi.replace(/^Kementerian\s+/i, "Kemen");
  return cleaned.length <= 18 ? cleaned : cleaned.slice(0, 17).trimEnd() + "…";
}

export function normalizePersyaratan(item) {
  return {
    nama: htmlToText(item.nama),
    wajib: Number(item.mandatory) === 1 || item.mandatory === true,
    khusus: item.jenis_formasi_nama
      ? jenisFormasiLabel(item.jenis_formasi_nama)
      : null,
    tambahan: false,
    catatan: item.wajib_label ? collapse(item.wajib_label) : null,
  };
}

/**
 * Susun daftar persyaratan persis seperti halaman resmi SSCASN:
 * persyaratan dari API + aturan tambahan untuk STR dan penyandang disabilitas.
 */
export function buildPersyaratan(item) {
  const requirements = (Array.isArray(item.persyaratan) ? item.persyaratan : []).map(
    normalizePersyaratan,
  );

  if (String(item.is_butuh_str ?? "") === "1") {
    requirements.push({
      nama: "Surat Tanda Register (STR) Tenaga Kesehatan",
      wajib: true,
      khusus: null,
      tambahan: true,
      catatan: "Wajib sesuai SE Dirjen SDM Kesehatan Nomor HK.02.02/F/4023/2026",
    });
  }

  if (upper(item.jenis_formasi) === "PENYANDANG DISABILITAS") {
    requirements.push(
      {
        nama: "Surat Keterangan Disabilitas yang menerangkan jenis disabilitas pelamar dari Dokter yang bekerja pada Fasilitas Kesehatan milik Pemerintah",
        wajib: true,
        khusus: "Penyandang Disabilitas",
        tambahan: true,
        catatan: null,
      },
      {
        nama: "Link Video Disabilitas",
        wajib: true,
        khusus: "Penyandang Disabilitas",
        tambahan: true,
        catatan: null,
      },
    );
  }

  return requirements;
}

/** Normalisasi satu record formasi resmi. */
export function normalizeFormasi(item) {
  const pendidikan = splitPendidikan(item.nama_pendidikan);
  const jumlahJurusan = pendidikan.length;
  const punyaS1Informatika = pendidikan.includes(TARGET_PENDIDIKAN);
  const hanyaS1Informatika =
    punyaS1Informatika && jumlahJurusan === 1 && pendidikan[0] === TARGET_PENDIDIKAN;
  const fokusKurangDari10 = punyaS1Informatika && jumlahJurusan <= FOKUS_MAKS_JURUSAN;

  const instansi = collapse(item.instansi);
  const lokasiPath = cleanLokasiParts(item.lokasi_formasi);
  const jenjang = collapse(item.jenis_pengadaan);
  const jenisFormasi = upper(item.jenis_formasi);

  return {
    id: collapse(item.id),
    instansi,
    instansi_singkat: instansiSingkat(instansi),
    jenis_pengadaan: jenjang,
    jenis_formasi: jenisFormasi,
    jenis_formasi_label: jenisFormasiLabel(jenisFormasi),
    jenis_formasi_slug: jenisFormasiSlug(jenisFormasi),
    periode: Number(item.periode) || 1,
    jabatan_kode: collapse(item.jabatan_kode),
    nama_jabatan: titleCase(item.nama_jabatan),
    nama_jabatan_resmi: collapse(item.nama_jabatan),
    group_pendidikan: collapse(item.group_pendidikan),
    pendidikan,
    jumlah_jurusan: jumlahJurusan,
    s1_informatika: punyaS1Informatika,
    fokus_kurang_dari_10: fokusKurangDari10,
    hanya_s1_informatika: hanyaS1Informatika,
    lokasi_formasi_resmi: collapse(item.lokasi_formasi),
    lokasi_path: lokasiPath,
    lokasi_ringkas: pilihLokasiRingkas(instansi, lokasiPath),
    jumlah: Number(item.jumlah) || 0,
    usia_min: item.usia_min == null ? null : Number(item.usia_min),
    usia_max: item.usia_max == null ? null : Number(item.usia_max),
    jobdesc: collapse(item.jobdesc) || null,
    penghasilan_min:
      item.penghasilan_min == null || item.penghasilan_min === ""
        ? null
        : Number(item.penghasilan_min),
    penghasilan_max:
      item.penghasilan_max == null || item.penghasilan_max === ""
        ? null
        : Number(item.penghasilan_max),
    is_butuh_str: String(item.is_butuh_str ?? "") === "1",
    persyaratan: buildPersyaratan(item),
  };
}

function sortFormasi(a, b) {
  return (
    a.instansi.localeCompare(b.instansi, "id") ||
    a.nama_jabatan.localeCompare(b.nama_jabatan, "id") ||
    a.lokasi_ringkas.localeCompare(b.lokasi_ringkas, "id") ||
    a.jenis_formasi.localeCompare(b.jenis_formasi, "id") ||
    b.jumlah - a.jumlah ||
    a.id.localeCompare(b.id)
  );
}

export function buildDataset({ rawItems, event, fetchedAt, totalCpnsNasional }) {
  const normalized = rawItems
    .filter((item) => upper(item.jenis_pengadaan) === TARGET_PENGADAAN)
    .map(normalizeFormasi)
    .filter((item) => item.s1_informatika)
    .sort(sortFormasi);

  const fokus = normalized.filter((item) => item.fokus_kurang_dari_10);
  const eksklusif = normalized.filter((item) => item.hanya_s1_informatika);
  const totalKebutuhan = (items) => items.reduce((sum, item) => sum + item.jumlah, 0);

  const dataset = {
    meta: {
      schema_version: 1,
      judul: "Peta Formasi CPNS 2026 — S-1 Informatika",
      tahun: 2026,
      event: {
        id: event.event_id,
        nama: event.nama_event,
      },
      sumber: {
        nama: "SSCASN — Sistem Seleksi Calon Aparatur Sipil Negara (BKN)",
        portal: PORTAL_URL,
        api_event: EVENT_API,
        api_formasi: `${SPF_API}/${event.event_id}`,
      },
      diambil_pada: fetchedAt,
      kriteria: {
        jenis_pengadaan: TARGET_PENGADAAN,
        pendidikan: TARGET_PENDIDIKAN,
        fokus_maks_jurusan: FOKUS_MAKS_JURUSAN,
        definisi_jumlah_jurusan:
          "Banyaknya kualifikasi pendidikan unik yang dipisahkan tanda '|' pada field nama_pendidikan data resmi, termasuk D-IV bila tercantum.",
        definisi_fokus:
          "Formasi yang mencantumkan S-1 INFORMATIKA dan memiliki total kurang dari 10 pilihan jurusan (1-9).",
        definisi_eksklusif:
          "Formasi yang daftar kualifikasi pendidikannya hanya berisi S-1 INFORMATIKA.",
      },
      ringkasan: {
        total_formasi_cpns_nasional: Number(totalCpnsNasional) || 0,
        total_formasi_s1_informatika: normalized.length,
        total_kebutuhan_s1_informatika: totalKebutuhan(normalized),
        jumlah_instansi: new Set(normalized.map((item) => item.instansi)).size,
        jumlah_jenis_formasi: new Set(normalized.map((item) => item.jenis_formasi)).size,
        total_formasi_fokus: fokus.length,
        total_kebutuhan_fokus: totalKebutuhan(fokus),
        jumlah_instansi_fokus: new Set(fokus.map((item) => item.instansi)).size,
        total_formasi_eksklusif: eksklusif.length,
      },
    },
    formasi: normalized,
  };

  return dataset;
}

function isMainModule() {
  return process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;
}

async function fetchJson(url, { attempts = 3, timeoutMs = 240_000 } = {}) {
  let lastError;
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      const response = await fetch(url, {
        headers: {
          Accept: "application/json",
          "User-Agent": "cpns-s1-informatika-data/1.0 (portfolio data project)",
        },
        signal: AbortSignal.timeout(timeoutMs),
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status} ${response.statusText}`);
      }
      const payload = await response.json();
      if (payload?.error !== false || !Array.isArray(payload?.data)) {
        throw new Error(payload?.message || "Format respons API tidak dikenali");
      }
      return payload;
    } catch (error) {
      lastError = error;
      if (attempt < attempts) {
        const delayMs = 1_500 * attempt;
        console.warn(
          `[scrape] Percobaan ${attempt}/${attempts} gagal (${error.message}). Mencoba lagi dalam ${delayMs} ms...`,
        );
        await new Promise((resolve) => setTimeout(resolve, delayMs));
      }
    }
  }
  throw new Error(`Gagal mengambil ${url}: ${lastError?.message ?? lastError}`);
}

async function main() {
  const fetchedAt = new Date().toISOString();
  console.log("[scrape] Mengambil daftar event resmi SSCASN...");
  const eventsPayload = await fetchJson(EVENT_API);
  const events = eventsPayload.data.filter((item) => item?.event_id && item?.nama_event);
  const event = events.find((item) => TARGET_EVENT_PATTERN.test(item.nama_event));
  if (!event) {
    throw new Error(
      `Event yang cocok dengan ${TARGET_EVENT_PATTERN} tidak ditemukan. Event tersedia: ${events
        .map((item) => item.nama_event)
        .join(", ")}`,
    );
  }

  const spfUrl = `${SPF_API}/${encodeURIComponent(event.event_id)}`;
  console.log(`[scrape] Event: ${event.nama_event} (${event.event_id})`);
  console.log("[scrape] Mengunduh seluruh formasi event (bisa puluhan MB)...");
  const formasiPayload = await fetchJson(spfUrl, { timeoutMs: 300_000 });
  const allItems = formasiPayload.data;
  const cpnsItems = allItems.filter((item) => upper(item.jenis_pengadaan) === TARGET_PENGADAAN);
  const matchedRaw = cpnsItems.filter((item) =>
    splitPendidikan(item.nama_pendidikan).includes(TARGET_PENDIDIKAN),
  );

  console.log(
    `[scrape] Total record event: ${allItems.length.toLocaleString("id-ID")} | CPNS: ${cpnsItems.length.toLocaleString("id-ID")} | S-1 INFORMATIKA: ${matchedRaw.length.toLocaleString("id-ID")}`,
  );

  const dataset = buildDataset({
    rawItems: matchedRaw,
    event,
    fetchedAt,
    totalCpnsNasional: cpnsItems.length,
  });

  const dataDir = path.join(ROOT, "data");
  const rawDir = path.join(dataDir, "raw");
  await fs.mkdir(rawDir, { recursive: true });

  const outFile = path.join(dataDir, "cpns-2026-s1-informatika.json");
  const rawFile = path.join(rawDir, "formasi-cpns-2026-s1-informatika.json");

  await fs.writeFile(outFile, `${JSON.stringify(dataset, null, 2)}\n`, "utf8");
  await fs.writeFile(
    rawFile,
    `${JSON.stringify(
      {
        event: { event_id: event.event_id, nama_event: event.nama_event },
        sumber_url: spfUrl,
        diambil_pada: fetchedAt,
        total_record_event: allItems.length,
        total_cpns_nasional: cpnsItems.length,
        total_cocok_s1_informatika: matchedRaw.length,
        formasi: matchedRaw,
      },
      null,
      0,
    )}\n`,
    "utf8",
  );

  const summary = dataset.meta.ringkasan;
  console.log("[scrape] Selesai. Ringkasan:");
  console.log(`  - Formasi S-1 INFORMATIKA : ${summary.total_formasi_s1_informatika}`);
  console.log(`  - Total kebutuhan         : ${summary.total_kebutuhan_s1_informatika.toLocaleString("id-ID")}`);
  console.log(`  - Instansi                : ${summary.jumlah_instansi}`);
  console.log(`  - Fokus < 10 jurusan      : ${summary.total_formasi_fokus} formasi / ${summary.total_kebutuhan_fokus.toLocaleString("id-ID")} kebutuhan / ${summary.jumlah_instansi_fokus} instansi`);
  console.log(`  - Eksklusif S-1 Informatika: ${summary.total_formasi_eksklusif}`);
  console.log(`  - Data website            : ${path.relative(ROOT, outFile)}`);
  console.log(`  - Snapshot asli           : ${path.relative(ROOT, rawFile)}`);
}

if (isMainModule()) {
  main().catch((error) => {
    console.error(`[scrape] GAGAL: ${error.message}`);
    process.exitCode = 1;
  });
}
