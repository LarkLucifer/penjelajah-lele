import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays } from "lucide-react";
import { createClient } from "@/utils/supabase/server";
import type { Metadata } from "next";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: article } = await supabase
    .from("articles")
    .select("title, excerpt, content, image_url")
    .eq("slug", slug)
    .eq("status", "published")
    .single();

  if (!article) {
    return { title: "Artikel Tidak Ditemukan" };
  }

  const description =
    article.excerpt ||
    (article.content ? article.content.substring(0, 160).trim() + "..." : "Baca artikel lengkap di Penjelajah Lele Nusantara.");

  const ogImage = article.image_url || "/images/kolam.jpg";

  return {
    title: article.title,
    description,
    openGraph: {
      title: article.title,
      description,
      type: "article",
      url: `https://penjelajahlele.com/artikel/${slug}`,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: article.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description,
      images: [ogImage],
    },
  };
}

export default async function ArtikelDetailPage({ params }: Props) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: article } = await supabase
    .from("articles")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .single();

  if (!article) return notFound();

  const formattedDate = new Date(article.created_at).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  // Split content into paragraphs for better spacing
  const paragraphs = article.content
    ? article.content.split(/\n\s*\n/).filter((p: string) => p.trim())
    : [];

  return (
    <main className="min-h-screen bg-white">
      {/* Spacer for fixed Navbar */}
      <div className="pt-28 md:pt-32" />

      <div className="max-w-3xl mx-auto px-6">
        {/* Back Link */}
        <Link
          href="/artikel"
          className="inline-flex items-center gap-2 text-[13px] font-medium text-emerald-600 hover:text-emerald-700 transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Artikel
        </Link>

        {/* Title & Meta */}
        <header className="mb-8">
          <h1 className="text-3xl md:text-[42px] font-extrabold text-zinc-900 leading-tight tracking-tight mb-4">
            {article.title}
          </h1>
          <div className="flex items-center gap-2 text-zinc-400 text-sm">
            <CalendarDays className="w-4 h-4" />
            <time>{formattedDate}</time>
          </div>
        </header>

        {/* Hero Image */}
        <div className="relative w-full h-[280px] md:h-[420px] rounded-2xl overflow-hidden bg-zinc-100 mb-10 md:mb-14">
          <img
            src={article.image_url || "/images/kolam.jpg"}
            alt={article.title}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Article Body */}
      <article className="max-w-2xl mx-auto px-6 pb-20">
        {/* Excerpt / Lead */}
        {article.excerpt && (
          <p className="text-xl md:text-2xl text-zinc-600 leading-relaxed font-medium mb-10 pb-10 border-b border-zinc-100">
            {article.excerpt}
          </p>
        )}

        {/* Content */}
        {paragraphs.length > 0 ? (
          <div className="space-y-6">
            {paragraphs.map((paragraph: string, i: number) => (
              <p
                key={i}
                className="text-lg md:text-[19px] text-zinc-700 leading-relaxed md:leading-[1.9] tracking-normal"
              >
                {paragraph.trim()}
              </p>
            ))}
          </div>
        ) : article.content ? (
          <div className="text-lg md:text-[19px] text-zinc-700 leading-relaxed md:leading-[1.9] tracking-normal whitespace-pre-wrap">
            {article.content}
          </div>
        ) : (
          <p className="text-zinc-400 italic text-center py-12">
            Konten artikel belum tersedia.
          </p>
        )}

        {/* Bottom Divider & CTA */}
        <div className="mt-16 pt-10 border-t border-zinc-100">
          <div className="bg-zinc-50 rounded-2xl p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-[15px] font-semibold text-zinc-900 mb-1">
                Punya pertanyaan?
              </p>
              <p className="text-[13px] text-zinc-400">
                Konsultasikan langsung dengan tim ahli kami.
              </p>
            </div>
            <a
              href="https://wa.me/6281285960577?text=Halo%20Penjelajah%20Lele,%20saya%20ingin%20tanya-tanya%20dulu..."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-500 hover:bg-emerald-600 text-white text-[13px] font-semibold px-6 py-2.5 rounded-xl transition-all shadow-sm shadow-emerald-500/20 shrink-0"
            >
              Chat via WhatsApp
            </a>
          </div>

          {/* Back to articles */}
          <div className="mt-8 text-center">
            <Link
              href="/artikel"
              className="inline-flex items-center gap-2 text-[13px] font-medium text-zinc-400 hover:text-emerald-600 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Lihat semua artikel
            </Link>
          </div>
        </div>
      </article>
    </main>
  );
}
