import Link from "next/link";
import { ArrowUpRight, GraduationCap, Info } from "lucide-react";
import { getRekomendasiFormasi } from "@/lib/data";
import type { StatistikInstansiLengkap } from "@/lib/rasio";
import { bulat1 } from "@/lib/rasio";
import {
  formatNumber,
  formatRasio,
  kategoriBadgeClass,
  kategoriDotClass,
} from "@/lib/format";

export function RasioInformatika({
  instansi,
}: {
  instansi: StatistikInstansiLengkap[];
}) {
  const relevan = instansi
    .filter((row) => row.informatika)
    .sort(
      (a, b) =>
        (b.informatika?.formasi ?? 0) - (a.informatika?.formasi ?? 0) ||
        b.rasioSubmit - a.rasioSubmit,
    );
  const totalFormasi = relevan.reduce(
    (sum, row) => sum + (row.informatika?.formasi ?? 0),
    0,
  );
  const totalKebutuhan = relevan.reduce(
    (sum, row) => sum + (row.informatika?.kebutuhan ?? 0),
    0,
  );
  const totalFokus = relevan.reduce(
    (sum, row) => sum + (row.informatika?.fokus ?? 0),
    0,
  );
  const rekomendasi = getRekomendasiFormasi().ringkasan;

  return (
    <section className="border-b border-ink/10 bg-paper py-14 md:py-20">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-moss">
              Irisan S-1 Informatika
            </p>
            <h2 className="mt-3 max-w-[40rem] text-balance text-[2rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[2.55rem]">
              {relevan.length} instansi punya formasi{" "}
              <span className="font-display font-normal italic text-ink-soft">
                S-1 Informatika.
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-[1.75] text-ink-soft md:text-right">
            Rasio di bawah tetap rasio seluruh instansi, bukan khusus formasi
            S-1 Informatika — angka pelamar per formasi belum dirilis BKN.
          </p>
        </div>

        <div className="mt-9 grid gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-6">
          <div className="min-w-0 rounded-[28px] border border-ink/10 bg-cream p-5 shadow-panel sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="flex items-center gap-2 text-[15px] font-extrabold tracking-[-0.02em] text-ink">
                  <GraduationCap
                    size={17}
                    className="text-moss"
                    aria-hidden="true"
                  />
                  Instansi dengan formasi S-1 Informatika
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">
                  Diurutkan dari jumlah formasi S-1 Informatika terbanyak. Rasio
                  adalah rasio instansi secara keseluruhan.
                </p>
              </div>
              <span className="rounded-full border border-ink/10 bg-paper px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-ink-soft">
                {formatNumber(totalFormasi)} formasi
              </span>
            </div>

            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse text-left text-[13px]">
                <caption className="sr-only">
                  Instansi yang membuka formasi S-1 Informatika beserta rasio
                  instansinya
                </caption>
                <thead>
                  <tr className="border-b border-ink/10 font-mono text-[9px] uppercase tracking-[0.12em] text-moss">
                    <th scope="col" className="py-3 pr-4 font-bold">
                      Instansi
                    </th>
                    <th scope="col" className="py-3 pr-4 text-right font-bold">
                      Formasi S-1
                    </th>
                    <th scope="col" className="py-3 pr-4 text-right font-bold">
                      Kebutuhan S-1
                    </th>
                    <th scope="col" className="py-3 pr-4 text-right font-bold">
                      Fokus &lt; 10
                    </th>
                    <th scope="col" className="py-3 pr-4 text-right font-bold">
                      Rasio submit
                    </th>
                    <th scope="col" className="py-3 text-right font-bold">
                      Kategori
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {relevan.map((row) => (
                    <tr
                      key={row.singkat}
                      className="border-b border-ink/5 last:border-0"
                    >
                      <th scope="row" className="py-3.5 pr-4 text-left">
                        <span className="block text-[13px] font-extrabold leading-snug tracking-[-0.01em] text-ink">
                          {row.singkat}
                        </span>
                        <span className="mt-0.5 block max-w-[220px] truncate text-[11px] font-normal text-ink-soft" title={row.nama}>
                          {row.nama}
                        </span>
                      </th>
                      <td className="py-3.5 pr-4 text-right font-mono text-[12px] font-bold text-ink">
                        {row.informatika?.formasi ?? 0}
                      </td>
                      <td className="py-3.5 pr-4 text-right font-mono text-[12px] font-bold text-ink">
                        {formatNumber(row.informatika?.kebutuhan ?? 0)}
                      </td>
                      <td className="py-3.5 pr-4 text-right font-mono text-[12px] text-ink-soft">
                        {row.informatika?.fokus ? (
                          row.informatika.fokus
                        ) : (
                          <span className="text-moss">—</span>
                        )}
                      </td>
                      <td className="py-3.5 pr-4 text-right font-mono text-[12px] font-bold text-ink">
                        {formatRasio(bulat1(row.rasioSubmit))}
                      </td>
                      <td className="py-3.5 text-right">
                        <span
                          className={[
                            "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold leading-none",
                            kategoriBadgeClass(row.kategori),
                          ].join(" ")}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${kategoriDotClass(row.kategori)}`}
                            aria-hidden="true"
                          />
                          {row.kategoriLabel}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-ink/10 bg-paper/55 px-4 py-3.5 text-[12px] leading-relaxed text-ink-soft">
              <Info
                size={14}
                className="mt-0.5 shrink-0 text-moss"
                aria-hidden="true"
              />
              <p>
                {(() => {
                  const ketat = [...relevan]
                    .sort((a, b) => b.rasioSubmit - a.rasioSubmit)
                    .slice(0, 2);
                  if (ketat.length === 0) return null;
                  const daftar = ketat
                    .map(
                      (row) =>
                        `${row.singkat} (${formatRasio(bulat1(row.rasioSubmit))}, ${row.informatika?.formasi ?? 0} formasi)`,
                    )
                    .join(" dan ");
                  return (
                    <>
                      Instansi dengan rasio submit paling tinggi di antara
                      daftar ini — {daftar} — tetap membuka formasi S-1
                      Informatika. Rasio instansi tidak bisa dipakai untuk
                      menebak persaingan di satu formasi S-1 Informatika.
                    </>
                  );
                })()}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <div className="rounded-[28px] border border-ink/10 bg-cream p-5 shadow-panel sm:p-7">
              <p className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-moss">
                Ringkasan S-1 Informatika
              </p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {[
                  {
                    label: "Instansi",
                    value: String(relevan.length),
                    sub: `dari ${instansi.length} instansi di tabel rasio`,
                  },
                  {
                    label: "Formasi S-1",
                    value: formatNumber(totalFormasi),
                    sub: "menerima S-1 INFORMATIKA",
                  },
                  {
                    label: "Kebutuhan S-1",
                    value: formatNumber(totalKebutuhan),
                    sub: "kursi khusus S-1 Informatika",
                  },
                  {
                    label: "Fokus < 10 jurusan",
                    value: formatNumber(totalFokus),
                    sub: "pilihan jurusan paling sedikit",
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-ink/10 bg-paper/55 p-4"
                  >
                    <p className="font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-moss">
                      {item.label}
                    </p>
                    <p className="mt-1.5 font-display text-[2rem] leading-[0.9] tracking-[-0.02em] text-ink">
                      {item.value}
                    </p>
                    <p className="mt-1.5 text-[10px] leading-snug text-ink-soft">
                      {item.sub}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-col gap-2.5">
                <Link
                  href="/pantau/psti-ma-ri/"
                  className="group inline-flex h-11 items-center justify-between gap-2 rounded-full bg-lime px-4 text-xs font-bold text-ink transition-colors hover:bg-lime-soft"
                >
                  Pantau formasi PSTI MA RI · 632 kursi
                  <ArrowUpRight
                    size={14}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
                <Link
                  href="/rekomendasi/"
                  className="group inline-flex h-11 items-center justify-between gap-2 rounded-full bg-ink px-4 text-xs font-bold text-cream transition-colors hover:bg-forest-light"
                >
                  Lihat {rekomendasi.total} formasi rekomendasi
                  <ArrowUpRight
                    size={14}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
                <Link
                  href="/s1-informatika/"
                  className="group inline-flex h-11 items-center justify-between gap-2 rounded-full border border-ink/15 bg-cream/70 px-4 text-xs font-bold text-ink transition-colors hover:border-ink/35 hover:bg-cream"
                >
                  Buka halaman fokus jurusan
                  <ArrowUpRight
                    size={14}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
                <Link
                  href="/#jelajah"
                  className="group inline-flex h-11 items-center justify-between gap-2 rounded-full border border-ink/15 bg-cream/70 px-4 text-xs font-bold text-ink transition-colors hover:border-ink/35 hover:bg-cream"
                >
                  Jelajahi semua formasi S-1 Informatika
                  <ArrowUpRight
                    size={14}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>
            </div>

            <div className="rounded-[28px] border border-ink/10 bg-ink p-5 text-cream shadow-[0_30px_60px_-38px_rgba(16,42,34,0.8)] sm:p-7">
              <p className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-lime">
                Kenapa tidak ada rasio per formasi?
              </p>
              <p className="mt-3 text-[13px] leading-[1.75] text-cream/70">
                BKN hanya merilis jumlah pelamar dan submit{" "}
                <strong className="font-bold text-cream">per instansi</strong>{" "}
                lewat infografis resminya. Tidak ada rilis resmi yang memuat
                jumlah pelamar per jabatan, formasi, atau jurusan — dan API
                portal rekrutmen BKN tidak menyediakan data pelamar sama sekali.
              </p>
              <p className="mt-3 text-[13px] leading-[1.75] text-cream/70">
                Karena itu halaman ini tidak mengarang rasio per formasi. Untuk
                formasi yang kamu incar, isi jumlah pendaftar yang kamu lihat di
                SSCASN ke kalkulator di atas. Sebagai gambaran relatif, panel
                daftar formasi di tabel atas dan halaman{" "}
                <Link
                  href="/rekomendasi/"
                  className="font-bold text-lime underline decoration-lime/40 underline-offset-2 hover:decoration-lime"
                >
                  {rekomendasi.total} formasi rekomendasi
                </Link>{" "}
                memakai estimasi yang jelas berlabel “estimasi”, bukan angka
                resmi BKN.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
