import type { MetadataRoute } from "next";
import { createClient } from "@/utils/supabase/server";

const BASE_URL = "https://penjelajahlele.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Static routes
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/artikel`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.8,
    },
  ];

  // Dynamic article routes
  const supabase = await createClient();
  const { data: articles } = await supabase
    .from("articles")
    .select("slug, created_at")
    .eq("status", "published")
    .order("created_at", { ascending: false });

  const articleRoutes: MetadataRoute.Sitemap = (articles || []).map(
    (article) => ({
      url: `${BASE_URL}/artikel/${article.slug}`,
      lastModified: new Date(article.created_at),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })
  );

  return [...staticRoutes, ...articleRoutes];
}
