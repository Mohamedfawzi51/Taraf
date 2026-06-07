import Image from "next/image";
import { IMAGES } from "@/lib/constants/content";
import { Button } from "@/components/ui/Button";

export function HeroSection() {
  return (
    <section className="hero-mesh relative flex min-h-[90vh] items-center overflow-hidden">
      <div className="absolute inset-0 z-0 min-h-[90vh]">
        <div className="absolute inset-0 z-10 bg-gradient-to-l from-black/80 via-black/40 to-transparent" />
        <Image
          src={IMAGES.hero}
          alt="مشهد فاخر يعكس أناقة الخليج ورفاهية التسوق الرقمي"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
      </div>

      <div className="relative z-20 container mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="max-w-2xl">
          <span className="mb-4 block font-label text-label-caps tracking-[0.2em] text-primary">
            حصرياً في دول الخليج
          </span>
          <h1 className="mb-8 text-display-lg-mobile leading-tight font-bold text-on-background md:text-[4rem]">
            أناقة تتجاوز <br />
            <span className="text-primary italic">حدود الزمن</span>
          </h1>
          <p className="mb-10 max-w-lg leading-relaxed text-on-surface-variant">
            نقدم لك مجموعة مختارة من أرقى العلامات التجارية العالمية المصممة
            خصيصاً لذوقك الرفيع. تجربة تسوق فريدة تجمع بين الأصالة والحداثة
            الرقمية.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button>تسوق التشكيلة الآن</Button>
            <Button variant="outline">استكشف المزيد</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
