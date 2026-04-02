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

export default async function ArtikelIndexPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("articles")
    .select("id, title, slug, excerpt, image_url, created_at")
    .eq("status", "published")
    .order("created_at", { ascending: false });

  const articles: Article[] = data || [];

  return (
    <main className="min-h-screen bg-white">
      {/* Page Header */}
      <section className="bg-gray-50 border-b border-gray-100">
        <div className="container mx-auto px-6 py-16 md:py-20 text-center">
          <span className="text-green-600 text-xs font-semibold uppercase tracking-widest block mb-3">
            Wawasan &amp; Edukasi
          </span>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Kumpulan Artikel &amp; Tips Budidaya Lele
          </h1>
          <p className="text-gray-500 max-w-xl mx-auto text-[15px]">
            Pelajari teknik budidaya terbaik, tips perawatan kolam, dan strategi
            bisnis lele dari para ahli kami.
          </p>
        </div>
      </section>

      {/* Article Grid */}
      <section className="container mx-auto px-6 py-14 md:py-20">
        {articles.length === 0 ? (
          <div className="text-center py-20 bg-gray-50 rounded-2xl">
            <p className="text-gray-400 text-sm leading-relaxed">
              Belum ada artikel yang dipublikasikan saat ini.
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
                    <h2 className="text-base font-bold text-gray-900 mb-3 leading-snug group-hover:text-green-600 transition-colors line-clamp-2">
                      {article.title}
                    </h2>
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
      </section>
    </main>
  );
}
