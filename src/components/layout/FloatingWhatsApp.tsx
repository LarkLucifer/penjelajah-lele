"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";

export function FloatingWhatsApp() {
  const pathname = usePathname();
  const isHideRoute = pathname.startsWith("/akses-karyawan") || pathname.startsWith("/ruang-kendali") || pathname.startsWith("/dashboard");
  if (isHideRoute) return null;

  const waUrl =
    "https://wa.me/6281285960577?text=Halo%20Penjelajah%20Lele,%20saya%20ingin%20tanya-tanya%20dulu...";

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat via WhatsApp"
      className="fixed bottom-6 right-6 z-50 group"
    >
      {/* Pulse ring */}
      <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-30" />

      {/* Button */}
      <div className="relative flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold pl-4 pr-5 py-3.5 rounded-full shadow-lg shadow-green-500/40 hover:shadow-xl hover:shadow-green-500/50 transition-all duration-300 hover:scale-105">
        <MessageCircle className="w-6 h-6 fill-white stroke-white" />
        <span className="text-sm hidden sm:inline">Chat WhatsApp</span>
      </div>
    </a>
  );
}
