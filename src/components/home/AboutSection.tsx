"use client";


import { motion } from "framer-motion";

export function AboutSection() {
  const stats = [
    { value: "500+", label: "Mitra Aktif" },
    { value: "25+", label: "Provinsi" },
    { value: "98%", label: "Tingkat Kepuasan" },
  ];

  return (
    <section id="tentang-kami" className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-6">
        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-4 text-center lg:text-left"
        >
          <span className="text-green-600 text-xs font-semibold uppercase tracking-widest">
            Tentang Kami
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — Image with overlapping stat box */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-gray-100">
              <img
                src="/images/hero.jpg"
                alt="Kolam budidaya lele modern"
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            {/* Overlapping stat box */}
            <div className="absolute -bottom-6 -right-4 md:bottom-6 md:right-6 bg-green-500 text-white rounded-xl px-6 py-4 shadow-lg shadow-green-500/30">
              <p className="text-3xl font-bold">10+</p>
              <p className="text-sm font-medium text-white/90">Tahun Pengalaman</p>
            </div>
          </motion.div>

          {/* Right — Text content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="flex flex-col"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
              Mitra Terpercaya Budidaya Lele Indonesia
            </h2>

            <div className="text-gray-600 leading-relaxed space-y-4 text-[15px] mb-8">
              <p>
                Penjelajah Lele hadir sebagai solusi lengkap bagi para peternak lele di seluruh Indonesia. Kami menyediakan bibit lele Sangkuriang unggul, peralatan budidaya modern, serta pendampingan dari awal hingga panen.
              </p>
              <p>
                Dengan komitmen terhadap kualitas dan kepuasan pelanggan, kami telah membantu ratusan UMKM mengembangkan usaha budidaya lele yang profitable dan berkelanjutan.
              </p>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-6">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl md:text-3xl font-bold text-gray-900">
                    {stat.value}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
