import Link from "next/link";
import { Fish, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        {/* Icon */}
        <div className="w-16 h-16 rounded-2xl bg-emerald-50 flex items-center justify-center mx-auto mb-6">
          <Fish className="w-8 h-8 text-emerald-500" />
        </div>

        {/* 404 */}
        <p className="text-7xl font-extrabold text-emerald-600 tracking-tight mb-4">
          404
        </p>

        {/* Heading */}
        <h1 className="text-2xl font-bold text-zinc-900 tracking-tight mb-2">
          Waduh, Kolam Kosong!
        </h1>

        {/* Subtitle */}
        <p className="text-[15px] text-zinc-400 leading-relaxed mb-8">
          Halaman yang Anda cari tidak ditemukan atau sudah dipindahkan.
        </p>

        {/* CTA */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-[13px] font-semibold px-6 py-3 rounded-xl transition-all shadow-sm shadow-emerald-500/20"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
}
