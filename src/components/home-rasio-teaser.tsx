import Link from "next/link";
import { ArrowUpRight, Gauge } from "lucide-react";
import type { StatistikNasional } from "@/lib/rasio";
import { formatNumber, formatPersen, formatRasio } from "@/lib/format";

export function HomeRasioTeaser({
  nasional,
  snapshotLabel,
}: {
  nasional: StatistikNasional;
  snapshotLabel: string;
}) {
  const items = [
    {
      label: "Pelamar",
      value: formatNumber(nasional.pelamar),
      sub: `${nasional.instansi} instansi`,
    },
    {
      label: "Submit",
      value: formatNumber(nasional.submit),
      sub: formatPersen(nasional.persenSubmit),
    },
    {
      label: "Kebutuhan",
      value: formatNumber(nasional.kebutuhan),
      sub: "kursi CPNS",
    },
    {
      label: "Rasio pelamar",
      value: formatRasio(nasional.rasioPelamar),
      sub: `submit ${formatRasio(nasional.rasioSubmit)}`,
    },
  ];

  return (
    <section className="border-b border-ink/10 bg-paper-deep/55 py-10 md:py-12">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="relative overflow-hidden rounded-[28px] border border-ink/10 bg-ink p-5 text-cream shadow-[0_36px_70px_-42px_rgba(16,42,34,0.85)] sm:p-7">
          <div
            aria-hidden="true"
            className="bg-dotgrid-light pointer-events-none absolute inset-0 opacity-20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-lime/15 blur-3xl"
          />

          <div className="relative grid gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center lg:gap-10">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-lime/30 bg-lime/10 px-3 py-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-lime">
                <Gauge size={12} strokeWidth={2.6} aria-hidden="true" />
                Halaman baru · Data BKN {snapshotLabel}
              </span>
              <h2 className="mt-4 text-balance text-[1.85rem] font-extrabold leading-[1.06] tracking-[-0.035em] text-cream sm:text-[2.3rem]">
                Seberapa ketat{" "}
                <span className="font-display font-normal italic text-lime">
                  CPNS 2026?
                </span>
              </h2>
              <p className="mt-3 max-w-md text-[13px] leading-[1.75] text-cream/60">
                Rasio pelamar dan submit di {nasional.instansi} instansi,
                riwayat rilis BKN, plus kalkulator untuk menghitung keketatan
                formasi pilihanmu.
              </p>
              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
                <Link
                  href="/rasio-pelamar/"
                  className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-lime px-5 text-xs font-bold text-ink transition-colors hover:bg-lime-soft"
                >
                  Buka rasio pelamar &amp; kalkulator
                  <ArrowUpRight
                    size={14}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
                <Link
                  href="/pantau/psti-ma-ri/"
                  className="group inline-flex h-11 items-center justify-center gap-2 rounded-full border border-cream/20 bg-cream/[0.04] px-5 text-xs font-bold text-cream transition-colors hover:border-cream/40 hover:bg-cream/10"
                >
                  Pantau formasi MA RI · 632 kursi
                  <ArrowUpRight
                    size={14}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {items.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-cream/10 bg-cream/[0.05] p-4"
                >
                  <p className="font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-cream/45">
                    {item.label}
                  </p>
                  <p className="mt-1.5 font-display text-[1.9rem] leading-[0.9] tracking-[-0.02em] text-cream">
                    {item.value}
                  </p>
                  <p className="mt-1.5 text-[10px] font-semibold leading-snug text-cream/45">
                    {item.sub}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
