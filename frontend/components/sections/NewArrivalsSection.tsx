import Image from "next/image";
import Link from "next/link";
import { BENTO_ITEMS } from "@shared/constants/content";
import { getProductPath } from "@frontend/lib/constants/products";
import { SectionHeader } from "@frontend/components/ui/SectionHeader";
import { cn } from "@frontend/lib/utils";
import type { BentoItem } from "@frontend/types";

function ProductLink({
  item,
  children,
  className,
}: {
  item: BentoItem;
  children: React.ReactNode;
  className?: string;
}) {
  if (!item.slug) {
    return <article className={cn("block", className)}>{children}</article>;
  }

  return (
    <Link href={getProductPath(item.slug)} className={cn("block", className)}>
      {children}
    </Link>
  );
}

function BentoImage({ item }: { item: BentoItem }) {
  return (
    <div className="absolute inset-0">
      <Image
        src={item.image}
        alt={item.imageAlt}
        fill
        className="object-cover transition-transform duration-700 group-hover:scale-110"
        sizes="(max-width: 768px) 100vw, 50vw"
      />
    </div>
  );
}

function BentoFeatureCard({ item }: { item: BentoItem }) {
  return (
    <ProductLink
      item={item}
      className="group relative block aspect-[4/5] overflow-hidden rounded-xl md:col-span-2 md:row-span-2 md:aspect-auto md:h-full"
    >
      <BentoImage item={item} />
      <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/90 via-transparent to-transparent p-8">
        {item.subtitle && (
          <span className="mb-2 font-bold text-primary">{item.subtitle}</span>
        )}
        <h3 className="mb-4 text-display-lg-mobile font-bold text-white">
          {item.title}
        </h3>
        {item.description && (
          <p className="mb-6 max-w-xs text-on-surface-variant">
            {item.description}
          </p>
        )}
        {item.cta && (
          <span className="w-fit rounded-lg bg-white px-6 py-2 font-bold text-black">
            {item.cta}
          </span>
        )}
      </div>
    </ProductLink>
  );
}

function BentoWideCard({ item }: { item: BentoItem }) {
  return (
    <ProductLink
      item={item}
      className="group relative block aspect-[16/9] overflow-hidden rounded-xl md:col-span-2 md:row-span-1 md:aspect-auto md:h-full"
    >
      <BentoImage item={item} />
      <div className="absolute inset-0 flex flex-col justify-center bg-black/40 p-8 opacity-0 transition-opacity group-hover:opacity-100">
        <h3 className="text-headline-md font-semibold text-white">
          {item.title}
        </h3>
        {item.cta && (
          <span className="mt-4 font-bold text-primary">{item.cta}</span>
        )}
      </div>
    </ProductLink>
  );
}

function BentoSmallCard({ item }: { item: BentoItem }) {
  return (
    <ProductLink
      item={item}
      className="group relative block aspect-[4/5] overflow-hidden rounded-xl md:aspect-auto md:h-full"
    >
      <BentoImage item={item} />
      <div className="absolute inset-0 flex items-end bg-black/20 p-6">
        <span className="font-bold text-white">{item.title}</span>
      </div>
    </ProductLink>
  );
}

function BentoCard({ item }: { item: BentoItem }) {
  switch (item.span) {
    case "feature":
      return <BentoFeatureCard item={item} />;
    case "wide":
      return <BentoWideCard item={item} />;
    default:
      return <BentoSmallCard item={item} />;
  }
}

export function NewArrivalsSection({
  items = BENTO_ITEMS,
}: {
  items?: BentoItem[];
}) {
  return (
    <section className="container mx-auto px-margin-mobile py-section-gap md:px-margin-desktop">
      <SectionHeader
        eyebrow="Modern Classics"
        title="وصل حديثاً"
        action={
          <Link
            href="/collections"
            className="border-b border-primary/20 pb-1 text-primary transition-all hover:border-primary"
          >
            عرض الكل
          </Link>
        }
      />

      <div
        className={cn(
          "grid grid-cols-1 gap-6",
          "md:h-[800px] md:grid-cols-4 md:grid-rows-2 md:items-stretch"
        )}
      >
        {items.map((item) => (
          <BentoCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
