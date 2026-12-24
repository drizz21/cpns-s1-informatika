# Formasi.s1 — CPNS 2026 untuk S-1 Informatika

Situs statis yang merapikan data resmi formasi CPNS 2026 dari portal SSCASN BKN untuk satu jurusan: **S-1 INFORMATIKA**.

- **Beranda (`/`)** — menjelajahi **semua 526 formasi** yang menerima `S-1 INFORMATIKA` (pencarian, filter instansi, jenis formasi, chip tier `< 30` / `< 20` / fokus `< 10` / eksklusif, urutan, pagination).
- **Halaman fokus (`/s1-informatika/`)** — tetap fokus `S-1 INFORMATIKA` dengan tiga tingkat kekhususan: **< 10 jurusan** (54 formasi), **< 20 jurusan** (328), dan **< 30 jurusan** (332, termasuk **2 formasi yang hanya menerima `S-1 INFORMATIKA`**). Urutan bawaan: kebutuhan terbanyak; tersedia tombol *Hanya S-1 Informatika*.
- **Formasi rekomendasi (`/rekomendasi/`)** - halaman khusus berisi hingga 30 formasi pilihan (saat ini **28 formasi**; semuanya Umum, kuota ≥ 2 kursi, estimasi rasio < 15 : 1) dengan skor 40% kuota + 30% sedikitnya jurusan + 30% estimasi rasio. Total 1.033 kursi di 7 instansi. Skor dan estimasi adalah **model situs ini**, bukan angka resmi BKN.
- **Rasio pelamar (`/rasio-pelamar/`)** - rasio pelamar & submit CPNS 2026 di **23 instansi** dari rilis resmi BKN 24 Des 2026 13.15 WIB, lengkap dengan grafik, riwayat 14 rilis BKN, irisan S-1 Informatika, **kalkulator keketatan**, dan **daftar formasi S-1 Informatika per instansi** yang bisa dibuka dari tabel (diurutkan dari estimasi rasio paling longgar, dengan penanda tier & estimasi).
- **Pantau formasi pilihan (`/pantau/psti-ma-ri/`)** - segmen khusus untuk formasi **Penata Kelola Sistem dan Teknologi Informasi (JP4291350), Mahkamah Agung RI**: 632 kursi, 6 jurusan, fokus `< 10`, usia 18-35, penghasilan Rp 7.661.700-Rp 8.295.700. Menampilkan angka resmi BKN untuk instansi MA RI (116.385 pelamar, 94.542 submit per 24 Des 2026 13.15 WIB), riwayat 14 rilis, serta estimasi pangsa formasi (≈ 12,1 : 1 submit/kursi) yang berlabel jelas sebagai model situs, bukan resmi BKN. Jadwal perpanjangan pendaftaran ke 27 Des 2026 ikut ditampilkan.
- **Detail formasi (`/formasi/[id]/`)** — 526 halaman statis berisi kualifikasi pendidikan, uraian tugas, persyaratan dokumen, lokasi penempatan, ringkasan data, dan panel rasio instansi.

> Proyek riset data independen. Bukan situs resmi BKN, KemenPAN-RB, atau instansi mana pun. Selalu verifikasi di [portal SSCASN](https://sscasn.bkn.go.id/daftar-formasi).

## Ringkasan data formasi (snapshot 19 Desember 2026, dicek ulang 24 Desember 2026)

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

Data formasi diambil dari API SSCASN/BKN pada **19 Des 2026 10.03 WIB** (`meta.diambil_pada` = `2026-12-19T03:03:42.477Z`), identik dengan snapshot 18 Des 2026 (0 selisih). Dicek ulang 24 Des 2026: total 28.683 CPNS, 526 formasi / 2.381 kebutuhan, 0 baru / 0 hilang, jadi dataset formasi tidak berubah.

### Definisi yang dipakai

- **Exact token** — field `nama_pendidikan` dari API dipecah dengan pemisah `|`, lalu dicari token yang persis `S-1 INFORMATIKA`. `S-1 TEKNIK INFORMATIKA`, `S-1 ILMU INFORMATIKA`, `S-1 SISTEM INFORMASI`, dan sejenisnya **tidak** otomatis dihitung.
- **Jumlah jurusan** — banyaknya token pendidikan unik dalam satu formasi (termasuk D-IV bila tercantum). Rentang pada dataset: 1–84.
- **Tier jurusan** — kumulatif dan saling tumpang tindih: `< 10` = 1–9 jurusan, `< 20` = 1–19 jurusan, `< 30` = 1–29 jurusan. Tier `< 10` adalah "fokus".
- **Eksklusif** — daftar pendidikan formasi hanya berisi `S-1 INFORMATIKA` (otomatis `jumlah_jurusan = 1`, sehingga selalu termasuk fokus).
- **Kebutuhan** — field `jumlah` pada data resmi (bukan jumlah pelamar).
- **Catatan selisih** — tier `< 30` hanya menambah 4 formasi dibanding `< 20` (semuanya berjumlah 20–29 jurusan), sehingga jumlah formasi `< 20` dan `< 30` hampir sama.

## Ringkasan rasio pelamar CPNS 2026 (rilis BKN 24 Des 2026, 13.15 WIB)

| Ukuran | Nilai |
| --- | --- |
| Instansi dalam rilis BKN | **23** |
| Total pelamar (memilih formasi) | **3.523.588** |
| Sudah submit (tuntas) | **3.064.348** (87,0%) |
| Total kebutuhan (kursi) di 23 instansi | **142.954** |
| Rata-rata nasional | **24,6 : 1** pelamar/kursi · submit **21,4 : 1** |
| Rasio tertinggi | Kemenkum **220,7 : 1** (submit) |
| Rasio terendah | Kemenkes **5,8 : 1** (submit) |
| Rilis BKN yang direkam | 14 snapshot (1-24 Des 2026; tanpa rilis 20 Des) |

- **Sumber pelamar & submit** - infografis resmi BKN di Instagram [@bkngoidofficial](https://www.instagram.com/bkngoidofficial/), snapshot 24 Des 2026 13.15 WIB. Tidak ada API/endpoint statistik pelamar publik di portal BKN; angka ini disalin manual dari rilis resmi. Rilis 24 Des 13.15 WIB adalah data terbaru saat pembaruan ini; rilis 22 Des 10.00 WIB dan 23 Des 17.00 WIB ikut direkam, sedangkan rilis 20 Des 12.30 WIB (2.888.265 pelamar / 2.109.542 submit) tidak dipakai karena tabel 23 instansi lengkapnya tidak ditemukan.
- **Sumber kebutuhan** — API formasi resmi SSCASN (event *Seleksi CASN Nasional 2026*, hanya CPNS), dijumlahkan per instansi.
- **Definisi** — `rasio pelamar = pelamar ÷ kebutuhan`; `rasio submit = submit ÷ kebutuhan`; keduanya dibulatkan 1 desimal. `% submit = submit ÷ pelamar`.
- **Kategori keketatan (klasifikasi situs ini, bukan resmi BKN)** - dihitung dari rasio submit yang sudah dibulatkan 1 desimal: **Longgar 0-4,9** (0 instansi), **Moderat 5,0-14,9** (5: Kemdiktisaintek 14,3; Kemenag 8,9; Kejaksaan RI 8,3; Kemenhut 6,9; Kemenkes 5,8), **Ketat 15,0-29,9** (3: Polri 26,2; MA RI 21,3; BIN 18,5), **Sangat ketat ≥ 30,0** (15).
- **Tidak ada data pelamar per formasi/jabatan** — BKN belum merilisnya. Karena itu rasio resmi hanya tersedia per instansi; kalkulator di `/rasio-pelamar/` memakai angka yang kamu masukkan sendiri.
- **Jadwal** - pendaftaran diperpanjang ke **27 Des 2026 23.59 WIB** (Surat Kepala BKN `9002/B-KS.04.01/SD/K/2026` tanggal 21 Des 2026, diumumkan lewat Instagram resmi BKN). Pengumuman hasil seleksi administrasi di SSCASN tetap 5-8 Jan 2027. Jadwal lanjutan menurut surat tersebut: pelaksanaan SKD 2-21 Feb 2027, pengumuman hasil SKD 1-7 Mar 2027, pelaksanaan SKB 30 Mar-6 Apr 2027, dan pengumuman hasil CPNS 15-20 Apr 2027.
- **Kemenpora** tercantum di direktori instansi CPNS 2026 tetapi belum masuk rilis pelamar BKN, jadi tidak dihitung dalam total 23 instansi. Total formasi CPNS 2026 nasional 154.052; 142.954 di antaranya ada di 23 instansi tersebut.

## Estimasi rasio per formasi & rekomendasi (model situs, bukan BKN)

BKN tidak merilis pelamar per formasi, jadi situs ini **tidak** menampilkan angka pelamar per formasi. Sebagai gambaran relatif yang jelas berlabel "estimasi", dipakai model:

1. **Estimasi rasio relatif di dalam instansi** — untuk formasi `i` di instansi yang punya rilis BKN:
   `estimasi_i = R_instansi × (m_i / q_i) ÷ (Σm / Σq)`
   dengan `R_instansi = submit ÷ kebutuhan` (rasio submit resmi BKN), `m_i = jumlah_jurusan`, `q_i = jumlah` (kuota), dan `Σm / Σq` = rata-rata `m/q` tertimbang kuota atas seluruh formasi S-1 Informatika di instansi tersebut (termasuk non-UMUM). Kategori memakai ambang keketatan situs ini setelah pembulatan 1 desimal. Estimasi berkisar 0,4–2.942,6 : 1 (tertinggi Kemenkum *Pranata Komputer Ahli Pertama*, q=3, m=13).
2. **Pool rekomendasi** - `jenis_formasi === "UMUM"`, `jumlah >= 2`, dan estimasi (1 desimal) `< 15` → **112 formasi** di 7 instansi.
3. **Skor 0–100** — `40% × sKuota + 30% × sJurusan + 30% × sRasio`:
   - `sKuota = 100 × ln(1 + q) ÷ ln(1 + 632)` (anchor kuota maksimum dataset: MA RI 632)
   - `sJurusan = 100 × (ln(85) − ln(m + 1)) ÷ (ln(85) − ln(2))` (anchor jumlah jurusan dataset: minimum 1, maksimum 84)
   - `sRasio = clamp(100 × (ln(30) − ln(est)) ÷ (ln(30) − ln(0,5)), 0, 100)`
4. **Urutan & diversitas** - skor menurun → kuota terbesar → jurusan tersedikit → estimasi terkecil → nama jabatan A-Z → id. Diambil berurutan dengan batas **maks 5 per (instansi + nama jabatan)** dan **maks 8 per instansi** sampai 30 formasi atau kandidat yang lolos batas habis (saat ini 28 formasi).

Hasil terverifikasi pada data BKN 24 Des 2026 13.15 WIB: **28 formasi · 1.033 kursi · 7 instansi** (Kemendiktisaintek 8, Kemenhut 8, BGN 4, BPS 5, Kemendikdasmen 1, MA RI 1, Kejaksaan RI 1); estimasi 0,4-14,7 : 1; kuota 2-632; 9 formasi berkuota ≥ 10; 11 masuk tier `< 10`, 18 `< 20`, 19 `< 30`. Tiga teratas: MA RI *Penata Kelola Sistem dan Teknologi Informasi* (632 kursi, estimasi 12,1, skor 66,6), Kemendiktisaintek *Analis Kerja Sama Ahli Pertama* (10 kursi, 5 jurusan, estimasi 0,4, skor 66,1), Kejaksaan RI *Sandiman Ahli Pertama* (226 kursi, estimasi 3,2, skor 64,5).

> Estimasi dan skor adalah alat bantu membandingkan formasi secara relatif, bukan peluang lulus dan bukan data resmi BKN.

## Teknologi

Next.js 16.5.3 (App Router, `output: "export"`), React 19.3.1, TypeScript, Tailwind CSS v4.3.3 (loader `@tailwindcss/turbopack`), lucide-react, font Google via `next/font` (Instrument Serif, Plus Jakarta Sans, JetBrains Mono).

## Menjalankan

```bash
npm install

npm run dev          # pengembangan di http://localhost:3000
npm run scrape       # ambil ulang data resmi dari API SSCASN BKN
npm run verify:data  # 121 assertion integritas data & model (exit 1 jika gagal)
npm run lint         # eslint .
npm run build        # build statis ke folder out/ (534 halaman, ±2–5 menit)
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
  verify-data.mjs                        # 121 assertion: data, tier, estimasi, rekomendasi
src/
  app/
    layout.tsx                           # font, header, footer, metadata global
    page.tsx                             # beranda + teaser rasio & rekomendasi
    globals.css                          # token desain Tailwind v4 + utilitas
    s1-informatika/page.tsx              # halaman fokus dengan tier < 10 / < 20 / < 30
    rekomendasi/page.tsx                 # halaman formasi rekomendasi (hingga 30)
    rasio-pelamar/page.tsx               # rasio pelamar + kalkulator + daftar formasi per instansi
    pantau/psti-ma-ri/page.tsx           # segmen pantau formasi PSTI Mahkamah Agung RI (632 kursi)
    formasi/[id]/page.tsx                # detail formasi (generateStaticParams, 526 halaman)
    not-found.tsx, icon.svg
  components/                            # hero, explorer (client), kalkulator, grafik, kartu, persyaratan, rekomendasi
  lib/
    types.ts                             # tipe dataset & statistik pelamar
    data.ts                              # baca JSON (server) + ringkasan, tier, estimasi, rekomendasi
    stats.ts                             # agregasi statistik formasi
    rasio.ts                             # hitung rasio, persen, kategori, irisan S-1 Informatika
    tier.ts                              # definisi & penghitung tier jurusan
    estimasi.ts                          # model estimasi relatif per formasi + skor & seleksi rekomendasi (target 30)
    format.ts                            # format angka/rupiah/tanggal Indonesia
```

## Sumber data & cara kerja scraper

- Daftar event: `https://api-rekrutmen.bkn.go.id/portal/api/event`
- Formasi per event: `https://api-rekrutmen.bkn.go.id/portal/api/spf/{event_id}`
- Event target: **Seleksi CASN Nasional 2026** (`01a1f6d0-b9de-7098-8ffc-ea929f5ad285`), hanya `jenis_pengadaan === "CPNS"`.

`scripts/scrape.mjs` mengambil kedua endpoint publik yang dipakai halaman resmi SSCASN, memfilter CPNS Nasional 2026, mencocokkan exact token, menormalisasi teks (title case jabatan, lokasi ringkas dari `lokasi_formasi` yang dipisah `|`, membuang segmen kode angka murni), menambahkan 2 persyaratan tambahan resmi untuk formasi Penyandang Disabilitas, lalu menulis dataset dan snapshot asli.

### Jika menjalankan ulang `npm run scrape`

Data resmi dapat berubah. Setelah scrape ulang:

1. Jalankan `npm run verify:data`. Assertion angka kunci, tier, estimasi, dan rekomendasi di `scripts/verify-data.mjs` sengaja ditulis terhadap snapshot formasi 19 Des 2026 dan statistik BKN 24 Des 2026 13.15 WIB, jadi akan gagal bila data berubah.
2. Perbarui angka yang diharapkan di `scripts/verify-data.mjs` dan teks editorial yang menyebut angka snapshot (mis. "5 formasi tanpa uraian tugas", "1–84 jurusan" di beberapa komponen).
3. Jalankan `npm run lint && npm run build`.

## Catatan & batasan

- Pencocokan jurusan sengaja ketat (exact token). Pelamar dengan gelar `S-1 Teknik Informatika` atau `S-1 Ilmu Komputer` perlu memeriksa sendiri formasi yang mencantumkan jurusan tersebut di portal SSCASN.
- Data adalah potret saat snapshot diambil; formasi dapat dibuka, ditutup, atau diperbarui setelahnya. Pendaftaran CPNS 2026 diperpanjang ke 27 Des 2026 23.59 WIB; pengumuman hasil seleksi administrasi tetap 5-8 Jan 2027, SKD 2-21 Feb 2027, dan hasil akhir CPNS 15-20 Apr 2027.
- 5 formasi tidak memiliki uraian tugas di data resmi dan ditampilkan apa adanya.
- 2 persyaratan tambahan untuk formasi Penyandang Disabilitas (Surat Keterangan Disabilitas dari dokter fasilitas kesehatan pemerintah dan tautan video disabilitas) diambil dari panduan UI resmi SSCASN dan ditandai `tambahan: true`.
- Halaman beranda sengaja tidak mengirim daftar jurusan ke explorer (payload lebih ringan); pencarian jurusan dan tampilan chip jurusan ada di halaman fokus dan halaman detail.
- Gaji yang ditampilkan adalah rentang `penghasilan_min`–`penghasilan_max` sesuai data formasi, bukan jaminan take-home pay.
- Angka pelamar/submit di `/rasio-pelamar/` dan `/pantau/psti-ma-ri/` adalah **salinan statis** dari rilis resmi BKN 24 Des 2026 13.15 WIB, bukan data live. Pendaftaran CPNS 2026 masih berjalan (diperpanjang sampai 27 Des 2026 23.59 WIB), jadi angka terbaru bisa berbeda.
- Rasio instansi **bukan peluang lulus** dan **bukan persaingan satu formasi/jabatan** — BKN tidak merilis jumlah pelamar per formasi. Kategori keketatan (Longgar/Moderat/Ketat/Sangat ketat), estimasi rasio per formasi, dan skor rekomendasi adalah model/klasifikasi situs ini, bukan ketentuan resmi BKN.
- Rincian pelamar/submit per instansi dan 14 snapshot riwayat disimpan di `data/statistik-pelamar-cpns-2026.json`; jumlah per instansi per tanggal sudah dicocokkan dengan total nasional tiap rilis oleh `npm run verify:data`.
- Satu anomali sumber dicatat apa adanya: submit BSSN pada rilis 4 Des 2026 (1.426) lebih rendah dari rilis 1 Des 2026 (1.686) — kemungkinan koreksi data BKN; tidak diubah.
