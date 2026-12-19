import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  CalendarDays,
  ShieldCheck,
} from "lucide-react";
import type { DatasetMeta } from "@/lib/types";
import type { Stats } from "@/lib/stats";
import { formatNumber, formatTanggal } from "@/lib/format";

export function HomeHero({
  stats,
  meta,
}: {
  stats: Stats;
  meta: DatasetMeta;
}) {
  const maxFormasi = Math.max(
    ...stats.byInstansi.map((row) => row.formasi),
    1,
  );
  const topInstansi = stats.byInstansi[0];

  return (
    <section className="relative overflow-hidden border-b border-ink/10">
      <div
        aria-hidden="true"
        className="bg-dotgrid pointer-events-none absolute inset-0 opacity-55"
        style={{
          maskImage: "linear-gradient(to bottom, black, transparent 72%)",
          WebkitMaskImage: "linear-gradient(to bottom, black, transparent 72%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-44 h-[560px] w-[560px] rounded-full bg-lime/35 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-64 h-80 w-80 rounded-full bg-sky/20 blur-[90px]"
      />

      <div className="relative mx-auto max-w-[1240px] px-5 pb-16 pt-12 md:px-8 md:pb-24 md:pt-20 lg:pb-28 lg:pt-24">
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:gap-10 xl:gap-16">
          <div className="animate-rise">
            <div className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-full border border-ink/15 bg-cream/80 py-2 pl-3 pr-4 text-[10px] font-extrabold uppercase tracking-[0.14em] text-ink-soft shadow-xs backdrop-blur">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4c9b5f] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#3f8a52]" />
              </span>
              Data resmi SSCASN
              <span className="h-3 w-px bg-ink/20" aria-hidden="true" />
              CPNS 2026
            </div>

            <h1 className="mt-6 text-balance text-[2.8rem] font-extrabold leading-[1.02] tracking-[-0.045em] text-ink sm:text-6xl lg:text-[4.25rem] xl:text-[4.9rem]">
              {formatNumber(stats.totalFormasi)} formasi CPNS terbuka untuk{" "}
              <span className="relative inline-block whitespace-nowrap font-display text-[1.1em] font-normal italic leading-[0.95] tracking-[-0.025em] text-ink">
                <span className="relative z-10">S-1 Informatika</span>
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 z-0 h-[0.2em] w-full -rotate-1 rounded-full bg-lime md:-bottom-2"
                />
              </span>
              <span className="text-coral">.</span>
            </h1>

            <p className="mt-6 max-w-[36rem] text-pretty text-[15px] leading-[1.78] text-ink-soft md:text-base">
              Semua formasi yang menerima ijazah{" "}
              <strong className="font-bold text-ink">S-1 INFORMATIKA</strong>{" "}
              di {meta.event.nama} sudah dikumpulkan, dibersihkan, dan disusun
              dalam satu tempat — lengkap sampai persyaratan dokumen.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#jelajah"
                className="group inline-flex h-[52px] items-center justify-center gap-2.5 rounded-full bg-ink px-6 text-sm font-bold text-cream transition-colors hover:bg-forest-light active:scale-[0.98]"
              >
                Jelajahi semua formasi
                <span className="grid h-7 w-7 place-items-center rounded-full bg-lime text-ink transition-transform duration-300 group-hover:translate-y-0.5">
                  <ArrowDown size={14} strokeWidth={2.6} aria-hidden="true" />
                </span>
              </a>
              <Link
                href="/s1-informatika/"
                className="group inline-flex h-[52px] items-center justify-center gap-2 rounded-full border border-ink/20 bg-cream/70 px-5 text-sm font-bold text-ink transition-colors hover:border-ink/40 hover:bg-cream active:scale-[0.98]"
              >
                <span className="font-mono text-[11px] font-bold text-coral">
                  {stats.totalFokus}
                </span>
                <span>
                  formasi{" "}
                  <span className="font-display text-[1.2em] font-normal italic">
                    fokus &lt; 10 jurusan
                  </span>
                </span>
                <ArrowUpRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-ink-soft">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck
                  size={14}
                  className="text-forest"
                  aria-hidden="true"
                />
                Sumber: SSCASN BKN
              </span>
              <span
                className="hidden h-1 w-1 rounded-full bg-moss sm:block"
                aria-hidden="true"
              />
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays size={14} aria-hidden="true" />
                Diperbarui {formatTanggal(meta.diambil_pada)}
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[460px] animate-rise [animation-delay:140ms] lg:max-w-none">
            <div className="relative overflow-hidden rounded-[30px] bg-ink p-6 text-cream shadow-[0_44px_80px_-42px_rgba(16,42,34,0.7)] sm:p-7 md:p-8">
              <div
                aria-hidden="true"
                className="bg-dotgrid-light pointer-events-none absolute inset-0 opacity-30"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-lime/20 blur-3xl"
              />

              <div className="relative">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-cream/55">
                    Ringkasan · CPNS 2026
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-cream/15 bg-cream/[0.06] px-2.5 py-1 font-mono text-[9px] font-medium uppercase tracking-[0.12em] text-lime">
                    <span
                      className="animate-pulse-soft h-1.5 w-1.5 rounded-full bg-lime"
                      aria-hidden="true"
                    />
                    Snapshot resmi
                  </span>
                </div>

                <div className="mt-6 flex items-end gap-3.5">
                  <span className="font-display text-[7.4rem] leading-[0.76] tracking-[-0.03em] text-cream sm:text-[8.4rem]">
                    {formatNumber(stats.totalFormasi)}
                  </span>
                  <span className="pb-1.5">
                    <span className="block text-sm font-extrabold text-cream">
                      formasi
                    </span>
                    <span className="mt-0.5 block text-xs leading-snug text-cream/55">
                      menerima
                      <br />
                      S-1 Informatika
                    </span>
                  </span>
                </div>

                <div className="mt-7 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-cream/10 bg-cream/[0.06] p-4">
                    <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-cream/50">
                      Total kebutuhan
                    </p>
                    <p className="mt-1.5 text-2xl font-extrabold tracking-[-0.03em] text-lime">
                      {formatNumber(stats.totalKebutuhan)}
                    </p>
                    <p className="mt-0.5 text-[11px] text-cream/50">
                      lowongan
                    </p>
                  </div>
                  <div className="rounded-2xl border border-cream/10 bg-cream/[0.06] p-4">
                    <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-cream/50">
                      Instansi
                    </p>
                    <p className="mt-1.5 text-2xl font-extrabold tracking-[-0.03em] text-cream">
                      {stats.totalInstansi}
                    </p>
                    <p className="mt-0.5 text-[11px] text-cream/50">
                      kementerian &amp; lembaga
                    </p>
                  </div>
                </div>

                <div className="mt-6 rounded-2xl border border-cream/10 bg-ink/50 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-cream/50">
                      Formasi per instansi
                    </span>
                    <span className="font-mono text-[9px] text-cream/40">
                      {stats.byInstansi.length} bar
                    </span>
                  </div>
                  <div
                    className="mt-4 flex h-14 items-end gap-[5px]"
                    aria-hidden="true"
                  >
                    {stats.byInstansi.map((row, index) => (
                      <span
                        key={row.instansi}
                        className={[
                          "block flex-1 rounded-t-[3px] transition-colors",
                          index === 0 ? "bg-lime" : "bg-cream/25",
                        ].join(" ")}
                        style={{
                          height: `${Math.max(10, Math.round((row.formasi / maxFormasi) * 100))}%`,
                        }}
                      />
                    ))}
                  </div>
                  <div className="mt-2.5 flex items-center justify-between text-[10px] text-cream/40">
                    <span>
                      Terbanyak: {topInstansi.instansi_singkat} (
                      {formatNumber(topInstansi.formasi)} formasi)
                    </span>
                    <span>{stats.totalInstansi} instansi</span>
                  </div>
                </div>
              </div>
            </div>

            <Link
              href="/s1-informatika/"
              className="group relative z-10 mx-3 -mt-7 flex items-center justify-between gap-4 rounded-[22px] border border-ink/10 bg-lime p-4 text-ink shadow-[0_24px_40px_-24px_rgba(16,42,34,0.6)] transition-transform duration-300 hover:-translate-y-1 sm:mx-5 sm:p-5"
            >
              <span className="min-w-0">
                <span className="block font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-ink/60">
                  Halaman khusus · {stats.totalFokus} formasi
                </span>
                <span className="mt-1 block font-display text-[1.75rem] leading-[1.05]">
                  Fokus &lt; 10 jurusan
                </span>
                <span className="mt-1.5 block text-[11px] font-semibold leading-relaxed text-ink/65">
                  Termasuk {stats.totalEksklusif} formasi yang hanya menerima S-1
                  Informatika.
                </span>
              </span>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink text-lime transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight size={18} aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
