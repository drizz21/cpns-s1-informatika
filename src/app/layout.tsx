import type { Metadata, Viewport } from "next";
import {
  Instrument_Serif,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getRekomendasiFormasi, getStats, getTierStats } from "@/lib/data";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Formasi S-1 Informatika · CPNS 2026",
    template: "%s · Formasi S-1 Informatika",
  },
  description:
    "Peta lengkap 526 formasi CPNS 2026 yang menerima S-1 INFORMATIKA: filter instansi, jenis formasi, lokasi, jumlah jurusan, dan baca detail persyaratan setiap formasi.",
  applicationName: "Formasi.s1",
  keywords: [
    "CPNS 2026",
    "SSCASN",
    "S-1 Informatika",
    "formasi CPNS",
    "CASN 2026",
    "lowongan CPNS",
  ],
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#102a22",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const stats = getStats();
  const tier30 = getTierStats().find((tier) => tier.kode === "lt30");
  const rekomendasiCount = getRekomendasiFormasi().ringkasan.total;

  return (
    <html lang="id">
      <body
        className={`${plusJakarta.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} flex min-h-dvh flex-col bg-paper font-sans text-ink antialiased`}
      >
        <SiteHeader
          fokusCount={tier30?.formasi ?? stats.totalFokus}
          rekomendasiCount={rekomendasiCount}
        />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
