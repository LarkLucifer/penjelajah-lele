import { Hero } from "@/components/home/Hero";
import { AboutSection } from "@/components/home/AboutSection";
import { ProductGrid } from "@/components/home/ProductGrid";
import { ArticleHighlight } from "@/components/home/ArticleHighlight";
import { CtaSection } from "@/components/home/CtaSection";

export default function Home() {
  return (
    <div className="flex flex-col w-full min-h-screen">
      <Hero />
      <AboutSection />
      <ProductGrid />
      <ArticleHighlight />
      <CtaSection />
    </div>
  );
}
