import Link from "next/link";
import { ArrowUpRight, Info, Star } from "lucide-react";
import type { RingkasanRekomendasi } from "@/lib/estimasi";
import { formatDesimal, formatNumber } from "@/lib/format";

export function HomeRekomendasiTeaser({
  ringkasan,
}: {
  ringkasan: RingkasanRekomendasi;
}) {
  const items = [
    { label: "Formasi", value: formatNumber(ringkasan.total) },
    { label: "Kursi", value: formatNumber(ringkasan.kursi) },
    { label: "Instansi", value: String(ringkasan.instansi) },
    {
      label: "Estimasi rasio",
      value: `${formatDesimal(ringkasan.estMin)}–${formatDesimal(ringkasan.estMaks)}`,
    },
  ];

  return (
    <section className="border-b border-ink/10 bg-paper-deep/55 py-10 md:py-12">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="relative overflow-hidden rounded-[28px] border border-ink/15 bg-lime p-5 text-ink shadow-card sm:p-7">
          <div
            aria-hidden="true"
            className="bg-hatch pointer-events-none absolute inset-0 opacity-50"
          />
          <div className="relative grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-10">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-cream/50 px-3 py-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-ink">
                <Star size={12} strokeWidth={2.4} fill="currentColor" aria-hidden="true" />
                Halaman khusus · {ringkasan.total} formasi rekomendasi
              </span>
              <h2 className="mt-4 max-w-[32rem] text-balance text-[1.85rem] font-extrabold leading-[1.06] tracking-[-0.035em] text-ink sm:text-[2.3rem]">
                Kuota besar, jurusan sedikit,{" "}
                <span className="font-display font-normal italic">
                  estimasi tidak terlalu bersaing.
                </span>
              </h2>
              <p className="mt-3 max-w-lg text-[13px] leading-[1.75] text-ink/75">
                {ringkasan.total} formasi Umum pilihan dari{" "}
                {formatNumber(ringkasan.pool)} kandidat: kuota minimal{" "}
                {ringkasan.batas.kuotaMin} kursi dan estimasi rasio di bawah{" "}
                {ringkasan.batas.estimasiMaks} : 1. Diurutkan dengan skor 40%
                kuota, 30% jurusan, 30% estimasi rasio — model situs ini, bukan
                data resmi BKN.
              </p>
              <Link
                href="/rekomendasi/"
                className="group mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-xs font-bold text-cream transition-colors hover:bg-forest-light"
              >
                Lihat {ringkasan.total} formasi rekomendasi
                <ArrowUpRight
                  size={14}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>

            <div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {items.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-ink/15 bg-cream/70 p-4"
                  >
                    <p className="font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-moss">
                      {item.label}
                    </p>
                    <p
                      className={[
                        "mt-1.5 font-display leading-[0.9] tracking-[-0.02em] text-ink",
                        item.label === "Estimasi rasio"
                          ? "text-[1.55rem]"
                          : "text-[1.9rem]",
                      ].join(" ")}
                    >
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-3 flex items-start gap-2 text-[11px] leading-relaxed text-ink/70">
                <Info size={13} className="mt-0.5 shrink-0" aria-hidden="true" />
                Estimasi rasio per formasi dihitung dari rasio submit resmi
                instansi (BKN) dan kepadatan pilihan jurusan. BKN belum merilis
                pelamar per formasi.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
