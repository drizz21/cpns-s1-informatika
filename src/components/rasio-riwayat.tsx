import { TrendingUp } from "lucide-react";
import type { StatistikRiwayat } from "@/lib/types";
import { bulat1, hitungPersen, hitungRasio } from "@/lib/rasio";
import {
  formatDesimal,
  formatNumber,
  formatPersen,
  formatRasio,
} from "@/lib/format";

export function RasioRiwayat({
  riwayat,
  kebutuhan,
}: {
  riwayat: StatistikRiwayat[];
  kebutuhan: number;
}) {
  const maxPelamar = Math.max(...riwayat.map((row) => row.pelamar), 1);
  const pertama = riwayat[0];
  const terakhir = riwayat[riwayat.length - 1];

  return (
    <section className="border-b border-ink/10 bg-paper py-14 md:py-20">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-moss">
              Riwayat rilis BKN
            </p>
            <h2 className="mt-3 max-w-[40rem] text-balance text-[2rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[2.55rem]">
              Angkanya bergerak{" "}
              <span className="font-display font-normal italic text-ink-soft">
                setiap rilis.
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-[1.75] text-ink-soft md:text-right">
            {riwayat.length} rilis resmi BKN selama masa pendaftaran, dari{" "}
            {pertama.label} sampai {terakhir.label}.
          </p>
        </div>

        <div className="mt-9 rounded-[28px] border border-ink/10 bg-cream p-5 shadow-panel sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="flex items-center gap-2 text-[15px] font-extrabold tracking-[-0.02em] text-ink">
                <TrendingUp size={17} className="text-moss" aria-hidden="true" />
                Pertumbuhan pelamar &amp; submit
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">
                Batang gelap = pelamar (memilih formasi), batang lime = submit
                (tuntas). Angka di atas batang = total pelamar.
              </p>
            </div>
            <span className="rounded-full border border-ink/10 bg-paper px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-ink-soft">
              {formatNumber(terakhir.pelamar)} pelamar
            </span>
          </div>

          <div className="mt-6 overflow-x-auto">
            <div className="min-w-[640px]">
              <div
                className="relative grid h-64 grid-cols-9 items-end gap-3 sm:gap-5"
                role="img"
                aria-label={`Pertumbuhan pelamar CPNS 2026: ${riwayat
                  .map((row) => `${row.label}: ${row.pelamar} pelamar, ${row.submit} submit`)
                  .join("; ")}`}
              >
                {[25, 50, 75, 100].map((tick) => (
                  <span
                    key={tick}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 border-t border-dashed border-ink/10"
                    style={{ bottom: `${tick}%` }}
                  />
                ))}

                {riwayat.map((row) => {
                  const totalHeight = Math.max(
                    4,
                    Math.round((row.pelamar / maxPelamar) * 86),
                  );
                  const submitHeight =
                    row.pelamar > 0
                      ? Math.round((row.submit / row.pelamar) * totalHeight)
                      : 0;
                  const sisaHeight = Math.max(0, totalHeight - submitHeight);
                  return (
                    <div
                      key={row.tanggal}
                      className="group relative flex h-full flex-col items-center justify-end"
                      title={`${row.label}: ${formatNumber(row.pelamar)} pelamar, ${formatNumber(row.submit)} submit (${formatPersen(hitungPersen(row.submit, row.pelamar))})`}
                    >
                      <span className="mb-2 font-mono text-[10px] font-bold text-ink">
                        {formatNumber(row.pelamar)}
                      </span>
                      <div
                        className="flex w-full max-w-[52px] flex-col justify-end overflow-hidden rounded-t-[7px]"
                        style={{ height: `${totalHeight}%` }}
                      >
                        {sisaHeight > 0 ? (
                          <span
                            className="block w-full bg-ink transition-colors duration-300 group-hover:bg-forest-light"
                            style={{
                              height: `${(sisaHeight / totalHeight) * 100}%`,
                            }}
                          />
                        ) : null}
                        {submitHeight > 0 ? (
                          <span
                            className="block w-full bg-lime-deep transition-colors duration-300 group-hover:bg-lime"
                            style={{
                              height: `${(submitHeight / totalHeight) * 100}%`,
                            }}
                          />
                        ) : null}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-2.5 grid grid-cols-9 gap-3 border-t border-ink/10 pt-2.5 sm:gap-5">
                {riwayat.map((row) => (
                  <div key={row.tanggal} className="text-center">
                    <span className="block font-mono text-[10px] font-bold text-ink">
                      {new Intl.DateTimeFormat("id-ID", {
                        day: "numeric",
                        month: "short",
                        timeZone: "Asia/Jakarta",
                      }).format(new Date(row.tanggal))}
                    </span>
                    <span className="mt-0.5 block font-mono text-[9px] font-semibold text-moss">
                      {row.instansi} instansi
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-2 text-center font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-moss">
                Tanggal rilis BKN · skala pelamar
              </p>
            </div>
          </div>

          <div className="mt-7 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-[13px]">
              <caption className="sr-only">
                Riwayat rilis jumlah pelamar dan submit CPNS 2026
              </caption>
              <thead>
                <tr className="border-b border-ink/10 font-mono text-[9px] uppercase tracking-[0.12em] text-moss">
                  <th scope="col" className="py-3 pr-4 font-bold">
                    Rilis
                  </th>
                  <th scope="col" className="py-3 pr-4 text-right font-bold">
                    Instansi
                  </th>
                  <th scope="col" className="py-3 pr-4 text-right font-bold">
                    Pelamar
                  </th>
                  <th scope="col" className="py-3 pr-4 text-right font-bold">
                    Submit
                  </th>
                  <th scope="col" className="py-3 pr-4 text-right font-bold">
                    % Submit
                  </th>
                  <th scope="col" className="py-3 pr-4 text-right font-bold">
                    Rasio submit
                  </th>
                  <th scope="col" className="py-3 text-right font-bold">
                    Naik pelamar
                  </th>
                </tr>
              </thead>
              <tbody>
                {riwayat.map((row, index) => {
                  const sebelumnya = index > 0 ? riwayat[index - 1] : null;
                  const naik = sebelumnya ? row.pelamar - sebelumnya.pelamar : 0;
                  const rasio = hitungRasio(row.submit, kebutuhan);
                  return (
                    <tr
                      key={row.tanggal}
                      className="border-b border-ink/5 last:border-0"
                    >
                      <th scope="row" className="py-3 pr-4 font-semibold text-ink">
                        {row.label}
                      </th>
                      <td className="py-3 pr-4 text-right font-mono text-[12px] text-ink-soft">
                        {row.instansi}
                      </td>
                      <td className="py-3 pr-4 text-right font-mono text-[12px] font-bold text-ink">
                        {formatNumber(row.pelamar)}
                      </td>
                      <td className="py-3 pr-4 text-right font-mono text-[12px] font-bold text-ink">
                        {formatNumber(row.submit)}
                      </td>
                      <td className="py-3 pr-4 text-right font-mono text-[12px] text-ink-soft">
                        {formatDesimal(hitungPersen(row.submit, row.pelamar))}%
                      </td>
                      <td className="py-3 pr-4 text-right font-mono text-[12px] font-bold text-ink">
                        {formatRasio(bulat1(rasio))}
                      </td>
                      <td className="py-3 text-right font-mono text-[12px] text-ink-soft">
                        {sebelumnya ? `+${formatNumber(naik)}` : "—"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-ink-soft">
            Kolom rasio submit memakai kebutuhan tetap {formatNumber(kebutuhan)}{" "}
            kursi ({terakhir.instansi} instansi) agar semua tanggal bisa
            dibandingkan. Rilis 1 dan 4 Desember mencakup{" "}
            {riwayat[0].instansi} instansi; Kemdiktisaintek masuk sejak rilis 8
            Desember. Total pelamar dan submit per tanggal dijumlahkan dari
            rincian per instansi dan cocok dengan angka total resmi BKN.
          </p>
        </div>
      </div>
    </section>
  );
}
