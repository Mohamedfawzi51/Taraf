import { HeroSection } from "@frontend/components/sections/HeroSection";
import { NewArrivalsSection } from "@frontend/components/sections/NewArrivalsSection";
import { FeaturedCollectionsSection } from "@frontend/components/sections/FeaturedCollectionsSection";
import { FeaturesSection } from "@frontend/components/sections/FeaturesSection";
import { NewsletterSection } from "@frontend/components/sections/NewsletterSection";
import { getHomeData } from "@backend/lib/services/products";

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
