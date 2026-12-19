import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  Filter,
  Star,
} from "lucide-react";
import type { FormasiCardData } from "@/lib/types";
import type { Stats } from "@/lib/stats";
import { formatNumber } from "@/lib/format";

export function HomeInsights({
  stats,
  exclusive,
}: {
  stats: Stats;
  exclusive: FormasiCardData[];
}) {
  const maxBucket = Math.max(
    ...stats.fokusByJurusan.map((bucket) => bucket.formasi),
    1,
  );
  const topKebutuhan = stats.byInstansiKebutuhan.slice(0, 3);
  const maxKebutuhan = Math.max(
    ...topKebutuhan.map((row) => row.kebutuhan),
    1,
  );
  const top = stats.byInstansiKebutuhan[0];

  return (
    <section className="relative border-b border-ink/10 bg-paper py-14 md:py-20">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-moss">
              Ringkasan cepat
            </p>
            <h2 className="mt-3 max-w-[42rem] text-balance text-[2rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[2.55rem]">
              Tiga hal yang perlu kamu tahu{" "}
              <span className="font-display font-normal italic text-ink-soft">
                sebelum memilih.
              </span>
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-ink-soft md:text-right">
            Angka kunci dari {formatNumber(stats.totalFormasi)} formasi S-1
            Informatika di CPNS 2026.
          </p>
        </div>

        <div className="mt-9 grid gap-4 lg:grid-cols-3 lg:gap-5">
          <article className="card-lift relative flex flex-col overflow-hidden rounded-[26px] border border-ink/10 bg-lime p-6 text-ink shadow-card sm:p-7">
            <div
              aria-hidden="true"
              className="bg-hatch pointer-events-none absolute inset-0 opacity-60"
            />
            <div className="relative flex items-center justify-between gap-3">
              <span className="rounded-full border border-ink/15 bg-cream/45 px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.14em]">
                01 · Paling terarah
              </span>
              <Filter size={16} strokeWidth={2.4} aria-hidden="true" />
            </div>

            <div className="relative mt-5 flex items-end gap-3">
              <span className="font-display text-[5.7rem] leading-[0.74] tracking-[-0.03em] text-ink">
                {stats.totalFokus}
              </span>
              <span className="pb-1 text-sm font-extrabold leading-snug">
                formasi
                <br />
                fokus
              </span>
            </div>

            <h3 className="relative mt-5 text-[19px] font-extrabold leading-snug tracking-[-0.02em] text-ink">
              Membuka kurang dari 10 pilihan jurusan.
            </h3>
            <p className="relative mt-2 text-[13px] leading-relaxed text-ink/70">
              Paling spesifik untuk S-1 Informatika, dengan total{" "}
              {formatNumber(stats.kebutuhanFokus)} kebutuhan di{" "}
              {stats.instansiFokus} instansi.
            </p>

            <div className="relative mt-auto pt-6">
              <div className="flex items-end gap-1.5" aria-hidden="true">
                {stats.fokusByJurusan.map((bucket) => (
                  <div
                    key={bucket.jumlah_jurusan}
                    className="flex flex-1 flex-col items-center gap-1.5"
                  >
                    <span className="font-mono text-[9px] font-bold text-ink/70">
                      {bucket.formasi}
                    </span>
                    <div className="flex h-14 w-full items-end">
                      <span
                        className="block w-full rounded-t-[4px] bg-ink"
                        style={{
                          height: `${Math.max(8, Math.round((bucket.formasi / maxBucket) * 100))}%`,
                        }}
                      />
                    </div>
                    <span className="font-mono text-[9px] font-semibold text-ink/55">
                      {bucket.jumlah_jurusan}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-1.5 text-[10px] font-semibold text-ink/55">
                Jumlah formasi per pilihan jurusan (1–9)
              </p>

              <Link
                href="/s1-informatika/"
                className="group mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-xs font-bold text-cream transition-colors hover:bg-forest-light"
              >
                Buka halaman fokus
                <ArrowUpRight
                  size={14}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </article>

          <article className="card-lift relative flex flex-col overflow-hidden rounded-[26px] bg-ink p-6 text-cream shadow-[0_30px_60px_-38px_rgba(16,42,34,0.8)] sm:p-7">
            <div
              aria-hidden="true"
              className="bg-dotgrid-light pointer-events-none absolute inset-0 opacity-25"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-lime/15 blur-3xl"
            />

            <div className="relative flex items-center justify-between gap-3">
              <span className="rounded-full border border-cream/15 bg-cream/[0.06] px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-cream/70">
                02 · Paling eksklusif
              </span>
              <Star
                size={16}
                strokeWidth={2.2}
                fill="currentColor"
                className="text-lime"
                aria-hidden="true"
              />
            </div>

            <div className="relative mt-5 flex items-end gap-3">
              <span className="font-display text-[5.7rem] leading-[0.74] tracking-[-0.03em] text-lime">
                {stats.totalEksklusif}
              </span>
              <span className="pb-1 text-sm font-extrabold leading-snug text-cream">
                formasi
                <br />
                eksklusif
              </span>
            </div>

            <h3 className="relative mt-5 text-[19px] font-extrabold leading-snug tracking-[-0.02em] text-cream">
              Hanya menerima S-1 Informatika, tanpa jurusan lain.
            </h3>
            <p className="relative mt-2 text-[13px] leading-relaxed text-cream/60">
              Peluang paling tepat sasaran. Keduanya juga sudah masuk kategori
              fokus &lt; 10 jurusan.
            </p>

            <div className="relative mt-auto space-y-2.5 pt-6">
              {exclusive.map((item) => (
                <Link
                  key={item.id}
                  href={`/formasi/${item.id}/`}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-cream/10 bg-cream/[0.06] p-3.5 transition-colors hover:border-lime/40 hover:bg-cream/[0.1]"
                >
                  <span className="min-w-0">
                    <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-lime">
                      <span>{item.instansi_singkat}</span>
                      <span
                        className="h-1 w-1 rounded-full bg-cream/30"
                        aria-hidden="true"
                      />
                      <span className="text-cream/45">
                        {item.jenis_formasi_label}
                      </span>
                    </span>
                    <span className="mt-1 block text-[13px] font-bold leading-snug text-cream">
                      {item.nama_jabatan}
                    </span>
                  </span>
                  <ArrowUpRight
                    size={15}
                    aria-hidden="true"
                    className="shrink-0 text-cream/50 transition-colors group-hover:text-lime"
                  />
                </Link>
              ))}
            </div>
          </article>

          <article className="card-lift relative flex flex-col overflow-hidden rounded-[26px] border border-ink/10 bg-cream p-6 text-ink shadow-card sm:p-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-amber/15 blur-3xl"
            />
            <div className="relative flex items-center justify-between gap-3">
              <span className="rounded-full border border-ink/15 bg-paper px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                03 · Peluang terbesar
              </span>
              <Building2
                size={16}
                strokeWidth={2.2}
                className="text-ink-soft"
                aria-hidden="true"
              />
            </div>

            <div className="relative mt-5 flex items-end gap-3">
              <span className="font-display text-[5.7rem] leading-[0.74] tracking-[-0.03em] text-ink">
                {formatNumber(top.kebutuhan)}
              </span>
              <span className="pb-1 text-sm font-extrabold leading-snug text-ink">
                kebutuhan
                <br />
                terbesar
              </span>
            </div>

            <h3 className="relative mt-5 text-[19px] font-extrabold leading-snug tracking-[-0.02em] text-ink">
              {top.instansi}
            </h3>
            <p className="relative mt-2 text-[13px] leading-relaxed text-ink-soft">
              Berasal dari {top.formasi} formasi. Tiga instansi dengan kebutuhan
              terbanyak:
            </p>

            <div className="relative mt-auto space-y-3.5 pt-6">
              {topKebutuhan.map((row) => (
                <div key={row.instansi}>
                  <div className="flex items-center justify-between gap-3 text-[12px]">
                    <span
                      className="truncate font-bold text-ink"
                      title={row.instansi}
                    >
                      {row.instansi}
                    </span>
                    <span className="shrink-0 font-mono text-[11px] font-bold text-ink">
                      {formatNumber(row.kebutuhan)}
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-paper-deep">
                    <span
                      className={[
                        "block h-full rounded-full",
                        row.instansi === top.instansi ? "bg-ink" : "bg-moss/55",
                      ].join(" ")}
                      style={{
                        width: `${Math.max(4, Math.round((row.kebutuhan / maxKebutuhan) * 100))}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
