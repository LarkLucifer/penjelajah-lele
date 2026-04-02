"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { getWhatsappGeneralUrl } from "@/lib/whatsapp";

export function CtaSection() {
  return (
    <section
      id="kontak"
      className="relative py-20 lg:py-24 bg-[#0f3d1e] overflow-hidden"
    >
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(34,197,94,0.08),transparent_70%)]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative z-10 container mx-auto px-6 text-center"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Siap Memulai Bisnis Budidaya Lele?
        </h2>
        <p className="text-green-200/80 max-w-lg mx-auto mb-10 text-[15px]">
          Hubungi kami sekarang untuk konsultasi gratis dan penawaran terbaik.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href={getWhatsappGeneralUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-500 hover:bg-green-600 text-white font-semibold px-8 py-3 rounded-lg transition-colors text-sm"
          >
            WhatsApp Kami
          </a>
          <Link
            href="#produk"
            className="border border-white/30 hover:bg-white/10 text-white font-semibold px-8 py-3 rounded-lg transition-colors text-sm"
          >
            Lihat Katalog
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
