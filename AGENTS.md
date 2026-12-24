<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Project guide — Formasi.s1 (CPNS 2026 · S-1 Informatika)

## What this is

Static-exported Next.js site presenting official SSCASN/BKN CPNS 2026 formation data for the exact major token `S-1 INFORMATIKA`. Interface copy is Indonesian. Five data scopes / pages:

- **Semua (526 formasi)** — home explorer `/` + detail pages `/formasi/[id]/`.
- **Fokus bertingkat** — `/s1-informatika/` keeps the scope to `S-1 INFORMATIKA` but lets users pick tier **< 10 jurusan** (54 formasi), **< 20 jurusan** (328), or **< 30 jurusan** (332). Tiers are cumulative: `1 <= jumlah_jurusan < batas`. Default tier is `< 10`, default sort is `kebutuhan` (largest quota first). The **Hanya S-1 Informatika** toggle filters the 2 exclusive formations (`hanya_s1_informatika`) within the active tier.
- **Formasi rekomendasi** - `/rekomendasi/`: curated up to 30 formations (all UMUM, quota >= 2, estimated ratio < 15 : 1) with score 40% quota + 30% fewer majors + 30% estimated ratio, plus methodology and per-agency distribution. Current result: 28 formations / 1.033 kursi / 7 instansi (candidate pool with diversity caps exhausted before 30). Clearly labeled as the site's model, **not official BKN**.
- **Pantau formasi pilihan** - `/pantau/psti-ma-ri/`: dedicated tracker for **Penata Kelola Sistem dan Teknologi Informasi (JP4291350), Mahkamah Agung RI** (id `71048d33-626f-4f08-a5a0-8adad177fdb1`, UMUM, 632 kursi, 6 jurusan, fokus `< 10`, usia 18-35, gaji Rp 7.661.700-Rp 8.295.700). Shows official BKN agency-level MA RI numbers (116.385 pelamar / 94.542 submit at 24 Dec 2026 13.15 WIB), 14-release MA RI history, site-model share estimate for the 632-seat formation (≈ 12,1 : 1 submit/kursi, Moderat) clearly labeled as estimate/not official BKN, sibling Disabilitas formation (84 kursi, estimate 91,0, Sangat ketat), deadline extension to 27 Dec 2026, and links to detail/rasio/rekomendasi. Linked from header, footer, home teaser, `/rasio-pelamar/` (rasio-informatika card), and the PSTI detail page.
- **Rasio pelamar (23 instansi)** - `/rasio-pelamar/`: official BKN applicant/submit counts per agency (24 Dec 2026 13.15 WIB release) + calculator, chart, 14-release history, S-1 Informatika intersection. Expanding an agency row/table card reveals (a) **Daftar formasi S-1 Informatika** at that agency sorted by loosest estimated ratio, with tier/estimate badges and a 6-item preview + "Tampilkan semua", and (b) the BKN release history panel. 9 agencies have no S-1 Informatika formations; their panel only shows history plus an explicit note.

Snapshot numbers (formations fetched 19 Dec 2026 10.03 WIB, identical to 18 Dec; re-checked 24 Dec 2026: 0 new / 0 missing, 28.683 CPNS records, 526 formations / 2.381 kebutuhan): 28.683 CPNS records → 526 formations, 2.381 kebutuhan, 14 instansi, 4 jenis formasi; 54 fokus `< 10` (826 kebutuhan, 9 instansi); 328 `< 20` (1.876 kebutuhan, 13 instansi); 332 `< 30` (1.885 kebutuhan, 13 instansi); 2 eksklusif (BIN *Penelaah Teknis Intelijen*, Kemendikdasmen *Penata Kelola Sistem dan Teknologi Informasi*); 5 tanpa uraian tugas; major count range 1-84.

Applicant ratio snapshot (24 Dec 2026 13.15 WIB): 23 instansi, 3.523.588 pelamar, 3.064.348 submit (87,0%), 142.954 kebutuhan → 24,6 : 1 pelamar/kursi, 21,4 : 1 submit/kursi, 459.240 belum submit. Category spread: longgar 0, moderat 5 (Kemdiktisaintek 14,3; Kemenag 8,9; Kejaksaan RI 8,3; Kemenhut 6,9; Kemenkes 5,8), ketat 3 (Polri 26,2; MA RI 21,3; BIN 18,5), sangat ketat 15. 14 BKN releases recorded (1-24 Dec 2026, excluding 20 Dec); 20 Dec 12.30 WIB release (2.888.265 / 2.109.542) remains research-only, not in JSON, because its full 23-agency table was not found. Registration extended to **27 Dec 2026 23.59 WIB** (BKN letter `9002/B-KS.04.01/SD/K/2026` dated 21 Dec 2026, announced via BKN Instagram `https://www.instagram.com/p/DhNEoM0T-u3/`); administrative results 5-8 Jan 2027; full later schedule per the letter: SKD 2-21 Feb 2027, SKD results 1-7 Mar 2027, SKB 30 Mar-6 Apr 2027, final CPNS results 15-20 Apr 2027. JSON has a `jadwal` block (`pendaftaran_tutup`, `label`, `catatan`, `hasil_seleksi_administrasi`, `catatan_hasil`, `sumber_url`). Source: BKN Instagram infographic + media transcripts of the 24 Dec 13.15 WIB release (detikJogja/detik.com top-10 + analitica.id full 23-row table; sum of rows matches national totals exactly).

## Commands

- `npm run verify:data` - **121 assertions** over `data/` (counts, exact-token membership, flag consistency, per-instansi figures, raw snapshot, applicant-ratio dataset consistency, tier counts, estimate model spot checks, recommendation composition, data freshness). Run before every build/claim.
- `npm run lint` — eslint (includes `@next/next/no-html-link-for-pages`: use `next/link` for internal routes, including `/#...` and `/rekomendasi/`).
- `npm run build` — static export to `out/`; **534 pages** (526 SSG detail pages + home + `/s1-informatika/` + `/rekomendasi/` + `/rasio-pelamar/` + `/pantau/psti-ma-ri/` + 404 etc.), takes ~1,5–5 minutes. Do not interrupt or run other heavy commands during build.
- `npm run preview` — `npx serve out`.
- `npm run scrape` — re-fetch official API and rewrite `data/`.

## Data rules (do not drift)

- Source endpoints: `https://api-rekrutmen.bkn.go.id/portal/api/event` and `.../portal/api/spf/{event_id}`. Target event `01a1f6d0-b9de-7098-8ffc-ea929f5ad285` ("Seleksi CASN Nasional 2026"), `jenis_pengadaan === "CPNS"` only.
- Matching is **exact token** on `nama_pendidikan.split("|")`; never switch to substring/fuzzy matching and never merge `S-1 TEKNIK INFORMATIKA`, `S-1 ILMU INFORMATIKA`, `S-1 SISTEM INFORMASI`, etc.
- `jumlah_jurusan` = length of unique tokens (includes D-IV when listed). `fokus_kurang_dari_10` = `1..9`. `hanya_s1_informatika` = tokens `=== ["S-1 INFORMATIKA"]`.
- Never hand-edit files in `data/`; change `scripts/scrape.mjs` and re-run. `scripts/verify-data.mjs` hardcodes snapshot expectations on purpose — update it and any editorial copy quoting snapshot numbers after a re-scrape.
- `data/statistik-pelamar-cpns-2026.json` is a **hand-transcribed** dataset (no public BKN applicant-statistics API exists; no valid unofficial per-formation applicant API either). Pelamar/submit come from BKN Instagram infographics (@bkngoidofficial); kebutuhan per instansi is derived from the official SPF API and must stay in sync with `data/cpns-2026-s1-informatika.json`. Its riwayat arrays were reconciled so per-instansi sums per date equal the national release totals.
- Ratio semantics: `rasioPelamar = pelamar / kebutuhan`, `rasioSubmit = submit / kebutuhan`, both rounded to 1 decimal; `% submit = submit / pelamar`. Kategori keketatan thresholds (0–4,9 / 5,0–14,9 / 15,0–29,9 / ≥30,0) are **this site's own classification**, not BKN's — always label them as such. There is no official per-formation applicant data; never invent or present one unlabeled.
- UI numbers should come from `getStats()` / tier / recommendation loaders, not literals. Known literals to check after re-scrape: "5 formasi tanpa uraian tugas" and "1–84 jurusan" in home/fokus copy.

## Model estimasi & rekomendasi (site model — always label "estimasi/bukan resmi BKN")

- Source of truth: `src/lib/estimasi.ts` + `src/lib/tier.ts`; loaders in `src/lib/data.ts`; verify mirrors the math in `scripts/verify-data.mjs` section 7. Any change to weights, anchors, filters, or tie-breaks requires updating both and re-running `npm run verify:data`.
- **Estimasi per formasi** (all 526): relative within an agency. `est_i = R_instansi x (m_i / q_i) / (Σm / Σq)`, `R_instansi = submit/kebutuhan` (official, rounded ratio), `m = jumlah_jurusan`, `q = jumlah`. `Σm/Σq` is quota-weighted across **all** S-1 Informatika formations at that agency (including non-UMUM). Category uses `kategoriKeketatan(est_i)` which rounds to 1 decimal first. Range 0,4-2.942,6 : 1 (highest Kemenkum *Pranata Komputer Ahli Pertama*, q=3, m=13). Display as `≈ x : 1` + badge + "est." label.
- **Recommendation pool**: `jenis_formasi === "UMUM" && jumlah >= 2 && est > 0 && estRasioBulat < 15` → **112 formations** (7 agencies).
- **Anchors** computed from the full 526 dataset: `maxKuota = 632`, `minJurusan = 1`, `maxJurusan = 84`, `rasioMin = 0,5`, `rasioMaks = 30`.
  - `sKuota = 100·ln(1+q)/ln(1+maxKuota)`
  - `sJurusan = 100·(ln(maxJurusan+1) − ln(m+1)) / (ln(maxJurusan+1) − ln(minJurusan+1))`
  - `sRasio = clamp(100·(ln(rasioMaks) − ln(est)) / (ln(rasioMaks) − ln(rasioMin)), 0, 100)`
  - `total = 0,4·sKuota + 0,3·sJurusan + 0,3·sRasio`
- **Tie-break**: total desc → `jumlah` desc → `jumlah_jurusan` asc → `estRasio` asc → `nama_jabatan.localeCompare(..., "id")` → `id.localeCompare`.
- **Diversity**: max 5 per `(instansi + nama_jabatan)`, max 8 per instansi; take in order until 30. Verified result on 24 Dec 13.15 WIB stats: 28 formations (pool candidates meeting diversity caps exhaust before target 30), 1.033 kursi, 7 agencies (Kemendiktisaintek 8, Kemenhut 8, BGN 4, BPS 5, Kemendikdasmen 1, MA RI 1, Kejaksaan RI 1), estimates 0,4-14,7, quota 2-632, q>=10: 9, q>=5: 11, tier `<10`: 11, `<20`: 18, `<30`: 19, exclusive: 0. Top 5: MA RI *Penata Kelola Sistem dan Teknologi Informasi* q=632 m=6 est=12,1 skor=66,6; Kemendiktisaintek *Analis Kerja Sama Ahli Pertama* q=10 m=5 est=0,4 skor=66,1; Kejaksaan RI *Sandiman Ahli Pertama* q=226 m=13 est=3,2 skor=64,5; Kemendiktisaintek *Pranata Komputer Ahli Pertama* q=3 m=2 est=0,6 skor=64,3 (Universitas Mulawarman); BGN *Pranata Komputer Ahli Pertama* q=18 m=9 est=3,3 skor=51,6. MA RI UMUM 632 est 12,1 (Moderat, faktor 0,5665); MA RI Disabilitas 84 est 91,0 (Sangat ketat).

## Architecture notes

- `src/lib/data.ts` is server-only (`node:fs`, reads `data/...json`, module caches). Loaders: `getStats()`, `getCardSummaries()` (no `pendidikan`), `getFormasiById()`, `getFormasiTerkait()`, `getTierSummaries(tier="lt30")`, `getTierStats()`, `getEstimasiFormasi()`, `getEstimasiFormasiById()`, `getRekomendasiFormasi()`, `getFormasiInformatikaPerInstansi()`, `getFokusSummaries()` (= `getTierSummaries("lt10")`), plus statistik loaders.
- `src/lib/rasio.ts` holds ratio math (`hitungRasio`, `hitungPersen`, `bulat1`, `kategoriKeketatan`, `hitungStatistikInstansi`, `hitungStatistikNasional`, `gabungIrisanInformatika`) and is shared by server and client components.
- `src/lib/tier.ts` holds `TierKode` (`lt10`/`lt20`/`lt30`), `TIER_LIST`, `infoTier`, `tierJurusan`, `tierLabel`, `cocokTier`, `TierStat`, `hitungTierStats`. Tier counts: `<10` 54/826/9, `<20` 328/1.876/13, `<30` 332/1.885/13.
- Home sends **526 card summaries without `pendidikan`** (`getCardSummaries()`) to keep payload small; `/s1-informatika/` sends all **332 formations in tier `<30`** (with `pendidikan` tokens for chips) so switching tiers is instant client-side — payload is ~666 KB JSON, acceptable; detail pages are full records. `FormasiCardData.pendidikan` is optional.
- Client components: `site-header.tsx`, `formation-explorer.tsx`, `fokus-explorer.tsx`, `explorer-ui.tsx`, `rasio-kalkulator.tsx`, `rasio-explorer.tsx`, `rekomendasi-daftar.tsx`. Everything else is a server component. Filtering/sorting/pagination/tier switching live in client state (no URL params).
- Home explorer category chips: Semua, `< 30`, `< 20`, Fokus `< 10`, Hanya S-1 Informatika; each shows dynamic counts from `counts`.
- `/s1-informatika/` page: server passes `tierSummaries`, `tierStats`, `fokusStats`, `homeStats`; `FokusExplorer` defaults `DEFAULT_TIER="lt10"`, `DEFAULT_SORT="kebutuhan"`; `FokusHero` (4 stats + 5-step diagram 526 → `<30` → `<20` → `<10` → eksklusif), `FokusKriteria`, `FokusDistribusi`, and a 2-card banner linking `/rasio-pelamar/` and `/rekomendasi/`.
- `/rekomendasi/` page: `rekomendasi-hero`, `rekomendasi-kriteria` (4 model steps + per-agency distribution), `rekomendasi-daftar` (client; agency filter chips, ranked cards — 28 at current stats — with 3 score component bars, tier/estimate badges, detail link via stretched `next/link`), `rekomendasi-metodologi` (formula, anchors, limitations, cross-links). `RekomendasiKriteria` takes `totalFormasi` from meta instead of hardcoding; page metadata and header/footer counts are computed from `getRekomendasiFormasi()`.
- `/rasio-pelamar/` sections: `rasio-hero`, `rasio-kalkulator` (client, manual input + agency prefill, honest "Tanpa submit" state), `rasio-peta`, `rasio-explorer` (client, search/category chips/sort, expandable row/card: per-agency S-1 Informatika formation list sorted by estimate asc + history; `bisaBuka` is true if either data exists; `DetailPanel`/`FormasiInstansiPanel`/`RiwayatPanel`), `rasio-riwayat`, `rasio-informatika` (links to `/rekomendasi/`, focus page, home, calculator), `rasio-metodologi`.
- `site-header.tsx`: desktop nav `lg:flex` with Semua Formasi, Fokus Jurusan (badge = `<30` count 332), Rekomendasi {rekomendasiCount} (prop from layout, currently 28), Rasio Pelamar, Pantau MA RI, Cara Baca Data; Portal SSCASN button at `xl:inline-flex` (to avoid overflow at 1024); mobile menu includes the same links + count badges. Active states tracked via `usePathname` for `/s1-informatika`, `/rekomendasi`, `/rasio-pelamar`, `/pantau`.
- Detail pages show a `Rasio instansi` panel via `getStatistikInstansiByNama()`.
- Static export constraints: `output: "export"`, `trailingSlash: true`, `dynamicParams = false`, `generateStaticParams` for detail pages; no server actions, route handlers, or `cacheComponents`.
- Tailwind v4 via `@tailwindcss/turbopack` loader in `next.config.ts`; tokens live in `@theme` in `src/app/globals.css` (paper/ink/lime palette, Instrument Serif + Plus Jakarta Sans + JetBrains Mono).
- Links between pages use `next/link` with trailing slashes (`/s1-informatika/`, `/rekomendasi/`, `/rasio-pelamar/`, `/formasi/${id}/`); in-page anchors `#jelajah`, `#metodologi`, `#daftar-rekomendasi`, `#metodologi-rekomendasi`, `#metodologi-rasio`, `#daftar-fokus`; header/footer links to home sections use `/#...`. Same-page hash links may be plain `<a href="#...">`.

## QA / definition of done

- `npx tsc --noEmit`, `npm run verify:data`, `npm run lint`, `npm run build` all pass; `out/` has `index.html`, `s1-informatika/index.html`, `rekomendasi/index.html`, `rasio-pelamar/index.html`, `pantau/psti-ma-ri/index.html`, 526 `formasi/*/index.html`, `404.html`, `icon.svg`.
- Real-browser check against static `out/` (via custom `%TEMP%\opencode\serve-cpns.mjs` or `npx serve out`): desktop 1440 + mobile 390 + tablet 768/1024, with no horizontal overflow and no console errors. Cover: home explorer (search/filter/tier chips/sort/pagination/empty state), `/s1-informatika/` tier switching `<10`/`<20`/`<30` + exclusive toggle + sort by kebutuhan + payload/UX, `/rekomendasi/` 28 cards + agency filter + top-1 MA RI + score bars, `/rasio-pelamar/` expanded rows showing formations (e.g. Kemenhut 260, "Tampilkan semua", BGN formations with estimates, no-formation agency message like Kemenkes) + history, calculator states, mobile menu, detail pages (84 majors and exclusive), 404, nav anchors, 0 broken internal links (use `%TEMP%\opencode\check-links.mjs` against static server).
- Shut down any dev/static server after QA.
- Report honestly in Indonesian: data is a snapshot (formations 19 Dec, re-checked 24 Dec; applicant stats 24 Dec 2026 13.15 WIB), site is unofficial, estimates/scores/categories are the site's own model, no official per-formation applicant data exists. Do not claim visual QA without a browser screenshot pass.

## Gotchas

- `npx serve` is not a dependency; it is fetched on demand. Use `%TEMP%\opencode\serve-cpns.mjs` if offline.
- Do not use `<a href="/...">` for internal routes (lint fails). External links (SSCASN, BKN APIs) use `<a target="_blank" rel="noopener noreferrer">`.
- `next dev` may re-add the generated Next.js blocks at the top of this file; keep them.
- Build with 7 workers can spike memory/CPU; avoid running other heavy commands during `next build`.
- Do not confuse rasio submit (used for kategori & estimasi, matching BKN infographic ratios) with rasio pelamar; both are shown, but labels must be explicit. Other sites (e.g. analitica.id) may show "Persaingan" based on pelamar; this site intentionally uses submit for kategori.
