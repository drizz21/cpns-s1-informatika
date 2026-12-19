# Formasi.s1 — CPNS 2026 untuk S-1 Informatika

Situs statis yang merapikan data resmi formasi CPNS 2026 dari portal SSCASN BKN untuk satu jurusan: **S-1 INFORMATIKA**.

- **Beranda (`/`)** — menjelajahi **semua 526 formasi** yang menerima `S-1 INFORMATIKA` (pencarian, filter instansi, jenis formasi, chip tier `< 30` / `< 20` / fokus `< 10` / eksklusif, urutan, pagination).
- **Halaman fokus (`/s1-informatika/`)** — tetap fokus `S-1 INFORMATIKA` dengan tiga tingkat kekhususan: **< 10 jurusan** (54 formasi), **< 20 jurusan** (328), dan **< 30 jurusan** (332, termasuk **2 formasi yang hanya menerima `S-1 INFORMATIKA`**). Urutan bawaan: kebutuhan terbanyak; tersedia tombol *Hanya S-1 Informatika*.
- **30 formasi rekomendasi (`/rekomendasi/`)** — halaman khusus berisi 30 formasi pilihan (semuanya Umum, kuota ≥ 2 kursi, estimasi rasio < 15 : 1) dengan skor 40% kuota + 30% sedikitnya jurusan + 30% estimasi rasio. Total 1.040 kursi di 8 instansi. Skor dan estimasi adalah **model situs ini**, bukan angka resmi BKN.
- **Rasio pelamar (`/rasio-pelamar/`)** — rasio pelamar & submit CPNS 2026 di **23 instansi** dari rilis resmi BKN 18 Des 2026 09.00 WIB, lengkap dengan grafik, riwayat 9 rilis BKN, irisan S-1 Informatika, **kalkulator keketatan**, dan **daftar formasi S-1 Informatika per instansi** yang bisa dibuka dari tabel (diurutkan dari estimasi rasio paling longgar, dengan penanda tier & estimasi).
- **Detail formasi (`/formasi/[id]/`)** — 526 halaman statis berisi kualifikasi pendidikan, uraian tugas, persyaratan dokumen, lokasi penempatan, ringkasan data, dan panel rasio instansi.

> Proyek riset data independen. Bukan situs resmi BKN, KemenPAN-RB, atau instansi mana pun. Selalu verifikasi di [portal SSCASN](https://sscasn.bkn.go.id/daftar-formasi).

## Ringkasan data formasi (snapshot 19 Desember 2026)

| Ukuran | Nilai |
| --- | --- |
| Record CPNS pada event *Seleksi CASN Nasional 2026* | 28.683 |
| Formasi yang cocok `S-1 INFORMATIKA` (exact token) | **526** |
| Total kebutuhan | 2.381 |
| Instansi | 14 |
| Jenis formasi | 4 (Umum 428, Penyandang Disabilitas 58, Putra/Putri Papua 28, Lulusan Terbaik 12) |
| Tier `< 10` jurusan | **54** formasi · 826 kebutuhan · 9 instansi |
| Tier `< 20` jurusan | **328** formasi · 1.876 kebutuhan · 13 instansi |
| Tier `< 30` jurusan | **332** formasi · 1.885 kebutuhan · 13 instansi |
| Formasi eksklusif hanya `S-1 INFORMATIKA` | **2** (BIN *Penelaah Teknis Intelijen*; Kemendikdasmen *Penata Kelola Sistem dan Teknologi Informasi*) |
| Formasi tanpa uraian tugas | 5 |

Data formasi diambil ulang dari API SSCASN/BKN pada **19 Des 2026 10.03 WIB** (`meta.diambil_pada` = `2026-12-19T03:03:42.477Z`). Hasilnya identik dengan snapshot 18 Des 2026 (0 selisih): 28.683 CPNS → 526 formasi.

### Definisi yang dipakai

- **Exact token** — field `nama_pendidikan` dari API dipecah dengan pemisah `|`, lalu dicari token yang persis `S-1 INFORMATIKA`. `S-1 TEKNIK INFORMATIKA`, `S-1 ILMU INFORMATIKA`, `S-1 SISTEM INFORMASI`, dan sejenisnya **tidak** otomatis dihitung.
- **Jumlah jurusan** — banyaknya token pendidikan unik dalam satu formasi (termasuk D-IV bila tercantum). Rentang pada dataset: 1–84.
- **Tier jurusan** — kumulatif dan saling tumpang tindih: `< 10` = 1–9 jurusan, `< 20` = 1–19 jurusan, `< 30` = 1–29 jurusan. Tier `< 10` adalah "fokus".
- **Eksklusif** — daftar pendidikan formasi hanya berisi `S-1 INFORMATIKA` (otomatis `jumlah_jurusan = 1`, sehingga selalu termasuk fokus).
- **Kebutuhan** — field `jumlah` pada data resmi (bukan jumlah pelamar).
- **Catatan selisih** — tier `< 30` hanya menambah 4 formasi dibanding `< 20` (semuanya berjumlah 20–29 jurusan), sehingga jumlah formasi `< 20` dan `< 30` hampir sama.

## Ringkasan rasio pelamar CPNS 2026 (rilis BKN 18 Des 2026, 09.00 WIB)

| Ukuran | Nilai |
| --- | --- |
| Instansi dalam rilis BKN | **23** |
| Total pelamar (memilih formasi) | **2.190.524** |
| Sudah submit (tuntas) | **1.329.711** (60,7%) |
| Total kebutuhan (kursi) di 23 instansi | **142.954** |
| Rata-rata nasional | **15,3 : 1** pelamar/kursi · submit **9,3 : 1** |
| Rasio tertinggi | Kemenkum **102,1 : 1** (submit) |
| Rasio terendah | Kemenkes **2,7 : 1** (submit) |
| Rilis BKN yang direkam | 9 snapshot (1–18 Des 2026) |

- **Sumber pelamar & submit** — infografis resmi BKN di Instagram [@bkngoidofficial](https://www.instagram.com/bkngoidofficial/), snapshot 18 Des 2026 09.00 WIB. Tidak ada API/endpoint statistik pelamar publik di portal BKN; angka ini disalin manual dari rilis resmi. Dicek ulang 19 Des 2026 pagi: rilis resmi terbaru memang masih snapshot 18 Des 09.00 WIB (rilis 19 Des hanya imbauan penutupan pendaftaran 21 Des 23.59 WIB).
- **Sumber kebutuhan** — API formasi resmi SSCASN (event *Seleksi CASN Nasional 2026*, hanya CPNS), dijumlahkan per instansi.
- **Definisi** — `rasio pelamar = pelamar ÷ kebutuhan`; `rasio submit = submit ÷ kebutuhan`; keduanya dibulatkan 1 desimal. `% submit = submit ÷ pelamar`.
- **Kategori keketatan (klasifikasi situs ini, bukan resmi BKN)** — dihitung dari rasio submit yang sudah dibulatkan 1 desimal: **Longgar 0–4,9** (4 instansi), **Moderat 5,0–14,9** (5), **Ketat 15,0–29,9** (7), **Sangat ketat ≥ 30,0** (7).
- **Tidak ada data pelamar per formasi/jabatan** — BKN belum merilisnya. Karena itu rasio resmi hanya tersedia per instansi; kalkulator di `/rasio-pelamar/` memakai angka yang kamu masukkan sendiri.
- **Kemenpora** tercantum di direktori instansi CPNS 2026 tetapi belum masuk rilis pelamar BKN, jadi tidak dihitung dalam total 23 instansi. Total formasi CPNS 2026 nasional 154.052; 142.954 di antaranya ada di 23 instansi tersebut.

## Estimasi rasio per formasi & 30 rekomendasi (model situs, bukan BKN)

BKN tidak merilis pelamar per formasi, jadi situs ini **tidak** menampilkan angka pelamar per formasi. Sebagai gambaran relatif yang jelas berlabel "estimasi", dipakai model:

1. **Estimasi rasio relatif di dalam instansi** — untuk formasi `i` di instansi yang punya rilis BKN:
   `estimasi_i = R_instansi × (m_i / q_i) ÷ (Σm / Σq)`
   dengan `R_instansi = submit ÷ kebutuhan` (rasio submit resmi BKN), `m_i = jumlah_jurusan`, `q_i = jumlah` (kuota), dan `Σm / Σq` = rata-rata `m/q` tertimbang kuota atas seluruh formasi S-1 Informatika di instansi tersebut (termasuk non-UMUM). Kategori memakai ambang keketatan situs ini setelah pembulatan 1 desimal. Estimasi berkisar 0,16–1.361,7 : 1 (tertinggi Kemenkum).
2. **Pool rekomendasi** — `jenis_formasi === "UMUM"`, `jumlah >= 2`, dan estimasi (1 desimal) `< 15` → **136 formasi** di 8 instansi.
3. **Skor 0–100** — `40% × sKuota + 30% × sJurusan + 30% × sRasio`:
   - `sKuota = 100 × ln(1 + q) ÷ ln(1 + 632)` (anchor kuota maksimum dataset: MA RI 632)
   - `sJurusan = 100 × (ln(85) − ln(m + 1)) ÷ (ln(85) − ln(2))` (anchor jumlah jurusan dataset: minimum 1, maksimum 84)
   - `sRasio = clamp(100 × (ln(30) − ln(est)) ÷ (ln(30) − ln(0,5)), 0, 100)`
4. **Urutan & diversitas** — skor menurun → kuota terbesar → jurusan tersedikit → estimasi terkecil → nama jabatan A–Z → id. Diambil berurutan dengan batas **maks 5 per (instansi + nama jabatan)** dan **maks 8 per instansi** sampai 30 formasi.

Hasil terverifikasi: **30 formasi · 1.040 kursi · 8 instansi** (Kemendiktisaintek 7, BGN 6, Kemenhut 5, BPS 4, Kemenimipas 4, Kemendikdasmen 2, MA RI 1, Kejaksaan RI 1); estimasi 0,2–12,9 : 1; kuota 2–632; 10 formasi berkuota ≥ 10; 14 masuk tier `< 10`, 25 `< 20`, 26 `< 30`. Tiga teratas: MA RI *Penata Kelola Sistem dan Teknologi Informasi* (632 kursi, estimasi 5,1, skor 72,9), Kejaksaan RI *Sandiman Ahli Pertama* (226 kursi, estimasi 1,3, skor 70,8), Kemendiktisaintek *Analis Kerja Sama Ahli Pertama* (10 kursi, 5 jurusan, estimasi 0,2, skor 66,1).

> Estimasi dan skor adalah alat bantu membandingkan formasi secara relatif, bukan peluang lulus dan bukan data resmi BKN.

## Teknologi

Next.js 16.5.3 (App Router, `output: "export"`), React 19.3.1, TypeScript, Tailwind CSS v4.3.3 (loader `@tailwindcss/turbopack`), lucide-react, font Google via `next/font` (Instrument Serif, Plus Jakarta Sans, JetBrains Mono).

## Menjalankan

```bash
npm install

npm run dev          # pengembangan di http://localhost:3000
npm run scrape       # ambil ulang data resmi dari API SSCASN BKN
npm run verify:data  # 116 assertion integritas data & model (exit 1 jika gagal)
npm run lint         # eslint .
npm run build        # build statis ke folder out/ (533 halaman, ±2–5 menit)
npm run preview      # sajikan out/ via `npx serve out`
```

Build menghasilkan `out/` yang bisa diunggah ke hosting statis apa pun (Netlify, Vercel, Cloudflare Pages, GitHub Pages, Nginx). Karena `trailingSlash: true`, setiap rute berupa folder dengan `index.html`.

## Struktur proyek

```
data/
  cpns-2026-s1-informatika.json          # dataset ter-normalisasi (526 record) + meta
  statistik-pelamar-cpns-2026.json       # rasio pelamar/submit 23 instansi + riwayat + metadata
  raw/formasi-cpns-2026-s1-informatika.json  # snapshot record asli yang cocok
scripts/
  scrape.mjs                             # fetch API resmi + normalisasi + flag fokus/eksklusif
  verify-data.mjs                        # 116 assertion: data, tier, estimasi, 30 rekomendasi
src/
  app/
    layout.tsx                           # font, header, footer, metadata global
    page.tsx                             # beranda + teaser rasio & rekomendasi
    globals.css                          # token desain Tailwind v4 + utilitas
    s1-informatika/page.tsx              # halaman fokus dengan tier < 10 / < 20 / < 30
    rekomendasi/page.tsx                 # halaman khusus 30 formasi rekomendasi
    rasio-pelamar/page.tsx               # rasio pelamar + kalkulator + daftar formasi per instansi
    formasi/[id]/page.tsx                # detail formasi (generateStaticParams, 526 halaman)
    not-found.tsx, icon.svg
  components/                            # hero, explorer (client), kalkulator, grafik, kartu, persyaratan, rekomendasi
  lib/
    types.ts                             # tipe dataset & statistik pelamar
    data.ts                              # baca JSON (server) + ringkasan, tier, estimasi, rekomendasi
    stats.ts                             # agregasi statistik formasi
    rasio.ts                             # hitung rasio, persen, kategori, irisan S-1 Informatika
    tier.ts                              # definisi & penghitung tier jurusan
    estimasi.ts                          # model estimasi relatif per formasi + skor & seleksi 30 rekomendasi
    format.ts                            # format angka/rupiah/tanggal Indonesia
```

## Sumber data & cara kerja scraper

- Daftar event: `https://api-rekrutmen.bkn.go.id/portal/api/event`
- Formasi per event: `https://api-rekrutmen.bkn.go.id/portal/api/spf/{event_id}`
- Event target: **Seleksi CASN Nasional 2026** (`01a1f6d0-b9de-7098-8ffc-ea929f5ad285`), hanya `jenis_pengadaan === "CPNS"`.

`scripts/scrape.mjs` mengambil kedua endpoint publik yang dipakai halaman resmi SSCASN, memfilter CPNS Nasional 2026, mencocokkan exact token, menormalisasi teks (title case jabatan, lokasi ringkas dari `lokasi_formasi` yang dipisah `|`, membuang segmen kode angka murni), menambahkan 2 persyaratan tambahan resmi untuk formasi Penyandang Disabilitas, lalu menulis dataset dan snapshot asli.

### Jika menjalankan ulang `npm run scrape`

Data resmi dapat berubah. Setelah scrape ulang:

1. Jalankan `npm run verify:data`. Assertion angka kunci, tier, estimasi, dan 30 rekomendasi di `scripts/verify-data.mjs` sengaja ditulis terhadap snapshot 19 Des 2026, jadi akan gagal bila data berubah.
2. Perbarui angka yang diharapkan di `scripts/verify-data.mjs` dan teks editorial yang menyebut angka snapshot (mis. "5 formasi tanpa uraian tugas", "1–84 jurusan" di beberapa komponen).
3. Jalankan `npm run lint && npm run build`.

## Catatan & batasan

- Pencocokan jurusan sengaja ketat (exact token). Pelamar dengan gelar `S-1 Teknik Informatika` atau `S-1 Ilmu Komputer` perlu memeriksa sendiri formasi yang mencantumkan jurusan tersebut di portal SSCASN.
- Data adalah potret saat snapshot diambil; formasi dapat dibuka, ditutup, atau diperbarui setelahnya. Pendaftaran CPNS 2026 ditutup 21 Des 2026 23.59 WIB; pengumuman hasil seleksi administrasi 5–8 Jan 2027.
- 5 formasi tidak memiliki uraian tugas di data resmi dan ditampilkan apa adanya.
- 2 persyaratan tambahan untuk formasi Penyandang Disabilitas (Surat Keterangan Disabilitas dari dokter fasilitas kesehatan pemerintah dan tautan video disabilitas) diambil dari panduan UI resmi SSCASN dan ditandai `tambahan: true`.
- Halaman beranda sengaja tidak mengirim daftar jurusan ke explorer (payload lebih ringan); pencarian jurusan dan tampilan chip jurusan ada di halaman fokus dan halaman detail.
- Gaji yang ditampilkan adalah rentang `penghasilan_min`–`penghasilan_max` sesuai data formasi, bukan jaminan take-home pay.
- Angka pelamar/submit di `/rasio-pelamar/` adalah **salinan statis** dari rilis resmi BKN 18 Des 2026 09.00 WIB, bukan data live. Pendaftaran CPNS 2026 masih berjalan sampai 21 Des 2026, jadi angka terbaru bisa berbeda.
- Rasio instansi **bukan peluang lulus** dan **bukan persaingan satu formasi/jabatan** — BKN tidak merilis jumlah pelamar per formasi. Kategori keketatan (Longgar/Moderat/Ketat/Sangat ketat), estimasi rasio per formasi, dan skor rekomendasi adalah model/klasifikasi situs ini, bukan ketentuan resmi BKN.
- Rincian pelamar/submit per instansi dan 9 snapshot riwayat disimpan di `data/statistik-pelamar-cpns-2026.json`; jumlah per instansi per tanggal sudah dicocokkan dengan total nasional tiap rilis oleh `npm run verify:data`.
- Satu anomali sumber dicatat apa adanya: submit BSSN pada rilis 4 Des 2026 (1.426) lebih rendah dari rilis 1 Des 2026 (1.686) — kemungkinan koreksi data BKN; tidak diubah.
