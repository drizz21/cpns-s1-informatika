import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  CircleSlash,
  GraduationCap,
  Layers,
  ListFilter,
  Star,
} from "lucide-react";
import type { FormasiSummary } from "@/lib/types";
import type { TierStat } from "@/lib/tier";
import { formatNumber } from "@/lib/format";

const SIMILAR_MAJORS = [
  "S-1 TEKNIK INFORMATIKA",
  "S-1 ILMU INFORMATIKA",
  "S-1 SISTEM INFORMASI",
  "S-1 TEKNOLOGI INFORMASI",
];

export function FokusKriteria({
  totalFormasi,
  maxJurusan,
  tierStats,
  contohFokus,
  contohEksklusif,
}: {
  totalFormasi: number;
  maxJurusan: number;
  tierStats: TierStat[];
  contohFokus: FormasiSummary;
  contohEksklusif: FormasiSummary[];
}) {
  const byKode = Object.fromEntries(tierStats.map((row) => [row.kode, row]));
  const tier10 = byKode.lt10;
  const tier20 = byKode.lt20;
  const tier30 = byKode.lt30;
  const totalFokus = tier10?.formasi ?? 0;
  const totalEksklusif = contohEksklusif.length;

  const tierCards = [
    {
      kode: "lt30",
      label: "< 30 jurusan",
      rentang: "1–29 jurusan",
      stat: tier30,
      tone: "border-ink/10 bg-paper/60 text-ink",
      badge: "bg-cream text-ink-soft border border-ink/10",
    },
    {
      kode: "lt20",
      label: "< 20 jurusan",
      rentang: "1–19 jurusan",
      stat: tier20,
      tone: "border-ink/10 bg-paper/60 text-ink",
      badge: "bg-cream text-ink-soft border border-ink/10",
    },
    {
      kode: "lt10",
      label: "< 10 jurusan",
      rentang: "1–9 jurusan",
      stat: tier10,
      tone: "border-ink bg-ink text-cream",
      badge: "bg-lime text-ink",
    },
  ];

  return (
    <section className="relative border-b border-ink/10 bg-paper py-14 md:py-20">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-moss">
              Definisi, kriteria &amp; tier
            </p>
            <h2 className="mt-3 max-w-[42rem] text-balance text-[2rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[2.55rem]">
              Dua syarat, tiga tingkat{" "}
              <span className="font-display font-normal italic text-ink-soft">
                kekhususan.
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-[1.75] text-ink-soft md:text-right">
            Halaman ini tidak menampung semua {formatNumber(totalFormasi)}{" "}
            formasi S-1 Informatika. Semua yang tampil wajib lolos dua syarat
            berikut, lalu dikelompokkan ke tier &lt; 30, &lt; 20, dan &lt; 10
            jurusan.
          </p>
        </div>

        <div className="mt-9 grid gap-5 lg:grid-cols-[minmax(0,1.04fr)_minmax(0,0.96fr)] lg:gap-6">
          <div className="space-y-4">
            <article className="card-lift relative overflow-hidden rounded-[26px] border border-ink/10 bg-cream p-5 shadow-card sm:p-6">
              <div className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-ink font-mono text-[11px] font-bold text-lime">
                  01
                </span>
                <div className="min-w-0">
                  <h3 className="flex flex-wrap items-center gap-2 text-[17px] font-extrabold leading-snug tracking-[-0.02em] text-ink">
                    Wajib mencantumkan S-1 INFORMATIKA
                    <GraduationCap
                      size={17}
                      className="text-moss"
                      aria-hidden="true"
                    />
                  </h3>
                  <p className="mt-2 text-[13px] leading-[1.7] text-ink-soft">
                    Pencocokan memakai token persis, bukan kemiripan kata. Satu
                    formasi bisa memuat banyak jurusan, asalkan{" "}
                    <code className="rounded-md bg-ink px-1.5 py-0.5 font-mono text-[11px] font-bold text-lime">
                      S-1 INFORMATIKA
                    </code>{" "}
                    ada di dalamnya.
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-2xl border border-ink/10 bg-paper/70 p-4">
                <p className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-moss">
                  Dianggap cocok
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  <span className="inline-flex items-center gap-1 rounded-md bg-ink px-2.5 py-1.5 text-[10px] font-bold leading-none text-lime">
                    <Check size={11} strokeWidth={3} aria-hidden="true" />
                    S-1 INFORMATIKA
                  </span>
                </div>
                <p className="mt-4 flex items-center gap-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-moss">
                  <CircleSlash size={11} aria-hidden="true" />
                  Tidak otomatis dianggap sama
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {SIMILAR_MAJORS.map((token) => (
                    <span
                      key={token}
                      className="rounded-md border border-dashed border-ink/20 bg-white/50 px-2.5 py-1.5 text-[10px] font-semibold leading-none text-moss line-through decoration-moss/50"
                    >
                      {token}
                    </span>
                  ))}
                </div>
              </div>
            </article>

            <article className="card-lift relative overflow-hidden rounded-[26px] border border-ink/10 bg-cream p-5 shadow-card sm:p-6">
              <div className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-ink font-mono text-[11px] font-bold text-lime">
                  02
                </span>
                <div className="min-w-0">
                  <h3 className="flex flex-wrap items-center gap-2 text-[17px] font-extrabold leading-snug tracking-[-0.02em] text-ink">
                    Masuk tier &lt; 30, &lt; 20, atau &lt; 10 jurusan
                    <ListFilter
                      size={17}
                      className="text-moss"
                      aria-hidden="true"
                    />
                  </h3>
                  <p className="mt-2 text-[13px] leading-[1.7] text-ink-soft">
                    Jumlah jurusan dihitung dari banyaknya token pendidikan unik
                    di field{" "}
                    <code className="rounded bg-paper px-1.5 py-0.5 font-mono text-[11px] text-ink">
                      nama_pendidikan
                    </code>{" "}
                    yang dipisahkan tanda{" "}
                    <code className="rounded bg-paper px-1.5 py-0.5 font-mono text-[11px] text-ink">
                      |
                    </code>
                    . Jenjang D-IV ikut dihitung bila tercantum. Tier bersifat
                    kumulatif: semua formasi &lt; 10 jurusan otomatis termasuk
                    &lt; 20 dan &lt; 30.
                  </p>
                </div>
              </div>

              <div className="mt-5 grid gap-2.5 sm:grid-cols-3">
                {tierCards.map((tier) => (
                  <div
                    key={tier.kode}
                    className={`rounded-2xl border p-3.5 ${tier.tone}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.1em]">
                        {tier.label}
                      </span>
                      <Layers
                        size={13}
                        className={tier.kode === "lt10" ? "text-lime" : "text-moss"}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-2.5 flex items-baseline gap-1.5">
                      <span className="font-display text-[2.2rem] leading-[0.8] tracking-[-0.02em]">
                        {formatNumber(tier.stat?.formasi ?? 0)}
                      </span>
                      <span
                        className={`text-[10px] font-bold ${
                          tier.kode === "lt10" ? "text-cream/70" : "text-ink-soft"
                        }`}
                      >
                        formasi
                      </span>
                    </p>
                    <p
                      className={`mt-2 text-[10px] leading-relaxed ${
                        tier.kode === "lt10" ? "text-cream/65" : "text-ink-soft"
                      }`}
                    >
                      {tier.rentang} · {formatNumber(tier.stat?.kebutuhan ?? 0)}{" "}
                      kebutuhan
                      <br />
                      {tier.stat?.instansi ?? 0} instansi
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-[11px] leading-relaxed text-ink-soft">
                Selisih &lt; 30 dan &lt; 20 hanya 4 formasi (20–29 jurusan);
                lonjakan terbesar ada di antara &lt; 20 dan &lt; 10 jurusan.
                Daftar di bawah bisa disaring per tier dan diurutkan dari
                kebutuhan terbanyak.
              </p>
            </article>

            <article className="card-lift relative overflow-hidden rounded-[26px] border border-ink/10 bg-cream p-5 shadow-card sm:p-6">
              <div className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-lime font-mono text-[11px] font-bold text-ink">
                  03
                </span>
                <div className="min-w-0">
                  <h3 className="flex flex-wrap items-center gap-2 text-[17px] font-extrabold leading-snug tracking-[-0.02em] text-ink">
                    Eksklusif: hanya S-1 INFORMATIKA
                    <Star
                      size={17}
                      fill="currentColor"
                      className="text-ink"
                      aria-hidden="true"
                    />
                  </h3>
                  <p className="mt-2 text-[13px] leading-[1.7] text-ink-soft">
                    Di dalam {formatNumber(totalFokus)} formasi fokus &lt; 10
                    jurusan, ada {totalEksklusif} formasi yang daftar kualifikasi
                    pendidikannya hanya berisi S-1 INFORMATIKA — tanpa jurusan
                    lain sama sekali. Formasi seperti ini otomatis punya 1
                    pilihan jurusan dan tetap termasuk fokus.
                  </p>
                </div>
              </div>
            </article>
          </div>

          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="relative overflow-hidden rounded-[28px] bg-ink p-5 text-cream shadow-[0_36px_70px_-40px_rgba(16,42,34,0.85)] sm:p-7">
              <div
                aria-hidden="true"
                className="bg-dotgrid-light pointer-events-none absolute inset-0 opacity-20"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-lime/15 blur-3xl"
              />

              <div className="relative flex items-center justify-between gap-3">
                <span className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-lime">
                  Contoh nyata dari data
                </span>
                <span className="rounded-full border border-cream/15 bg-cream/[0.06] px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-cream/60">
                  {formatNumber(totalFokus)} dari {formatNumber(totalFormasi)}
                </span>
              </div>

              <div className="relative mt-6 rounded-2xl border border-cream/10 bg-cream p-4 text-ink sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                    {contohFokus.instansi_singkat} · {contohFokus.nama_jabatan}
                  </span>
                  <span className="rounded-full bg-lime px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.1em] text-ink">
                    {contohFokus.jumlah_jurusan} jurusan
                  </span>
                </div>
                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {contohFokus.pendidikan.map((token) => {
                    const highlight = token === "S-1 INFORMATIKA";
                    return (
                      <span
                        key={token}
                        className={[
                          "inline-flex items-center gap-1 rounded-md border px-2 py-1.5 text-[10px] font-bold leading-none",
                          highlight
                            ? "border-ink bg-ink text-lime"
                            : "border-ink/10 bg-paper/70 text-ink-soft",
                        ].join(" ")}
                      >
                        {highlight ? (
                          <Check size={10} strokeWidth={3} aria-hidden="true" />
                        ) : null}
                        {token}
                      </span>
                    );
                  })}
                </div>
                <p className="mt-4 flex items-center gap-2 border-t border-ink/10 pt-3.5 text-xs font-bold text-ink">
                  <Check
                    size={14}
                    strokeWidth={2.8}
                    className="shrink-0 text-[#3f7a4d]"
                    aria-hidden="true"
                  />
                  Lolos syarat 1 &amp; 2 — masuk tier &lt; 30, &lt; 20, dan
                  &lt; 10.
                </p>
              </div>

              <div className="relative mt-4 space-y-3">
                {contohEksklusif.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-lime/25 bg-lime/[0.09] p-4 sm:p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-cream/70">
                        {item.instansi_singkat} · {item.nama_jabatan}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-lime px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.1em] text-ink">
                        <Star size={9} fill="currentColor" aria-hidden="true" />
                        1 jurusan · eksklusif
                      </span>
                    </div>
                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {item.pendidikan.map((token) => (
                        <span
                          key={token}
                          className="inline-flex items-center gap-1 rounded-md bg-lime px-2.5 py-1.5 text-[10px] font-bold leading-none text-ink"
                        >
                          <Check size={10} strokeWidth={3} aria-hidden="true" />
                          {token}
                        </span>
                      ))}
                    </div>
                    <p className="mt-4 border-t border-cream/10 pt-3.5 text-xs font-semibold leading-relaxed text-cream/70">
                      Lolos syarat 3 — bisa disaring dengan tombol{" "}
                      <span className="font-bold text-lime">
                        Hanya S-1 Informatika
                      </span>{" "}
                      di daftar bawah.
                    </p>
                  </div>
                ))}
              </div>

              <div className="relative mt-6 flex flex-col gap-3 border-t border-cream/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs leading-relaxed text-cream/55">
                  <strong className="font-bold text-cream">
                    {formatNumber(totalFormasi - totalFokus)} formasi lainnya
                  </strong>{" "}
                  punya 10–{maxJurusan} pilihan jurusan dan tetap bisa
                  dijelajahi di beranda.
                </p>
                <Link
                  href="/#jelajah"
                  className="group inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-cream/20 px-3.5 py-2 text-xs font-bold text-cream transition-colors hover:border-lime/50 hover:text-lime sm:self-auto"
                >
                  Buka beranda
                  <ArrowUpRight
                    size={13}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
