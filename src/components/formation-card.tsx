import Link from "next/link";
import { ArrowUpRight, Check, MapPin } from "lucide-react";
import type { FormasiCardData } from "@/lib/types";
import { formatNumber } from "@/lib/format";
import {
  ExclusiveBadge,
  FokusBadge,
  JenisFormasiBadge,
} from "@/components/badges";

type FormationCardProps = {
  formasi: FormasiCardData;
  variant?: "default" | "fokus";
};

/** Batas chip jurusan di kartu fokus; daftar lengkap selalu ada di halaman detail. */
const BATAS_TOKEN_KARTU = 12;

function tokenTampil(tokens: string[]): { tampil: string[]; sisa: number } {
  if (tokens.length <= BATAS_TOKEN_KARTU) return { tampil: tokens, sisa: 0 };
  const lainnya = tokens.filter((token) => token !== "S-1 INFORMATIKA");
  const tampil = ["S-1 INFORMATIKA", ...lainnya.slice(0, BATAS_TOKEN_KARTU - 1)];
  return { tampil, sisa: tokens.length - tampil.length };
}

export function FormationCard({
  formasi,
  variant = "default",
}: FormationCardProps) {
  const isFokus = variant === "fokus";

  return (
    <article className="group card-lift relative flex h-full flex-col overflow-hidden rounded-[24px] border border-ink/10 bg-cream p-5 shadow-card hover:border-ink/25 sm:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-lime/30 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
      />

      <div className="relative flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <span className="grid h-6 min-w-7 shrink-0 place-items-center rounded-md bg-ink px-1.5 font-mono text-[9px] font-bold tracking-[0.02em] text-cream">
            {formasi.instansi_singkat}
          </span>
          <span
            className="truncate text-[11px] font-semibold text-ink-soft"
            title={formasi.instansi}
          >
            {formasi.instansi}
          </span>
        </div>
        <JenisFormasiBadge
          slug={formasi.jenis_formasi_slug}
          label={formasi.jenis_formasi_label}
        />
      </div>

      <div className="relative mt-4 flex items-start justify-between gap-3">
        <h3 className="text-pretty text-[19px] font-extrabold leading-[1.24] tracking-[-0.025em] text-ink">
          <Link
            href={`/formasi/${formasi.id}/`}
            className="after:absolute after:inset-0 after:rounded-[24px] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-ink"
          >
            {formasi.nama_jabatan}
          </Link>
        </h3>
        <span
          aria-hidden="true"
          className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-ink/15 bg-white/50 text-ink transition-all duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-lime"
        >
          <ArrowUpRight size={15} strokeWidth={2.2} />
        </span>
      </div>

      <p className="relative mt-2.5 flex items-start gap-1.5 text-[13px] leading-[1.55] text-ink-soft">
        <MapPin
          size={14}
          className="mt-0.5 shrink-0 text-moss"
          aria-hidden="true"
        />
        <span className="line-clamp-2">{formasi.lokasi_ringkas}</span>
      </p>

      {formasi.fokus_kurang_dari_10 ? (
        <div className="relative mt-3.5 flex flex-wrap gap-1.5">
          <FokusBadge />
          {formasi.hanya_s1_informatika ? <ExclusiveBadge /> : null}
        </div>
      ) : null}

      {isFokus
        ? (() => {
            const { tampil, sisa } = tokenTampil(formasi.pendidikan ?? []);
            return (
              <div className="relative mt-4">
                <p className="font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-moss">
                  Jurusan yang diterima
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {tampil.map((token) => {
                    const highlight = token === "S-1 INFORMATIKA";
                    return (
                      <span
                        key={token}
                        className={[
                          "inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[10px] font-bold leading-[1.25] tracking-[0.01em]",
                          highlight
                            ? "border-ink bg-ink text-lime"
                            : "border-ink/10 bg-white/60 text-ink-soft",
                        ].join(" ")}
                      >
                        {highlight ? (
                          <Check size={10} strokeWidth={3} aria-hidden="true" />
                        ) : null}
                        {token}
                      </span>
                    );
                  })}
                  {sisa > 0 ? (
                    <span className="inline-flex items-center rounded-md border border-dashed border-ink/25 bg-transparent px-2 py-1 text-[10px] font-bold leading-[1.25] text-moss">
                      +{sisa} jurusan lainnya
                    </span>
                  ) : null}
                </div>
                {sisa > 0 ? (
                  <p className="mt-2 text-[11px] leading-snug text-ink-soft">
                    Daftar jurusan lengkap ada di halaman detail formasi.
                  </p>
                ) : null}
              </div>
            );
          })()
        : null}

      <div className="relative mt-auto pt-5">
        <div className="flex items-end justify-between gap-4 border-t border-ink/10 pt-4">
          <div>
            <span className="block font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-moss">
              Kebutuhan
            </span>
            <span className="mt-1.5 flex items-baseline gap-1.5">
              <span className="font-display text-[2.1rem] leading-[0.85] tracking-[-0.02em] text-ink">
                {formatNumber(formasi.jumlah)}
              </span>
              <span className="text-[11px] font-semibold text-ink-soft">
                orang
              </span>
            </span>
          </div>
          <div className="text-right">
            <span className="block font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-moss">
              Pilihan jurusan
            </span>
            <span className="mt-1.5 inline-flex items-baseline gap-1.5">
              <span
                className={[
                  "font-display text-[1.7rem] leading-none tracking-[-0.01em]",
                  formasi.fokus_kurang_dari_10 ? "text-ink" : "text-ink",
                ].join(" ")}
              >
                {formasi.jumlah_jurusan}
              </span>
              <span className="text-[11px] font-semibold text-ink-soft">
                jurusan
              </span>
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
