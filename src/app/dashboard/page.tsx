"use client";

import { useEffect, useState } from "react";
import {
  Package,
  FileText,
  TrendingUp,
  CheckCircle2,
  Newspaper,
} from "lucide-react";
import { createClient } from "@/utils/supabase/client";

type ActivityItem = {
  type: "product" | "article";
  title: string;
  created_at: string;
};

function timeAgo(dateStr: string): string {
  const now = Date.now();
  const then = new Date(dateStr).getTime();
  const diffMs = now - then;

  const seconds = Math.floor(diffMs / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (seconds < 60) return "Baru saja";
  if (minutes < 60) return `${minutes} menit yang lalu`;
  if (hours < 24) return `${hours} jam yang lalu`;
  if (days === 1) return "Kemarin";
  if (days < 30) return `${days} hari yang lalu`;
  return new Date(dateStr).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function DashboardPage() {
  const [productCount, setProductCount] = useState<number | null>(null);
  const [articleCount, setArticleCount] = useState<number | null>(null);
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const supabase = createClient();

  useEffect(() => {
    async function fetchData() {
      // Counts
      const [productsCountRes, articlesCountRes] = await Promise.all([
        supabase.from("products").select("*", { count: "exact", head: true }),
        supabase.from("articles").select("*", { count: "exact", head: true }),
      ]);

      setProductCount(productsCountRes.count ?? 0);
      setArticleCount(articlesCountRes.count ?? 0);

      // Recent items for activity feed
      const [recentProducts, recentArticles] = await Promise.all([
        supabase
          .from("products")
          .select("title, created_at")
          .order("created_at", { ascending: false })
          .limit(3),
        supabase
          .from("articles")
          .select("title, created_at")
          .order("created_at", { ascending: false })
          .limit(3),
      ]);

      const productItems: ActivityItem[] = (recentProducts.data || []).map(
        (p) => ({ type: "product", title: p.title, created_at: p.created_at })
      );
      const articleItems: ActivityItem[] = (recentArticles.data || []).map(
        (a) => ({ type: "article", title: a.title, created_at: a.created_at })
      );

      const combined = [...productItems, ...articleItems]
        .sort(
          (a, b) =>
            new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        )
        .slice(0, 5);

      setActivities(combined);
    }
    fetchData();
  }, [supabase]);

  const isLoading = productCount === null;

  const stats = [
    {
      label: "Total Produk",
      value: productCount,
      icon: Package,
      iconBg: "bg-emerald-100",
      iconColor: "text-emerald-500",
      change: `+${productCount ?? 0} bulan ini`,
      changeColor: "text-emerald-500",
    },
    {
      label: "Total Artikel",
      value: articleCount,
      icon: FileText,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-500",
      change: `+${articleCount ?? 0} bulan ini`,
      changeColor: "text-emerald-500",
    },
    {
      label: "Pengunjung Bulan Ini",
      value: null as number | null,
      icon: TrendingUp,
      iconBg: "bg-orange-100",
      iconColor: "text-orange-500",
      change: "Menunggu integrasi Vercel Analytics",
      changeColor: "text-zinc-400",
    },
  ];

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-zinc-900 tracking-tight">
          Overview
        </h1>
        <p className="text-[13px] text-zinc-400 mt-1">
          Pantau performa bisnis dan edukasi Anda hari ini.
        </p>
      </div>

      {/* ── Stat Cards ── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="bg-white rounded-2xl p-6 shadow-[0_1px_3px_rgb(0,0,0,0.04)]"
            >
              <div className="flex items-center gap-3 mb-5">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center ${stat.iconBg}`}
                >
                  <Icon
                    className={`w-[18px] h-[18px] ${stat.iconColor}`}
                    strokeWidth={2}
                  />
                </div>
                <span className="text-[13px] text-zinc-500 font-medium">
                  {stat.label}
                </span>
              </div>

              <div className="flex items-end gap-3">
                {isLoading && stat.value !== null ? (
                  <div className="h-10 w-14 bg-zinc-100 rounded-lg animate-pulse" />
                ) : (
                  <p className="text-[38px] font-bold leading-none tracking-tight text-zinc-900">
                    {stat.value !== null
                      ? stat.value.toLocaleString("id-ID")
                      : "—"}
                  </p>
                )}
                <span
                  className={`text-[12px] font-medium pb-1 ${stat.changeColor}`}
                >
                  {stat.change}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Aktivitas Terakhir ── */}
      <div className="bg-white rounded-2xl p-6 shadow-[0_1px_3px_rgb(0,0,0,0.04)]">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-[15px] font-bold text-zinc-900">
            Aktivitas Terakhir
          </h2>
          <span className="text-[12px] font-medium text-emerald-500">
            Terbaru
          </span>
        </div>

        {activities.length === 0 ? (
          <div className="py-8 text-center">
            {isLoading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center gap-3.5">
                    <div className="w-8 h-8 rounded-full bg-zinc-100 animate-pulse shrink-0" />
                    <div className="flex-1 space-y-1.5">
                      <div className="h-3.5 bg-zinc-100 rounded animate-pulse w-3/4" />
                      <div className="h-2.5 bg-zinc-50 rounded animate-pulse w-1/3" />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-[13px] text-zinc-400">
                Belum ada aktivitas. Mulai tambahkan produk atau artikel.
              </p>
            )}
          </div>
        ) : (
          <div className="space-y-1">
            {activities.map((item, i) => {
              const isProduct = item.type === "product";
              const Icon = isProduct ? CheckCircle2 : Newspaper;
              const iconBg = isProduct
                ? "bg-emerald-100 text-emerald-500"
                : "bg-blue-100 text-blue-500";
              const label = isProduct
                ? `Produk ditambahkan: "${item.title}"`
                : `Artikel baru diterbitkan: "${item.title}"`;

              return (
                <div key={`${item.type}-${i}`} className="flex items-start gap-3.5 py-3">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${iconBg}`}
                  >
                    <Icon className="w-4 h-4" strokeWidth={2} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] text-zinc-700 leading-snug">
                      {label}
                    </p>
                    <p className="text-[11px] text-zinc-400 mt-0.5">
                      {timeAgo(item.created_at)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
