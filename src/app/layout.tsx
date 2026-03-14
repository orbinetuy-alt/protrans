import type { Metadata } from "next";
import { Barlow_Condensed, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const BASE_URL = "https://protrans.bo";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Protrans Bolivia | Transporte Internacional de Carga",
    template: "%s | Protrans Bolivia",
  },
  description:
    "Protrans Bolivia: empresa de transporte terrestre internacional especializada en importación y exportación de mercancías. Operamos en Bolivia, Argentina, Brasil, Chile, Paraguay, Perú y Uruguay.",
  keywords: [
    "transporte internacional Bolivia",
    "transporte de carga Bolivia",
    "importación exportación Bolivia",
    "logística Bolivia",
    "transporte terrestre Sudamérica",
    "flete internacional Bolivia",
    "operaciones portuarias Bolivia",
    "Protrans Bolivia",
  ],
  authors: [{ name: "Protrans Bolivia", url: BASE_URL }],
  creator: "Protrans Bolivia",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    type: "website",
    locale: "es_BO",
    url: BASE_URL,
    siteName: "Protrans Bolivia",
    title: "Protrans Bolivia | Transporte Internacional de Carga",
    description:
      "Soluciones integrales de transporte terrestre internacional desde y hacia Bolivia. Más de una década moviendo negocios con confianza y seguridad.",
    images: [
      {
        url: "/hero.png",
        width: 1200,
        height: 630,
        alt: "Protrans Bolivia - Transporte Internacional de Carga",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Protrans Bolivia | Transporte Internacional de Carga",
    description:
      "Soluciones integrales de transporte terrestre internacional desde y hacia Bolivia.",
    images: ["/hero.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${barlowCondensed.variable} ${inter.variable} antialiased`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
