import { Check } from "lucide-react";
import { getWhatsappProductUrl } from "@/lib/whatsapp";
import { createClient } from "@/utils/supabase/server";

export async function ProductGrid() {
  const supabase = await createClient();
  const { data: dbProductsData } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });

  const dbProducts = dbProductsData || [];

  const coreProducts = [
    {
      badge: "UNGGULAN",
      badgeColor: "bg-green-100 text-green-700",
      title: "Bibit Lele Sangkuriang Premium",
      description:
        "Bibit lele strain Sangkuriang unggulan dengan pertumbuhan cepat dan daya tahan terhadap penyakit yang tinggi. Siap tebar langsung ke kolam.",
      features: [
        "Strain unggul, F2-F3",
        "Daya hidup >95%",
        "Tersedia ukuran 5-7cm",
        "Sertifikat kesehatan ikan",
      ],
      price: "Mulai Rp 150/ekor",
      image: "/images/bibit.jpg",
    },
    {
      badge: "BEST SELLER",
      badgeColor: "bg-orange-100 text-orange-700",
      title: "Kolam Terpal Bundar Fullset",
      description:
        "Paket kolam terpal bundar lengkap dengan rangka besi galvanis, terpal PVC Korea, aerator, dan perlengkapan instalasi. Mudah dipasang, awet bertahun-tahun.",
      features: [
        "Terpal PVC Korea 0.5mm",
        "Rangka besi galvanis",
        "Termasuk aerator & selang",
        "Garansi 1 tahun",
      ],
      price: "Mulai Rp 1.5 Juta",
      image: "/images/kolam.jpg",
    },
    {
      badge: "POPULER",
      badgeColor: "bg-blue-100 text-blue-700",
      title: "Konsultasi Budidaya",
      description:
        "Layanan pendampingan ahli dari persiapan kolam, manajemen kualitas air, pemberian pakan, hingga strategi panen. Cocok untuk pemula maupun yang ingin scale-up.",
      features: [
        "Kunjungan lokasi langsung",
        "Panduan lengkap tertulis",
        "Konsultasi via WhatsApp",
        "Support sampai panen",
      ],
      price: "Mulai Rp 2 Juta",
      image: "/images/konsultasi.jpg",
    },
  ];

  // Map to apply dynamic prices from Supabase if they exist
  const mergedCoreProducts = coreProducts.map((core) => {
    const dbMatch = dbProducts.find(
      (p) => p.title.toLowerCase() === core.title.toLowerCase()
    );
    return {
      ...core,
      displayPrice: dbMatch?.price || core.price,
    };
  });

  // Filter out core products to find completely new ones
  const coreTitles = coreProducts.map((p) => p.title.toLowerCase());
  const additionalProducts = dbProducts.filter(
    (p) => !coreTitles.includes(p.title.toLowerCase())
  );

  return (
    <section id="produk" className="py-20 lg:py-28 bg-gray-50">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="text-green-600 text-xs font-semibold uppercase tracking-widest block mb-3">
            Produk Kami
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Solusi Lengkap Budidaya Lele
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-[15px]">
            Dari bibit unggulan hingga peralatan modern, kami menyediakan
            kebutuhan budidaya Anda.
          </p>
        </div>

        {/* 1. CORE PRODUCTS (Hybrid UI) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {mergedCoreProducts.map((product) => (
            <div
              key={product.title}
              className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow duration-300 flex flex-col relative"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
                <img
                  src={product.image}
                  alt={product.title}
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                />
                {/* Badge */}
                <div className="absolute top-3 left-3">
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full ${product.badgeColor}`}
                  >
                    {product.badge}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-col flex-1 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {product.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-5">
                  {product.description}
                </p>

                {/* Feature List */}
                <ul className="space-y-2 mb-6 flex-1">
                  {product.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm text-gray-600"
                    >
                      <Check className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Price & CTA */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100 mt-auto">
                  <span className="text-sm font-bold text-green-600">
                    {product.displayPrice}
                  </span>
                  <a
                    href={getWhatsappProductUrl(product.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-green-500 hover:bg-green-400 text-white text-sm font-bold px-5 py-2.5 rounded-lg transition-colors shadow-sm shadow-green-500/20"
                  >
                    Tanya Harga via WA
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 2. ADDITIONAL PRODUCTS (Fully Dynamic from Supabase) */}
        {additionalProducts.length > 0 && (
          <div className="mt-16 lg:mt-20">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 border-b border-gray-200 pb-4">
              Produk Lainnya
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {additionalProducts.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-xl overflow-hidden border border-gray-100 hover:shadow-md transition-shadow duration-300 flex flex-col"
                >
                  {/* Simplistic Image */}
                  <div className="relative aspect-video w-full bg-gray-100">
                    <img
                      src={product.image_url || "/images/bibit.jpg"}
                      alt={product.title}
                      className="absolute inset-0 w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  
                  {/* Simplistic Content */}
                  <div className="flex flex-col flex-1 p-5">
                    <h4 className="text-base font-bold text-gray-900 mb-2">
                      {product.title}
                    </h4>
                    {product.description && (
                      <p className="text-xs text-gray-500 line-clamp-2 mb-4">
                        {product.description}
                      </p>
                    )}
                    
                    <div className="pt-3 border-t border-gray-50 mt-auto">
                      <span className="block text-sm font-bold text-green-600 mb-3">
                        {product.price || "Tanya Harga"}
                      </span>
                      <a
                        href={getWhatsappProductUrl(product.title)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block w-full text-center bg-green-50 hover:bg-green-100 text-green-700 text-xs font-bold px-4 py-2 rounded-lg transition-colors"
                      >
                        Pesan via WA
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
