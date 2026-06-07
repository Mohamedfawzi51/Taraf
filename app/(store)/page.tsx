import { HeroSection } from "@/components/sections/HeroSection";
import { NewArrivalsSection } from "@/components/sections/NewArrivalsSection";
import { FeaturedCollectionsSection } from "@/components/sections/FeaturedCollectionsSection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { NewsletterSection } from "@/components/sections/NewsletterSection";

export default function Home() {
  return (
    <main className="pt-20">
      <HeroSection />
      <div data-reveal>
        <NewArrivalsSection />
      </div>
      <div data-reveal>
        <FeaturedCollectionsSection />
      </div>
      <div data-reveal>
        <FeaturesSection />
      </div>
      <div data-reveal>
        <NewsletterSection />
      </div>
    </main>
  );
}
