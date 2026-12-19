import { BarChart3, Landmark, Layers, Star } from "lucide-react";
import type { Stats } from "@/lib/stats";
import type { TierStat } from "@/lib/tier";
import { formatNumber, jenisDotClass } from "@/lib/format";

const RANGES = [
  { label: "1–3 jurusan", from: 1, to: 3, tone: "bg-ink text-cream" },
  { label: "4–6 jurusan", from: 4, to: 6, tone: "bg-cream text-ink" },
  { label: "7–9 jurusan", from: 7, to: 9, tone: "bg-cream text-ink" },
];

export function FokusDistribusi({
  stats,
  tierStats,
}: {
  stats: Stats;
  tierStats: TierStat[];
}) {
  const tierDesc = [...tierStats].sort((a, b) => b.batas - a.batas);
  const maxTierFormasi = Math.max(...tierDesc.map((tier) => tier.formasi), 1);
  const buckets = stats.fokusByJurusan;
  const maxFormasi = Math.max(...buckets.map((bucket) => bucket.formasi), 1);

  const ranges = RANGES.map((range) => {
    const inside = buckets.filter(
      (bucket) =>
        bucket.jumlah_jurusan >= range.from && bucket.jumlah_jurusan <= range.to,
    );
    return {
      ...range,
      formasi: inside.reduce((sum, bucket) => sum + bucket.formasi, 0),
      kebutuhan: inside.reduce((sum, bucket) => sum + bucket.kebutuhan, 0),
    };
  });

  const maxInstansi = Math.max(
    ...stats.fokusByInstansi.map((row) => row.formasi),
    1,
  );
  const topKebutuhan = [...stats.fokusByInstansi].sort(
    (a, b) => b.kebutuhan - a.kebutuhan || b.formasi - a.formasi,
  )[0];
  const rataKebutuhan = stats.totalFokus
    ? Math.round(stats.kebutuhanFokus / stats.totalFokus)
    : 0;
  const kelompokTerbesar = ranges.reduce(
    (best, range) => (range.formasi > best.formasi ? range : best),
    ranges[0],
  );
  const eksklusifSatuJurusan = buckets[0]?.eksklusif ?? 0;

  return (
    <section className="relative border-b border-ink/10 bg-paper-deep/55 py-14 md:py-20">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-moss">
              Distribusi &amp; sebaran
            </p>
            <h2 className="mt-3 max-w-[38rem] text-balance text-[2rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[2.55rem]">
              Makin sedikit pilihan jurusan,{" "}
              <span className="font-display font-normal italic text-ink-soft">
                makin terarah.
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-[1.75] text-ink-soft md:text-right">
            Ringkasan tiga tier lebih dulu, lalu sebaran {formatNumber(stats.totalFokus)}{" "}
            formasi fokus &lt; 10 jurusan berdasarkan jumlah pilihan jurusan dan
            instansi pembukanya.
          </p>
        </div>

        <div
          className="mt-9 grid gap-3 sm:grid-cols-3"
          role="group"
          aria-label="Ringkasan tier jumlah jurusan"
        >
          {tierDesc.map((tier) => {
            const utama = tier.kode === "lt10";
            return (
              <div
                key={tier.kode}
                className={[
                  "rounded-[22px] border p-4 sm:p-5",
                  utama
                    ? "border-ink bg-ink text-cream shadow-[0_24px_44px_-32px_rgba(16,42,34,0.9)]"
                    : "border-ink/10 bg-cream text-ink shadow-card",
                ].join(" ")}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={[
                      "font-mono text-[10px] font-bold uppercase tracking-[0.14em]",
                      utama ? "text-lime" : "text-moss",
                    ].join(" ")}
                  >
                    Tier {tier.label}
                  </span>
                  <Layers
                    size={14}
                    className={utama ? "text-lime" : "text-moss"}
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2.5 flex items-baseline gap-1.5">
                  <span className="font-display text-[2.7rem] leading-[0.8] tracking-[-0.02em]">
                    {formatNumber(tier.formasi)}
                  </span>
                  <span
                    className={[
                      "text-[11px] font-bold",
                      utama ? "text-cream/70" : "text-ink-soft",
                    ].join(" ")}
                  >
                    formasi
                  </span>
                </p>
                <div
                  className={[
                    "mt-3 h-1.5 overflow-hidden rounded-full",
                    utama ? "bg-cream/15" : "bg-paper-deep",
                  ].join(" ")}
                >
                  <span
                    className={[
                      "block h-full rounded-full",
                      utama ? "bg-lime" : "bg-moss/70",
                    ].join(" ")}
                    style={{
                      width: `${Math.max(3, Math.round((tier.formasi / maxTierFormasi) * 100))}%`,
                    }}
                  />
                </div>
                <p
                  className={[
                    "mt-2.5 text-[11px] leading-relaxed",
                    utama ? "text-cream/60" : "text-ink-soft",
                  ].join(" ")}
                >
                  {tier.rentang} · {formatNumber(tier.kebutuhan)} kebutuhan ·{" "}
                  {tier.instansi} instansi
                  {tier.eksklusif > 0 ? ` · ${tier.eksklusif} eksklusif` : ""}
                </p>
              </div>
            );
          })}
        </div>
        <p className="mt-3 text-xs leading-relaxed text-ink-soft">
          Tier bersifat kumulatif dan semuanya tetap hanya formasi yang
          mencantumkan S-1 INFORMATIKA. Hampir seluruh isi tier &lt; 20 sudah
          masuk tier &lt; 30; lonjakan besar terjadi saat turun ke tier &lt; 10
          jurusan.
        </p>

        <div className="mt-6 grid gap-5 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-6">
          <div className="flex flex-col rounded-[28px] border border-ink/10 bg-cream p-5 shadow-panel sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="flex items-center gap-2 text-[15px] font-extrabold tracking-[-0.02em] text-ink">
                  <BarChart3
                    size={17}
                    className="text-moss"
                    aria-hidden="true"
                  />
                  Tier &lt; 10 jurusan: formasi per pilihan jurusan
                </h3>
                <p className="mt-1.5 text-xs text-ink-soft">
                  Sumbu vertikal = jumlah formasi. Angka di atas batang = jumlah
                  formasi pada kelompok tersebut (1–9 jurusan).
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[10px] font-semibold text-ink-soft">
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className="h-2.5 w-2.5 rounded-[3px] bg-ink"
                    aria-hidden="true"
                  />
                  Formasi fokus
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className="h-2.5 w-2.5 rounded-[3px] bg-lime-deep"
                    aria-hidden="true"
                  />
                  Eksklusif S-1 Informatika
                </span>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-ink/10 bg-paper/55 px-3 pb-4 pt-5 sm:px-5">
              <div
                className="relative grid h-56 grid-cols-9 items-end gap-2 sm:h-64 sm:gap-4"
                role="img"
                aria-label={buckets
                  .map(
                    (bucket) =>
                      `${bucket.jumlah_jurusan} jurusan: ${bucket.formasi} formasi`,
                  )
                  .join("; ")}
              >
                {[25, 50, 75, 100].map((tick) => (
                  <span
                    key={tick}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 border-t border-dashed border-ink/10"
                    style={{ bottom: `${tick}%` }}
                  />
                ))}

                {buckets.map((bucket) => {
                  // Sisakan ruang di atas batang untuk label angka.
                  const totalHeight = Math.max(
                    4,
                    Math.round((bucket.formasi / maxFormasi) * 84),
                  );
                  const exclusifHeight =
                    bucket.formasi > 0
                      ? Math.round(
                          (bucket.eksklusif / bucket.formasi) * totalHeight,
                        )
                      : 0;
                  const regularHeight = Math.max(
                    0,
                    totalHeight - exclusifHeight,
                  );
                  return (
                    <div
                      key={bucket.jumlah_jurusan}
                      className="group relative flex h-full flex-col items-center justify-end"
                      title={`${bucket.jumlah_jurusan} jurusan: ${bucket.formasi} formasi, ${formatNumber(bucket.kebutuhan)} kebutuhan, ${bucket.eksklusif} eksklusif`}
                    >
                      <span className="mb-2 font-mono text-[11px] font-bold text-ink transition-transform duration-300 group-hover:-translate-y-0.5 sm:text-xs">
                        {bucket.formasi}
                      </span>
                      <div
                        className="flex w-full max-w-[46px] flex-col justify-end overflow-hidden rounded-t-[7px]"
                        style={{ height: `${totalHeight}%` }}
                      >
                        {regularHeight > 0 ? (
                          <span
                            className="block w-full bg-ink transition-colors duration-300 group-hover:bg-forest-light"
                            style={{
                              height: `${(regularHeight / totalHeight) * 100}%`,
                            }}
                          />
                        ) : null}
                        {exclusifHeight > 0 ? (
                          <span
                            className="block w-full bg-lime-deep transition-colors duration-300 group-hover:bg-lime"
                            style={{
                              height: `${(exclusifHeight / totalHeight) * 100}%`,
                            }}
                          />
                        ) : null}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-2.5 grid grid-cols-9 gap-2 border-t border-ink/10 pt-2.5 sm:gap-4">
                {buckets.map((bucket) => (
                  <div
                    key={bucket.jumlah_jurusan}
                    className="flex flex-col items-center gap-0.5"
                  >
                    <span className="font-mono text-[11px] font-bold text-ink">
                      {bucket.jumlah_jurusan}
                    </span>
                    {bucket.eksklusif > 0 ? (
                      <span className="hidden items-center gap-0.5 font-mono text-[8px] font-semibold uppercase tracking-[0.04em] text-ink-soft sm:inline-flex">
                        <Star
                          size={8}
                          fill="currentColor"
                          aria-hidden="true"
                        />
                        {bucket.eksklusif} eksklusif
                      </span>
                    ) : null}
                  </div>
                ))}
              </div>
              <p className="mt-2 text-center font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-moss">
                Jumlah pilihan jurusan per formasi
              </p>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {ranges.map((range) => (
                <div
                  key={range.label}
                  className={[
                    "rounded-2xl border p-4",
                    range.tone === "bg-ink text-cream"
                      ? "border-ink bg-ink text-cream"
                      : "border-ink/10 bg-paper/55 text-ink",
                  ].join(" ")}
                >
                  <p
                    className={[
                      "font-mono text-[9px] font-bold uppercase tracking-[0.14em]",
                      range.tone === "bg-ink text-cream"
                        ? "text-lime"
                        : "text-moss",
                    ].join(" ")}
                  >
                    {range.label}
                  </p>
                  <p className="mt-2 flex items-baseline gap-1.5">
                    <span className="font-display text-[2.4rem] leading-[0.8] tracking-[-0.02em]">
                      {range.formasi}
                    </span>
                    <span
                      className={[
                        "text-[11px] font-bold",
                        range.tone === "bg-ink text-cream"
                          ? "text-cream/70"
                          : "text-ink-soft",
                      ].join(" ")}
                    >
                      formasi
                    </span>
                  </p>
                  <p
                    className={[
                      "mt-2.5 text-[11px] font-semibold",
                      range.tone === "bg-ink text-cream"
                        ? "text-cream/60"
                        : "text-ink-soft",
                    ].join(" ")}
                  >
                    {formatNumber(range.kebutuhan)} kebutuhan
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-1 flex-col justify-end">
              <div className="rounded-2xl border border-ink/10 bg-paper/55 p-4 sm:p-5">
                <p className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-moss">
                  Bacaan cepat
                </p>
                <ul className="mt-3.5 space-y-2.5 text-[13px] leading-[1.65] text-ink-soft">
                  <li className="flex gap-2.5">
                    <span
                      className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-ink"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-bold text-ink">
                        {kelompokTerbesar.label} adalah kelompok terbesar
                      </strong>{" "}
                      — {kelompokTerbesar.formasi} formasi dengan{" "}
                      {formatNumber(kelompokTerbesar.kebutuhan)} kebutuhan.
                    </span>
                  </li>
                  <li className="flex gap-2.5">
                    <span
                      className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-lime-deep"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-bold text-ink">
                        {eksklusifSatuJurusan} formasi eksklusif
                      </strong>{" "}
                      hanya menerima S-1 Informatika dan berada di kelompok 1
                      jurusan.
                    </span>
                  </li>
                  <li className="flex gap-2.5">
                    <span
                      className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-moss"
                      aria-hidden="true"
                    />
                    <span>
                      Rata-rata{" "}
                      <strong className="font-bold text-ink">
                        {rataKebutuhan} kebutuhan
                      </strong>{" "}
                      per formasi fokus ({formatNumber(stats.kebutuhanFokus)}{" "}
                      kebutuhan ÷ {stats.totalFokus} formasi).
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="flex flex-col rounded-[28px] border border-ink/10 bg-cream p-5 shadow-panel sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="flex items-center gap-2 text-[15px] font-extrabold tracking-[-0.02em] text-ink">
                  <Landmark size={17} className="text-moss" aria-hidden="true" />
                  Sebaran {stats.fokusByInstansi.length} instansi di tier &lt; 10
                </h3>
                <p className="mt-1.5 text-xs text-ink-soft">
                  Diurutkan dari jumlah formasi fokus &lt; 10 jurusan terbanyak.
                </p>
              </div>
              <span className="rounded-full border border-ink/10 bg-paper px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-ink-soft">
                {formatNumber(stats.kebutuhanFokus)} kebutuhan
              </span>
            </div>

            <div className="mt-5 space-y-3">
              {stats.fokusByInstansi.map((row, index) => (
                <div
                  key={row.instansi}
                  className="rounded-2xl border border-ink/10 bg-paper/50 p-3.5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-start gap-3">
                      <span
                        className={[
                          "grid h-7 w-7 shrink-0 place-items-center rounded-lg font-mono text-[10px] font-bold",
                          index === 0
                            ? "bg-ink text-lime"
                            : "bg-cream text-ink-soft",
                        ].join(" ")}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0">
                        <p className="text-[13px] font-extrabold leading-snug tracking-[-0.01em] text-ink">
                          {row.instansi}
                        </p>
                        <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-moss">
                          {row.instansi_singkat}
                        </p>
                      </div>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="font-mono text-[13px] font-bold leading-none text-ink">
                        {row.formasi}
                        <span className="ml-1 font-sans text-[10px] font-semibold text-ink-soft">
                          formasi
                        </span>
                      </p>
                      <p className="mt-1.5 font-mono text-[10px] font-semibold text-ink-soft">
                        {formatNumber(row.kebutuhan)} kebutuhan
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-paper-deep">
                    <span
                      className={[
                        "block h-full rounded-full",
                        index === 0 ? "bg-ink" : "bg-moss/60",
                      ].join(" ")}
                      style={{
                        width: `${Math.max(4, Math.round((row.formasi / maxInstansi) * 100))}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 grid gap-3 rounded-2xl border border-ink/10 bg-paper/50 p-4 sm:grid-cols-[1fr_auto] sm:items-center">
              <div>
                <p className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-moss">
                  Jenis formasi fokus
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {stats.byJenis.map((row) => (
                    <span
                      key={row.jenis_formasi}
                      className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-cream px-2.5 py-1 text-[10px] font-bold leading-none text-ink"
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${jenisDotClass(row.slug)}`}
                        aria-hidden="true"
                      />
                      {row.label}
                      <span className="font-mono text-[10px] text-ink-soft">
                        {row.formasi}
                      </span>
                    </span>
                  ))}
                </div>
              </div>
              <div className="rounded-xl bg-ink px-3.5 py-3 text-cream sm:max-w-[170px]">
                <p className="font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-lime">
                  Kebutuhan terbesar
                </p>
                <p className="mt-1 font-display text-[1.9rem] leading-none text-cream">
                  {formatNumber(topKebutuhan.kebutuhan)}
                </p>
                <p className="mt-1 text-[10px] font-semibold leading-snug text-cream/60">
                  {topKebutuhan.instansi_singkat} · {topKebutuhan.formasi}{" "}
                  formasi
                </p>
              </div>
            </div>

            <p className="mt-auto pt-5 text-xs leading-relaxed text-ink-soft">
              {topKebutuhan.instansi} membuka kebutuhan terbanyak di kelompok
              fokus, yaitu {formatNumber(topKebutuhan.kebutuhan)} orang dari{" "}
              {topKebutuhan.formasi} formasi. Formasi Putra/Putri Papua tidak
              ada yang masuk kategori &lt; 10 jurusan.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
