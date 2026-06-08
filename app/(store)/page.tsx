import { HeroSection } from "@/components/sections/HeroSection";
import { NewArrivalsSection } from "@/components/sections/NewArrivalsSection";
import { FeaturedCollectionsSection } from "@/components/sections/FeaturedCollectionsSection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { NewsletterSection } from "@/components/sections/NewsletterSection";
import { getHomeData } from "@/lib/services/products";

export default async function Home() {
  const home = await getHomeData();

  return (
    <main className="pt-20">
      <HeroSection hero={home.hero} />
      <div data-reveal>
        <NewArrivalsSection items={home.bentoItems} />
      </div>
      <div data-reveal>
        <FeaturedCollectionsSection collections={home.collections} />
      </div>
      <div data-reveal>
        <FeaturesSection features={home.features} />
      </div>
      <div data-reveal>
        <NewsletterSection />
      </div>
    </main>
  );
}
