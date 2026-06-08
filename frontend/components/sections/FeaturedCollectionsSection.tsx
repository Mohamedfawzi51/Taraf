"use client";

import Image from "next/image";
import Link from "next/link";
import { COLLECTIONS } from "@shared/constants/content";
import { MaterialIcon } from "@frontend/components/ui/MaterialIcon";
import { useHorizontalScroll } from "@frontend/hooks/useHorizontalScroll";

type CollectionItem = {
  id: string;
  slug?: string;
  title: string;
  image: string;
  imageAlt: string;
};

type FeaturedCollectionsSectionProps = {
  collections?: CollectionItem[];
};

export function FeaturedCollectionsSection({
  collections = COLLECTIONS,
}: FeaturedCollectionsSectionProps) {
  const scrollRef = useHorizontalScroll<HTMLDivElement>();

  return (
    <section
      id="collections"
      className="overflow-hidden bg-surface-container-low py-section-gap"
    >
      <div className="container mx-auto mb-12 px-margin-mobile md:px-margin-desktop">
        <h2 className="text-display-lg-mobile font-bold text-on-background md:text-display-lg">
          مجموعات مختارة
        </h2>
        <p className="mt-4 text-on-surface-variant">
          قطع فنية تم اختيارها بعناية لتناسب ذوقك الرفيع في كل مناسبة.
        </p>
      </div>

      <div
        ref={scrollRef}
        className="no-scrollbar flex gap-6 overflow-x-auto pb-12 px-margin-mobile md:px-margin-desktop"
      >
        {collections.map((collection) => (
          <Link
            key={collection.id}
            href={
              collection.slug
                ? `/collections?category=${collection.slug}`
                : "/collections"
            }
            className="glass-card group min-w-[300px] cursor-pointer rounded-2xl p-4 md:min-w-[400px]"
          >
            <article>
              <div className="relative mb-6 h-[500px] overflow-hidden rounded-xl">
                <Image
                  src={collection.image}
                  alt={collection.imageAlt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="400px"
                />
              </div>
              <div className="flex items-center justify-between">
                <h4 className="text-headline-md font-semibold">
                  {collection.title}
                </h4>
                <MaterialIcon name="arrow_forward_ios" className="text-primary" />
              </div>
            </article>
          </Link>
        ))}
      </div>
    </section>
  );
}
