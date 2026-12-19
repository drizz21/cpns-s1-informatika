import {
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  Flame,
  Snowflake,
} from "lucide-react";
import type { StatistikInstansiTerhitung, StatistikKategori } from "@/lib/types";
import type { StatistikNasional } from "@/lib/rasio";
import { bulat1 } from "@/lib/rasio";
import {
  formatDesimal,
  formatNumber,
  formatPersen,
  formatRasio,
  kategoriBarClass,
  kategoriDotClass,
} from "@/lib/format";

export function RasioPeta({
  instansi,
  ambang,
  nasional,
}: {
  instansi: StatistikInstansiTerhitung[];
  ambang: StatistikKategori[];
  nasional: StatistikNasional;
}) {
  const urut = [...instansi].sort((a, b) => b.rasioSubmit - a.rasioSubmit);
  const maxRasio = Math.max(...urut.map((row) => row.rasioSubmit), 1);
  const teratas = urut.slice(0, 5);
  const terbawah = [...urut].reverse().slice(0, 5);

  const totalKategori = instansi.length;
  const kategoriRows = ambang.map((item) => ({
    ...item,
    jumlah: instansi.filter((row) => row.kategori === item.kode).length,
  }));

  const tanpaKemenhut = nasional.tanpaKemenhut;

  return (
    <section className="relative border-b border-ink/10 bg-paper-deep/55 py-14 md:py-20">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-moss">
              Peta keketatan
            </p>
            <h2 className="mt-3 max-w-[38rem] text-balance text-[2rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[2.55rem]">
              Dari yang paling longgar{" "}
              <span className="font-display font-normal italic text-ink-soft">
                sampai paling ketat.
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-[1.75] text-ink-soft md:text-right">
            Batang menunjukkan rasio submit per instansi (submit ÷ kebutuhan).
            Warna menunjukkan kategori keketatan versi situs ini.
          </p>
        </div>

        <div className="mt-9 grid gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-6">
          {/* Grafik utama */}
          <div className="rounded-[28px] border border-ink/10 bg-cream p-5 shadow-panel sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="flex items-center gap-2 text-[15px] font-extrabold tracking-[-0.02em] text-ink">
                  <BarChart3 size={17} className="text-moss" aria-hidden="true" />
                  Rasio submit {instansi.length} instansi
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">
                  Diurutkan dari rasio tertinggi. Angka di ujung batang = rasio
                  submit (1 desimal).
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[10px] font-semibold text-ink-soft">
                {ambang.map((item) => (
                  <span key={item.kode} className="inline-flex items-center gap-1.5">
                    <span
                      className={`h-2.5 w-2.5 rounded-[3px] ${kategoriDotClass(item.kode)}`}
                      aria-hidden="true"
                    />
                    {item.label}
                  </span>
                ))}
              </div>
            </div>

            <div
              className="mt-6 space-y-2"
              role="img"
              aria-label={`Rasio submit per instansi: ${urut
                .map((row) => `${row.singkat} ${formatRasio(bulat1(row.rasioSubmit))}`)
                .join(", ")}`}
            >
              {urut.map((row) => (
                <div
                  key={row.singkat}
                  className="grid grid-cols-[104px_minmax(0,1fr)_64px] items-center gap-3 sm:grid-cols-[124px_minmax(0,1fr)_72px]"
                >
                  <div className="min-w-0">
                    <p className="truncate text-[11px] font-extrabold leading-tight text-ink">
                      {row.singkat}
                    </p>
                    <p className="mt-0.5 font-mono text-[9px] font-semibold text-moss">
                      {formatNumber(row.kebutuhan)} kursi
                    </p>
                  </div>
                  <div className="relative h-5 overflow-hidden rounded-r-[5px] bg-paper/70">
                    <span
                      className={`block h-full rounded-r-[5px] ${kategoriBarClass(row.kategori)} transition-[width] duration-500`}
                      style={{
                        width: `${Math.max(2, Math.round((row.rasioSubmit / maxRasio) * 100))}%`,
                      }}
                    />
                  </div>
                  <p className="text-right font-mono text-[11px] font-bold tabular-nums text-ink">
                    {formatRasio(bulat1(row.rasioSubmit))}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-ink/10 bg-paper/55 p-4">
                <p className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-moss">
                  Rata-rata nasional
                </p>
                <p className="mt-2 font-display text-[2.2rem] leading-[0.85] text-ink">
                  {formatRasio(nasional.rasioSubmit)}
                </p>
                <p className="mt-2 text-[11px] font-semibold text-ink-soft">
                  rasio submit · pelamar {formatRasio(nasional.rasioPelamar)}
                </p>
              </div>
              <div className="rounded-2xl border border-ink/10 bg-paper/55 p-4">
                <p className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-moss">
                  Tanpa Kemenhut
                </p>
                <p className="mt-2 font-display text-[2.2rem] leading-[0.85] text-ink">
                  {formatRasio(tanpaKemenhut.rasioPelamar)}
                </p>
                <p className="mt-2 text-[11px] font-semibold text-ink-soft">
                  rasio pelamar 22 instansi lain
                </p>
              </div>
              <div className="rounded-2xl border border-ink/10 bg-paper/55 p-4">
                <p className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-moss">
                  Belum submit
                </p>
                <p className="mt-2 font-display text-[2.2rem] leading-[0.85] text-ink">
                  {formatNumber(nasional.belumSubmit)}
                </p>
                <p className="mt-2 text-[11px] font-semibold text-ink-soft">
                  pelamar yang belum menuntaskan pendaftaran
                </p>
              </div>
            </div>
          </div>

          {/* Panel kanan */}
          <div className="flex flex-col gap-5">
            <div className="rounded-[28px] border border-ink/10 bg-cream p-5 shadow-panel sm:p-7">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="flex items-center gap-2 text-[15px] font-extrabold tracking-[-0.02em] text-ink">
                    <Flame size={17} className="text-coral" aria-hidden="true" />
                    Sebaran kategori
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">
                    Klasifikasi situs ini dari rasio submit yang dibulatkan 1
                    desimal. Bukan kategori resmi BKN.
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                {kategoriRows.map((item) => (
                  <div key={item.kode}>
                    <div className="flex items-center justify-between gap-3 text-[12px]">
                      <span className="flex items-center gap-2 font-bold text-ink">
                        <span
                          className={`h-2 w-2 rounded-full ${kategoriDotClass(item.kode)}`}
                          aria-hidden="true"
                        />
                        {item.label}
                        <span className="font-mono text-[10px] font-semibold text-ink-soft">
                          {item.max == null
                            ? `≥ ${formatDesimal(item.min)}`
                            : item.min === 0
                              ? `0 – ${formatDesimal(item.max)}`
                              : `${formatDesimal(item.min)} – ${formatDesimal(item.max)}`}
                        </span>
                      </span>
                      <span className="shrink-0 font-mono text-[11px] font-bold text-ink">
                        {item.jumlah} instansi
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-paper-deep">
                      <span
                        className={`block h-full rounded-full ${kategoriBarClass(item.kode)}`}
                        style={{
                          width: `${Math.max(4, Math.round((item.jumlah / totalKategori) * 100))}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid gap-4 border-t border-ink/10 pt-5 sm:grid-cols-2">
                <div>
                  <p className="flex items-center gap-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-coral">
                    <Flame size={12} aria-hidden="true" />
                    5 paling ketat
                  </p>
                  <ol className="mt-3 space-y-2">
                    {teratas.map((row, index) => (
                      <li
                        key={row.singkat}
                        className="flex items-center justify-between gap-2 text-[12px]"
                      >
                        <span className="flex min-w-0 items-center gap-2">
                          <span className="w-3.5 shrink-0 font-mono text-[10px] font-bold text-moss">
                            {index + 1}
                          </span>
                          <span className="truncate font-bold text-ink">
                            {row.singkat}
                          </span>
                        </span>
                        <span className="shrink-0 font-mono text-[11px] font-bold text-ink">
                          {formatRasio(bulat1(row.rasioSubmit))}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
                <div>
                  <p className="flex items-center gap-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#3f7a4d]">
                    <Snowflake size={12} aria-hidden="true" />
                    5 paling longgar
                  </p>
                  <ol className="mt-3 space-y-2">
                    {terbawah.map((row, index) => (
                      <li
                        key={row.singkat}
                        className="flex items-center justify-between gap-2 text-[12px]"
                      >
                        <span className="flex min-w-0 items-center gap-2">
                          <span className="w-3.5 shrink-0 font-mono text-[10px] font-bold text-moss">
                            {index + 1}
                          </span>
                          <span className="truncate font-bold text-ink">
                            {row.singkat}
                          </span>
                        </span>
                        <span className="shrink-0 font-mono text-[11px] font-bold text-ink">
                          {formatRasio(bulat1(row.rasioSubmit))}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>

            <div className="rounded-[28px] border border-ink/10 bg-ink p-5 text-cream shadow-[0_30px_60px_-38px_rgba(16,42,34,0.8)] sm:p-7">
              <div className="flex items-start gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-lime text-ink">
                  {nasional.tertinggi ? (
                    <ArrowUpRight size={16} strokeWidth={2.4} aria-hidden="true" />
                  ) : null}
                </span>
                <div>
                  <p className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-lime">
                    Bacaan cepat
                  </p>
                  <ul className="mt-3 space-y-2.5 text-[13px] leading-[1.7] text-cream/70">
                    {nasional.tertinggi ? (
                      <li>
                        <strong className="font-bold text-cream">
                          {nasional.tertinggi.singkat} paling ketat
                        </strong>{" "}
                        dengan {formatRasio(nasional.tertinggi.rasioSubmit)} —
                        {formatNumber(nasional.tertinggi.submit)} pendaftar tuntas
                        untuk {formatNumber(nasional.tertinggi.kebutuhan)} kursi.
                      </li>
                    ) : null}
                    {nasional.terendah ? (
                      <li>
                        <strong className="font-bold text-cream">
                          {nasional.terendah.singkat} paling longgar
                        </strong>{" "}
                        dengan {formatRasio(nasional.terendah.rasioSubmit)} —{" "}
                        {formatNumber(nasional.terendah.kebutuhan)} kursi untuk{" "}
                        {formatNumber(nasional.terendah.submit)} pendaftar tuntas.
                      </li>
                    ) : null}
                    {nasional.pelamarTerbanyak ? (
                      <li>
                        <strong className="font-bold text-cream">
                          {nasional.pelamarTerbanyak.singkat} paling banyak
                          dilamar
                        </strong>{" "}
                        ({formatNumber(nasional.pelamarTerbanyak.pelamar)}{" "}
                        pelamar), tetapi rasionya{" "}
                        {formatRasio(nasional.pelamarTerbanyak.rasioSubmit)} karena
                        kursinya juga besar.
                      </li>
                    ) : null}
                    <li className="flex items-start gap-2 text-cream/50">
                      <ArrowDownRight
                        size={13}
                        className="mt-1 shrink-0"
                        aria-hidden="true"
                      />
                      <span>
                        Baru{" "}
                        <strong className="font-bold text-cream/80">
                          {formatPersen(nasional.persenSubmit)} pelamar
                        </strong>{" "}
                        yang sudah submit. Sisanya,{" "}
                        {formatNumber(nasional.belumSubmit)} orang, belum
                        menuntaskan pendaftaran.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
