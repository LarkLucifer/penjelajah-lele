import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://penjelajahlele.com"),
  title: {
    default: "Penjelajah Lele Nusantara | Akuakultur Modern & Berkelanjutan",
    template: "%s | Penjelajah Lele",
  },
  description:
    "Penjelajah Lele Nusantara menghadirkan inovasi akuakultur modern untuk budidaya lele premium yang berkelanjutan. Pesan bibit, kolam, dan layanan konsultasi kami.",
  keywords: [
    "bibit lele",
    "kolam terpal",
    "budidaya lele",
    "pakan lele",
    "lele sangkuriang",
    "konsultasi budidaya",
    "akuakultur",
    "peternakan lele",
  ],
  authors: [{ name: "Penjelajah Lele Nusantara" }],
  openGraph: {
    title: "Penjelajah Lele Nusantara | Akuakultur Modern & Berkelanjutan",
    description:
      "Mitra terpercaya untuk budidaya lele modern di Indonesia. Bibit premium, kolam terpal, dan konsultasi ahli.",
    url: "https://penjelajahlele.com",
    siteName: "Penjelajah Lele Nusantara",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "/images/kolam.jpg",
        width: 1200,
        height: 630,
        alt: "Penjelajah Lele Nusantara — Budidaya Lele Modern",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Penjelajah Lele Nusantara | Akuakultur Modern & Berkelanjutan",
    description:
      "Mitra terpercaya untuk budidaya lele modern di Indonesia. Bibit premium, kolam terpal, dan konsultasi ahli.",
    images: ["/images/kolam.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${inter.className} antialiased min-h-screen flex flex-col`}>
        <Navbar />
        <main className="flex-1 flex flex-col">
          {children}
        </main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
