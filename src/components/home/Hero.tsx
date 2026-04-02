"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { getWhatsappGeneralUrl } from "@/lib/whatsapp";

export function Hero() {
  return (
    <section className="relative w-full min-h-[90vh] md:min-h-screen overflow-hidden bg-gray-900">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero.png"
          alt="Kolam budidaya lele modern dari udara"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        {/* Dark gradient — heavier on the left for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
      </div>

      {/* Content — pinned to the left */}
      <div className="relative z-10 container mx-auto px-6 h-full min-h-[90vh] md:min-h-screen flex items-end pb-20 md:pb-28 lg:pb-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="max-w-2xl"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-green-500/20 border border-green-400/30 backdrop-blur-sm text-green-300 text-xs font-semibold uppercase tracking-wider px-4 py-1.5 rounded-full mb-6">
            <span className="w-2 h-2 bg-green-400 rounded-full" />
            Penjelajah Lele Nusantara
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Kualitas Nusantara.{" "}
            <br className="hidden sm:block" />
            Standar Global.
          </h1>

          {/* Subtitle */}
          <p className="text-base md:text-lg text-white/80 mb-8 max-w-lg leading-relaxed">
            Mitra terpercaya untuk bibit lele unggulan, peralatan budidaya modern, dan pendampingan usaha dari hulu ke hilir.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap items-center gap-4 mb-8">
            <a
              href={getWhatsappGeneralUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 hover:bg-green-400 text-white font-bold px-8 py-3.5 rounded-lg transition-colors text-sm shadow-lg shadow-green-500/30"
            >
              Tanya Harga via WA
            </a>
            <a
              href={getWhatsappGeneralUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-white/50 hover:bg-white hover:text-gray-900 text-white font-bold px-8 py-3.5 rounded-lg transition-all text-sm backdrop-blur-sm"
            >
              Konsultasi via WA Sekarang
            </a>
          </div>

          {/* Trust Indicators */}
          <div className="flex items-center gap-6 text-white/60 text-xs">
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
              Sangkuriang Premium
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
              Tersedia se-Indonesia
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
