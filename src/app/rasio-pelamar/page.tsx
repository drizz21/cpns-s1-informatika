import type { Metadata } from "next";
import { RasioExplorer } from "@/components/rasio-explorer";
import { RasioHero } from "@/components/rasio-hero";
import { RasioInformatika } from "@/components/rasio-informatika";
import { RasioKalkulator } from "@/components/rasio-kalkulator";
import { RasioMetodologi } from "@/components/rasio-metodologi";
import { RasioPeta } from "@/components/rasio-peta";
import { RasioRiwayat } from "@/components/rasio-riwayat";
import {
  getFormasiInformatikaPerInstansi,
  getStatistikInstansiLengkap,
  getStatistikNasional,
  getStatistikPelamar,
} from "@/lib/data";

export const metadata: Metadata = {
  title: "Rasio Pelamar CPNS 2026 per Instansi + Kalkulator Keketatan",
  description:
    "Rasio pelamar dan submit CPNS 2026 di 23 instansi dari data resmi BKN per 21 Desember 2026 pukul 08.00 WIB: 3.217.145 pelamar, 2.577.727 submit, 142.954 kursi. Pendaftaran diperpanjang ke 27 Desember 2026. Lengkap dengan kalkulator keketatan dan riwayat rilis BKN.",
  alternates: { canonical: "/rasio-pelamar/" },
  openGraph: {
    title: "Seberapa Ketat CPNS 2026? Rasio Pelamar per Instansi",
    description:
      "Data resmi BKN 21 Desember 2026 08.00 WIB: 3.217.145 pelamar, 2.577.727 submit, 142.954 kursi di 23 instansi. Bandingkan rasio dan hitung keketatan formasi pilihanmu.",
    type: "article",
  },
};

export default function RasioPelamarPage() {
  const data = getStatistikPelamar();
  const instansi = getStatistikInstansiLengkap();
  const formasiByInstansi = getFormasiInformatikaPerInstansi();
  const nasional = getStatistikNasional();

  return (
    <>
      <RasioHero nasional={nasional} snapshotLabel={data.snapshot.label} />
      <RasioKalkulator
        instansi={instansi}
        ambang={data.kategori.ambang}
        nasional={nasional}
        snapshotLabel={data.snapshot.label}
      />
      <RasioPeta
        instansi={instansi}
        ambang={data.kategori.ambang}
        nasional={nasional}
      />
      <RasioExplorer
        instansi={instansi}
        ambang={data.kategori.ambang}
        formasiByInstansi={formasiByInstansi}
      />
      <RasioRiwayat
        riwayat={data.riwayat}
        kebutuhan={data.ringkasan.kebutuhan}
      />
      <RasioInformatika instansi={instansi} />
      <RasioMetodologi data={data} />
    </>
  );
}
