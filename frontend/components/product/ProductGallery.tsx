"use client";

import { useState } from "react";
import Image from "next/image";
import type { Product } from "@frontend/types";
import { cn } from "@frontend/lib/utils";

type ProductGalleryProps = {
  images: Product["images"];
  badge?: string;
};

export function ProductGallery({ images, badge }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = images[activeIndex];

  return (
    <div className="flex flex-col gap-4">
      <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-lg">
        <Image
          src={activeImage.src}
          alt={activeImage.alt}
          fill
          priority
          className="object-cover transition-all duration-300 group-hover:scale-105"
          sizes="(max-width: 1024px) 100vw, 58vw"
        />
        {badge && (
          <div className="absolute top-6 right-6">
            <span className="rounded-lg bg-primary-container px-4 py-1 font-label text-label-caps tracking-widest text-on-primary-container">
              {badge}
            </span>
          </div>
        )}
      </div>

      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-4">
          {images.map((image, index) => (
            <button
              key={image.src}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={cn(
                "relative aspect-square cursor-pointer overflow-hidden rounded-lg border transition-all hover:opacity-90",
                index === activeIndex
                  ? "border-2 border-primary"
                  : "border border-white/5 hover:border-primary/50"
              )}
              aria-label={`عرض صورة ${index + 1}`}
              aria-pressed={index === activeIndex}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover"
                sizes="120px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
