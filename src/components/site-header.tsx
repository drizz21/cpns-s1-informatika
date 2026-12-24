"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Asterisk, Menu, Star, X } from "lucide-react";

const SSCASN_URL = "https://sscasn.bkn.go.id/daftar-formasi";

export function SiteHeader({
  fokusCount,
  rekomendasiCount,
}: {
  fokusCount: number;
  rekomendasiCount: number;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isFokus = pathname.startsWith("/s1-informatika");
  const isRasio = pathname.startsWith("/rasio-pelamar");
  const isRekomendasi = pathname.startsWith("/rekomendasi");
  const isPantau = pathname.startsWith("/pantau");

  const linkClass = (active: boolean) =>
    [
      "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-semibold transition-colors duration-200",
      active
        ? "bg-ink text-cream shadow-[0_8px_18px_-12px_rgba(16,42,34,0.9)]"
        : "text-ink-soft hover:bg-cream hover:text-ink",
    ].join(" ");

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper/85 backdrop-blur-xl">
      <div className="mx-auto flex h-[68px] max-w-[1240px] items-center justify-between gap-3 px-5 md:px-8">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="group flex shrink-0 items-center gap-3 rounded-xl"
          aria-label="Formasi.s1 — kembali ke beranda"
        >
          <span className="grid h-9 w-9 place-items-center rounded-[12px] bg-ink text-lime transition-transform duration-300 group-hover:-rotate-12">
            <Asterisk size={19} strokeWidth={2.6} aria-hidden="true" />
          </span>
          <span className="leading-none">
            <span className="block text-[15px] font-extrabold tracking-[-0.03em] text-ink">
              Formasi<span className="text-coral">.</span>s1
            </span>
            <span className="mt-1 block font-mono text-[9px] font-medium uppercase tracking-[0.15em] text-ink-soft">
              CPNS 2026 · Informatika
            </span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-0.5 lg:flex"
          aria-label="Navigasi utama"
        >
          <Link href="/#jelajah" className={linkClass(false)}>
            Semua Formasi
          </Link>
          <Link href="/s1-informatika/" className={linkClass(isFokus)}>
            Fokus Jurusan
            <span
              className={[
                "rounded-full px-1.5 py-0.5 font-mono text-[9px] font-bold leading-none",
                isFokus ? "bg-lime text-ink" : "bg-lime-soft text-ink",
              ].join(" ")}
            >
              {fokusCount}
            </span>
          </Link>
          <Link href="/rekomendasi/" className={linkClass(isRekomendasi)}>
            <Star
              size={12}
              strokeWidth={2.4}
              fill="currentColor"
              aria-hidden="true"
              className={isRekomendasi ? "text-lime" : "text-moss"}
            />
            Rekomendasi {rekomendasiCount}
          </Link>
          <Link href="/rasio-pelamar/" className={linkClass(isRasio)}>
            Rasio Pelamar
          </Link>
          <Link href="/pantau/psti-ma-ri/" className={linkClass(isPantau)}>
            Pantau MA RI
          </Link>
          <Link
            href="/#metodologi"
            className={`${linkClass(false)} hidden xl:inline-flex`}
          >
            Cara Baca Data
          </Link>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={SSCASN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-10 items-center gap-1.5 whitespace-nowrap rounded-full border border-ink/15 bg-cream/70 px-4 text-xs font-bold text-ink transition-colors hover:border-ink/35 hover:bg-cream xl:inline-flex"
          >
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#3f8a52]"
              aria-hidden="true"
            />
            Portal SSCASN
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Tutup menu navigasi" : "Buka menu navigasi"}
            className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 bg-cream/70 text-ink transition-colors hover:bg-cream lg:hidden"
          >
            {open ? (
              <X size={18} aria-hidden="true" />
            ) : (
              <Menu size={18} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="menu-mobile"
          className="absolute inset-x-0 top-full border-b border-ink/10 bg-paper px-5 pb-5 pt-3 shadow-[0_28px_50px_-28px_rgba(16,42,34,0.45)] lg:hidden"
        >
          <nav className="flex flex-col gap-1" aria-label="Navigasi mobile">
            <Link
              href="/#jelajah"
              onClick={() => setOpen(false)}
              className="rounded-xl px-4 py-3 text-sm font-bold text-ink transition-colors hover:bg-cream"
            >
              Semua Formasi
            </Link>
            <Link
              href="/s1-informatika/"
              onClick={() => setOpen(false)}
              className={[
                "flex items-center justify-between rounded-xl px-4 py-3 text-sm font-bold transition-colors",
                isFokus ? "bg-ink text-cream" : "text-ink hover:bg-cream",
              ].join(" ")}
            >
              Fokus Jurusan (&lt; 10 / &lt; 20 / &lt; 30)
              <span className="rounded-full bg-lime px-2 py-0.5 font-mono text-[10px] font-bold text-ink">
                {fokusCount}
              </span>
            </Link>
            <Link
              href="/rekomendasi/"
              onClick={() => setOpen(false)}
              className={[
                "flex items-center justify-between rounded-xl px-4 py-3 text-sm font-bold transition-colors",
                isRekomendasi ? "bg-ink text-cream" : "text-ink hover:bg-cream",
              ].join(" ")}
            >
              <span className="inline-flex items-center gap-2">
                <Star
                  size={13}
                  strokeWidth={2.4}
                  fill="currentColor"
                  aria-hidden="true"
                  className={isRekomendasi ? "text-lime" : "text-moss"}
                />
                {rekomendasiCount} Formasi Rekomendasi
              </span>
              <span className="rounded-full bg-lime px-2 py-0.5 font-mono text-[10px] font-bold text-ink">
                {rekomendasiCount}
              </span>
            </Link>
            <Link
              href="/rasio-pelamar/"
              onClick={() => setOpen(false)}
              className={[
                "rounded-xl px-4 py-3 text-sm font-bold transition-colors",
                isRasio ? "bg-ink text-cream" : "text-ink hover:bg-cream",
              ].join(" ")}
            >
              Rasio Pelamar &amp; Kalkulator
            </Link>
            <Link
              href="/pantau/psti-ma-ri/"
              onClick={() => setOpen(false)}
              className={[
                "flex items-center justify-between rounded-xl px-4 py-3 text-sm font-bold transition-colors",
                isPantau ? "bg-ink text-cream" : "text-ink hover:bg-cream",
              ].join(" ")}
            >
              Pantau Formasi MA RI
              <span className="rounded-full bg-lime px-2 py-0.5 font-mono text-[10px] font-bold text-ink">
                632
              </span>
            </Link>
            <Link
              href="/#metodologi"
              onClick={() => setOpen(false)}
              className="rounded-xl px-4 py-3 text-sm font-bold text-ink transition-colors hover:bg-cream"
            >
              Cara Baca Data
            </Link>
            <a
              href={SSCASN_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-between rounded-xl border border-ink/15 bg-cream px-4 py-3 text-sm font-bold text-ink"
            >
              Buka portal SSCASN
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
