"use client";

import { AlertTriangle, RotateCcw } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        {/* Icon */}
        <div className="w-16 h-16 rounded-2xl bg-amber-50 flex items-center justify-center mx-auto mb-6">
          <AlertTriangle className="w-8 h-8 text-amber-500" />
        </div>

        {/* Heading */}
        <h1 className="text-2xl font-bold text-zinc-900 tracking-tight mb-2">
          Terjadi Kesalahan Sistem
        </h1>

        {/* Subtitle */}
        <p className="text-[15px] text-zinc-400 leading-relaxed mb-2">
          Maaf, kami kesulitan mengambil data. Silakan coba lagi.
        </p>

        {/* Error digest (dev only) */}
        {error.digest && (
          <p className="text-[11px] font-mono text-zinc-300 mb-8">
            Kode: {error.digest}
          </p>
        )}
        {!error.digest && <div className="mb-8" />}

        {/* Retry */}
        <button
          onClick={reset}
          className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-[13px] font-semibold px-6 py-3 rounded-xl transition-all shadow-sm shadow-emerald-500/20"
        >
          <RotateCcw className="w-4 h-4" />
          Coba Lagi
        </button>
      </div>
    </div>
  );
}
