import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { createClient } from "@/utils/supabase/server";

type Article = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  image_url: string | null;
  created_at: string;
};

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export async function ArticleHighlight() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("articles")
    .select("id, title, slug, excerpt, image_url, created_at")
    .eq("status", "published")
    .order("created_at", { ascending: false })
    .limit(3);

  const articles: Article[] = data || [];

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-14 gap-4">
          <div>
            <span className="text-green-600 text-xs font-semibold uppercase tracking-widest block mb-3">
              Wawasan &amp; Edukasi
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Artikel Terbaru
            </h2>
          </div>
          <Link
            href="/artikel"
            className="group flex items-center gap-2 text-sm font-semibold text-green-600 hover:text-green-700 transition-colors shrink-0"
          >
            Lihat Semua Artikel
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Articles or Empty State */}
        {articles.length === 0 ? (
          <div className="text-center py-16 bg-gray-50 rounded-2xl">
            <p className="text-gray-400 text-sm leading-relaxed">
              Belum ada artikel terbaru saat ini.
              <br />
              Pantau terus untuk tips budidaya lele selanjutnya!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {articles.map((article) => (
              <article key={article.id}>
                <Link
                  href={`/artikel/${article.slug}`}
                  className="group block bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow duration-300"
                >
                  {/* Image */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-100">
                    <img
                      src={article.image_url || "/images/kolam.jpg"}
                      alt={article.title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>

                  {/* Text */}
                  <div className="p-6">
                    <p className="text-xs text-gray-400 mb-2">
                      {formatDate(article.created_at)}
                    </p>
                    <h3 className="text-base font-bold text-gray-900 mb-3 leading-snug group-hover:text-green-600 transition-colors line-clamp-2">
                      {article.title}
                    </h3>
                    {article.excerpt && (
                      <p className="text-sm text-gray-500 leading-relaxed line-clamp-3 mb-4">
                        {article.excerpt}
                      </p>
                    )}
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-green-600 group-hover:gap-2 transition-all">
                      Baca Selengkapnya
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
