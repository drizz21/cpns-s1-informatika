import type { Stats } from "@/lib/stats";
import { formatNumber } from "@/lib/format";

export function InstansiMap({ stats }: { stats: Stats }) {
  const maxFormasi = Math.max(
    ...stats.byInstansi.map((row) => row.formasi),
    1,
  );
  const topFormasi = stats.byInstansi[0];
  const topKebutuhan = stats.byInstansiKebutuhan[0];

  return (
    <section className="relative border-b border-ink/10 bg-paper-deep/55 py-14 md:py-20">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-12 xl:gap-16">
          <div className="lg:sticky lg:top-24">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-moss">
              Peta instansi
            </p>
            <h2 className="mt-3 text-balance text-[2rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[2.5rem]">
              {stats.totalInstansi} instansi,{" "}
              <span className="font-display font-normal italic text-ink-soft">
                satu pintu masuk.
              </span>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-[1.75] text-ink-soft">
              Kementerian, lembaga, dan institusi negara yang membuka formasi
              untuk lulusan S-1 Informatika di CPNS 2026. Diurutkan dari jumlah
              formasi terbanyak.
            </p>

            <div className="mt-7 space-y-3">
              <div className="flex items-center justify-between gap-4 rounded-2xl border border-ink/10 bg-cream p-4 shadow-card">
                <div className="min-w-0">
                  <p className="font-mono text-[9px] font-bold uppercase tracking-[0.15em] text-moss">
                    Formasi terbanyak
                  </p>
                  <p className="mt-1.5 text-sm font-extrabold leading-snug text-ink">
                    {topFormasi.instansi}
                  </p>
                  <p className="mt-1 text-[11px] leading-relaxed text-ink-soft">
                    {formatNumber(topFormasi.kebutuhan)} kebutuhan ·{" "}
                    {topFormasi.fokus_formasi} formasi fokus &lt; 10
                  </p>
                </div>
                <span className="shrink-0 font-display text-[2.9rem] leading-none text-ink">
                  {formatNumber(topFormasi.formasi)}
                </span>
              </div>

              <div className="flex items-center justify-between gap-4 rounded-2xl bg-ink p-4 text-cream shadow-[0_24px_44px_-30px_rgba(16,42,34,0.8)]">
                <div className="min-w-0">
                  <p className="font-mono text-[9px] font-bold uppercase tracking-[0.15em] text-lime">
                    Kebutuhan terbanyak
                  </p>
                  <p className="mt-1.5 text-sm font-extrabold leading-snug text-cream">
                    {topKebutuhan.instansi}
                  </p>
                  <p className="mt-1 text-[11px] leading-relaxed text-cream/55">
                    {topKebutuhan.formasi} formasi ·{" "}
                    {topKebutuhan.fokus_formasi} formasi fokus &lt; 10
                  </p>
                </div>
                <span className="shrink-0 font-display text-[2.9rem] leading-none text-lime">
                  {formatNumber(topKebutuhan.kebutuhan)}
                </span>
              </div>
            </div>

            <p className="mt-4 max-w-sm text-xs leading-relaxed text-ink-soft">
              Badge hijau menunjukkan jumlah formasi{" "}
              <strong className="font-bold text-ink">&lt; 10 jurusan</strong> di
              instansi tersebut.
            </p>
          </div>

          <div className="rounded-[26px] border border-ink/10 bg-cream p-4 shadow-panel sm:p-6">
            <div className="hidden grid-cols-[28px_minmax(0,1.35fr)_minmax(70px,0.65fr)_58px_74px] gap-x-4 border-b border-ink/10 pb-3 sm:grid">
              <span aria-hidden="true" />
              <span className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-moss">
                Instansi
              </span>
              <span aria-hidden="true" />
              <span className="text-right font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-moss">
                Formasi
              </span>
              <span className="text-right font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-moss">
                Kebutuhan
              </span>
            </div>

            <div>
              {stats.byInstansi.map((row, index) => (
                <div
                  key={row.instansi}
                  className="grid grid-cols-[26px_minmax(0,1fr)_auto] items-center gap-x-3 border-b border-ink/10 py-3.5 last:border-b-0 sm:grid-cols-[28px_minmax(0,1.35fr)_minmax(70px,0.65fr)_58px_74px] sm:gap-x-4"
                >
                  <span className="font-mono text-[10px] font-semibold text-moss">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="min-w-0">
                    <p className="text-[13px] font-bold leading-snug text-ink">
                      {row.instansi}
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-1">
                      <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-moss">
                        {row.instansi_singkat}
                      </span>
                      {row.fokus_formasi > 0 ? (
                        <span className="rounded-full bg-lime-soft px-1.5 py-0.5 text-[9px] font-bold leading-none text-ink">
                          <span className="font-mono">
                            {row.fokus_formasi}
                          </span>{" "}
                          fokus &lt; 10
                        </span>
                      ) : null}
                      <span className="text-[10px] text-ink-soft sm:hidden">
                        · {formatNumber(row.formasi)} formasi ·{" "}
                        {formatNumber(row.kebutuhan)} kebutuhan
                      </span>
                    </div>
                  </div>

                  <div className="hidden sm:block" aria-hidden="true">
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-paper-deep">
                      <span
                        className="block h-full rounded-full bg-ink"
                        style={{
                          width: `${Math.max(3, Math.round((row.formasi / maxFormasi) * 100))}%`,
                        }}
                      />
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="font-mono text-[13px] font-bold text-ink">
                      {formatNumber(row.formasi)}
                    </span>
                    <span className="block text-[9px] text-moss sm:hidden">
                      formasi
                    </span>
                  </div>

                  <div className="hidden text-right sm:block">
                    <span className="font-mono text-[13px] font-bold text-ink">
                      {formatNumber(row.kebutuhan)}
                    </span>
                    <span className="block text-[9px] text-moss">
                      kebutuhan
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
