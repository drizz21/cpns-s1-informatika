import {
  ArrowUpRight,
  CircleAlert,
  Database,
  ExternalLink,
  RefreshCw,
} from "lucide-react";
import type { DatasetMeta } from "@/lib/types";
import type { Stats } from "@/lib/stats";
import { formatNumber, formatTanggalWaktu } from "@/lib/format";

const STEPS = [
  {
    no: "01",
    title: "Ambil snapshot resmi",
    body: "Data ditarik dari API portal rekrutmen BKN untuk event Seleksi CASN Nasional 2026, lalu disaring hanya untuk jenis pengadaan CPNS.",
    metric: (_stats: Stats, meta: DatasetMeta) =>
      formatNumber(meta.ringkasan.total_formasi_cpns_nasional),
    unit: "record CPNS Nasional 2026",
  },
  {
    no: "02",
    title: "Cocokkan exact token",
    body: "Field nama_pendidikan dipecah per tanda “|”, lalu dicari token yang persis S-1 INFORMATIKA. Jurusan yang mirip tidak diikutkan.",
    metric: (stats: Stats) => formatNumber(stats.totalFormasi),
    unit: "formasi lolos exact match",
  },
  {
    no: "03",
    title: "Hitung pilihan jurusan",
    body: "Jumlah jurusan adalah banyaknya token pendidikan unik dalam satu formasi. D-IV ikut dihitung bila tercantum di data resmi.",
    metric: (stats: Stats) => formatNumber(stats.totalFokus),
    unit: "formasi fokus < 10 jurusan",
  },
  {
    no: "04",
    title: "Tandai fokus & eksklusif",
    body: "Formasi dengan 1–9 pilihan jurusan ditandai fokus. Formasi yang daftar pendidikannya hanya berisi S-1 INFORMATIKA ditandai eksklusif.",
    metric: (stats: Stats) => formatNumber(stats.totalEksklusif),
    unit: "formasi hanya S-1 Informatika",
  },
];

export function HomeMethodology({
  meta,
  stats,
}: {
  meta: DatasetMeta;
  stats: Stats;
}) {
  return (
    <section
      id="metodologi"
      className="relative scroll-mt-20 border-b border-ink/10 bg-paper py-14 md:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.92fr)] lg:gap-14">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-moss">
              Metodologi &amp; sumber data
            </p>
            <h2 className="mt-3 max-w-[34rem] text-balance text-[2rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[2.55rem]">
              Dari {formatNumber(meta.ringkasan.total_formasi_cpns_nasional)}{" "}
              formasi CPNS,{" "}
              <span className="font-display font-normal italic text-ink-soft">
                jadi {formatNumber(stats.totalFormasi)} yang relevan.
              </span>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-[1.75] text-ink-soft">
              Tidak ada data yang diketik manual. Semua angka di situs ini
              berasal dari satu snapshot API publik SSCASN BKN yang diambil pada{" "}
              <strong className="font-bold text-ink">
                {formatTanggalWaktu(meta.diambil_pada)}
              </strong>
              , lalu dinormalisasi agar mudah dibaca.
            </p>

            <ol className="mt-8 space-y-3">
              {STEPS.map((step) => (
                <li
                  key={step.no}
                  className="card-lift group grid grid-cols-[44px_minmax(0,1fr)_auto] items-start gap-4 rounded-[22px] border border-ink/10 bg-cream p-4 shadow-card hover:border-ink/25 sm:gap-5 sm:p-5"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-ink font-mono text-[11px] font-bold text-lime">
                    {step.no}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[15px] font-extrabold tracking-[-0.02em] text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-[1.65] text-ink-soft">
                      {step.body}
                    </p>
                  </div>
                  <div className="hidden text-right sm:block">
                    <span className="block font-display text-[2.1rem] leading-none text-ink">
                      {step.metric(stats, meta)}
                    </span>
                    <span className="mt-1.5 block max-w-[110px] text-[10px] font-semibold leading-snug text-moss">
                      {step.unit}
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="space-y-4 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-[26px] bg-ink p-6 text-cream shadow-[0_30px_60px_-38px_rgba(16,42,34,0.8)] sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-lime">
                  Kamus data
                </span>
                <Database
                  size={16}
                  className="text-cream/50"
                  aria-hidden="true"
                />
              </div>

              <dl className="mt-5 space-y-4">
                <div className="border-b border-cream/10 pb-4">
                  <dt className="text-[13px] font-extrabold text-cream">
                    Exact token, bukan kata kunci
                  </dt>
                  <dd className="mt-1.5 text-[13px] leading-[1.7] text-cream/60">
                    Hanya token{" "}
                    <code className="rounded bg-cream/10 px-1.5 py-0.5 font-mono text-[11px] text-lime">
                      S-1 INFORMATIKA
                    </code>{" "}
                    yang dihitung. S-1 Teknik Informatika, S-1 Ilmu Informatika,
                    S-1 Sistem Informasi, dan sejenisnya tidak otomatis masuk.
                  </dd>
                </div>
                <div className="border-b border-cream/10 pb-4">
                  <dt className="text-[13px] font-extrabold text-cream">
                    Jumlah jurusan
                  </dt>
                  <dd className="mt-1.5 text-[13px] leading-[1.7] text-cream/60">
                    Banyaknya token pendidikan unik yang dipisahkan tanda{" "}
                    <code className="rounded bg-cream/10 px-1.5 py-0.5 font-mono text-[11px] text-lime">
                      |
                    </code>{" "}
                    pada field{" "}
                    <code className="rounded bg-cream/10 px-1.5 py-0.5 font-mono text-[11px] text-lime">
                      nama_pendidikan
                    </code>
                    , termasuk D-IV bila tercantum.
                  </dd>
                </div>
                <div className="border-b border-cream/10 pb-4">
                  <dt className="text-[13px] font-extrabold text-cream">
                    Fokus &lt; 10 jurusan
                  </dt>
                  <dd className="mt-1.5 text-[13px] leading-[1.7] text-cream/60">
                    Formasi yang mencantumkan S-1 INFORMATIKA dan punya total
                    1–9 pilihan jurusan. Ada {stats.totalFokus} formasi, dengan{" "}
                    {formatNumber(stats.kebutuhanFokus)} kebutuhan di{" "}
                    {stats.instansiFokus} instansi.
                  </dd>
                </div>
                <div>
                  <dt className="text-[13px] font-extrabold text-cream">
                    Eksklusif S-1 Informatika
                  </dt>
                  <dd className="mt-1.5 text-[13px] leading-[1.7] text-cream/60">
                    Daftar kualifikasi pendidikannya hanya berisi S-1
                    INFORMATIKA, tanpa jurusan lain. Ada {stats.totalEksklusif}{" "}
                    formasi dan keduanya termasuk fokus.
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-[26px] border border-ink/10 bg-cream p-5 shadow-card sm:p-6">
              <div className="flex items-center gap-2">
                <CircleAlert
                  size={16}
                  className="text-amber"
                  aria-hidden="true"
                />
                <h3 className="text-[13px] font-extrabold uppercase tracking-[0.1em] text-ink">
                  Yang perlu diingat
                </h3>
              </div>
              <ul className="mt-4 space-y-2.5 text-[13px] leading-[1.65] text-ink-soft">
                <li className="flex gap-2.5">
                  <span
                    className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-moss"
                    aria-hidden="true"
                  />
                  <span>
                    Ini situs independen, bukan situs resmi BKN atau instansi
                    mana pun.
                  </span>
                </li>
                <li className="flex gap-2.5">
                  <span
                    className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-moss"
                    aria-hidden="true"
                  />
                  <span>
                    Angka adalah potret data saat snapshot diambil. Formasi
                    dapat dibuka, ditutup, atau diperbarui setelahnya.
                  </span>
                </li>
                <li className="flex gap-2.5">
                  <span
                    className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-moss"
                    aria-hidden="true"
                  />
                  <span>
                    Uraian tugas kosong pada 5 formasi dan ditampilkan apa
                    adanya. Persyaratan tambahan kategori disabilitas mengikuti
                    panduan resmi SSCASN.
                  </span>
                </li>
                <li className="flex gap-2.5">
                  <span
                    className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-moss"
                    aria-hidden="true"
                  />
                  <span>
                    Selalu cocokkan kode jabatan, persyaratan, dan jadwal di
                    portal SSCASN sebelum mendaftar.
                  </span>
                </li>
              </ul>
            </div>

            <div className="rounded-[26px] border border-ink/10 bg-paper-deep/50 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-moss">
                  Sumber resmi
                </span>
                <RefreshCw size={14} className="text-moss" aria-hidden="true" />
              </div>
              <div className="mt-4 grid gap-2 sm:grid-cols-3">
                <a
                  href={meta.sumber.portal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-2 rounded-xl border border-ink/10 bg-cream px-3.5 py-3 text-xs font-bold text-ink transition-colors hover:border-ink/30"
                >
                  Portal SSCASN
                  <ExternalLink
                    size={13}
                    className="text-moss transition-colors group-hover:text-ink"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href={meta.sumber.api_event}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-2 rounded-xl border border-ink/10 bg-cream px-3.5 py-3 text-xs font-bold text-ink transition-colors hover:border-ink/30"
                >
                  API event
                  <ExternalLink
                    size={13}
                    className="text-moss transition-colors group-hover:text-ink"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href={meta.sumber.api_formasi}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-2 rounded-xl border border-ink/10 bg-cream px-3.5 py-3 text-xs font-bold text-ink transition-colors hover:border-ink/30"
                >
                  API formasi
                  <ExternalLink
                    size={13}
                    className="text-moss transition-colors group-hover:text-ink"
                    aria-hidden="true"
                  />
                </a>
              </div>
              <div className="mt-3.5 flex items-start gap-2 text-[11px] leading-relaxed text-ink-soft">
                <ArrowUpRight
                  size={13}
                  className="mt-0.5 shrink-0 text-moss"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p>Event target: {meta.event.nama}</p>
                  <p className="mt-0.5 break-all font-mono text-[10px] text-moss">
                    ID {meta.event.id}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
