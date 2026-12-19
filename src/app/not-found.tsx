import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Compass, SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="bg-dotgrid pointer-events-none absolute inset-0 opacity-45"
        style={{
          maskImage: "linear-gradient(to bottom, black, transparent 85%)",
          WebkitMaskImage: "linear-gradient(to bottom, black, transparent 85%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-0 h-[420px] w-[420px] rounded-full bg-lime/35 blur-[100px]"
      />

      <div className="relative mx-auto flex max-w-[1240px] flex-col items-center px-5 py-20 text-center md:px-8 md:py-28">
        <span className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-cream/80 px-3.5 py-2 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-ink-soft">
          <SearchX size={12} aria-hidden="true" />
          Error 404 · Formasi tidak ditemukan
        </span>

        <p className="mt-8 font-display text-[6.5rem] leading-[0.8] tracking-[-0.04em] text-ink sm:text-[9rem]">
          4<span className="italic text-coral">0</span>4
        </p>

        <h1 className="mt-7 max-w-[34rem] text-balance text-[2rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[2.6rem]">
          Halaman ini tidak ada di{" "}
          <span className="font-display font-normal italic text-ink-soft">
            peta formasi.
          </span>
        </h1>
        <p className="mt-4 max-w-lg text-pretty text-sm leading-[1.75] text-ink-soft">
          Tautan mungkin salah ketik, atau formasi yang kamu cari tidak
          termasuk dalam {""}
          <strong className="font-bold text-ink">
            dataset S-1 INFORMATIKA CPNS 2026
          </strong>
          . Coba kembali ke beranda dan gunakan pencarian.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/"
            className="group inline-flex h-[50px] items-center justify-center gap-2 rounded-full bg-ink px-6 text-sm font-bold text-cream transition-colors hover:bg-forest-light"
          >
            <ArrowLeft
              size={15}
              aria-hidden="true"
              className="transition-transform group-hover:-translate-x-0.5"
            />
            Kembali ke beranda
          </Link>
          <Link
            href="/s1-informatika/"
            className="group inline-flex h-[50px] items-center justify-center gap-2 rounded-full border border-ink/20 bg-cream/70 px-5 text-sm font-bold text-ink transition-colors hover:border-ink/40 hover:bg-cream"
          >
            <Compass size={16} aria-hidden="true" />
            Buka halaman fokus jurusan
            <ArrowUpRight
              size={15}
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
