"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { getWhatsappGeneralUrl } from "@/lib/whatsapp";

export function Navbar() {
  const pathname = usePathname();
  const isHideRoute = pathname.startsWith("/akses-karyawan") || pathname.startsWith("/ruang-kendali") || pathname.startsWith("/dashboard");
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (isHideRoute) return null;

  const links = [
    { label: "Beranda", href: "/" },
    { label: "Produk", href: "/#produk" },
    { label: "Artikel", href: "/artikel" },
    { label: "Tentang Kami", href: "/#tentang-kami" },
    { label: "Kontak", href: "/#kontak" },
  ];

  return (
    <nav
      className={`fixed top-0 z-50 w-full transition-all duration-500 ${
        isScrolled
          ? "bg-white shadow-sm text-gray-900"
          : "bg-transparent text-white"
      }`}
    >
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <img src="/images/logo.jpg" alt="Penjelajah Lele" className="h-10 w-auto rounded-full" />
          <span className="font-bold text-lg tracking-tight italic">
            Penjelajah Lele
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                isScrolled
                  ? "text-gray-600 hover:text-gray-900"
                  : "text-white/80 hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href={getWhatsappGeneralUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-500 hover:bg-green-400 text-white text-sm font-bold px-5 py-2.5 rounded-lg transition-colors shadow-sm shadow-green-500/20"
          >
            Konsultasi via WA
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white text-gray-900 border-t border-gray-100 px-6 py-6 space-y-4">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block text-base font-medium text-gray-700 hover:text-green-600"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={getWhatsappGeneralUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="block text-center bg-green-500 hover:bg-green-400 text-white font-bold px-5 py-3 rounded-lg transition-colors shadow-sm shadow-green-500/20"
          >
            Konsultasi via WA Sekarang
          </a>
        </div>
      )}
    </nav>
  );
}
