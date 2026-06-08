"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Product } from "@frontend/types";
import { useCart } from "@frontend/contexts/CartProvider";
import { getProductPath } from "@frontend/lib/constants/products";
import { MaterialIcon } from "@frontend/components/ui/MaterialIcon";
import { cn } from "@frontend/lib/utils";

type ProductCatalogCardProps = {
  product: Product;
};

export function ProductCatalogCard({ product }: ProductCatalogCardProps) {
  const { addToCart } = useCart();
  const [isFavorite, setIsFavorite] = useState(false);
  const [adding, setAdding] = useState(false);

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setAdding(true);
    try {
      await addToCart(product.slug, 1);
    } finally {
      setAdding(false);
    }
  };

  return (
    <article className="group relative overflow-hidden rounded-lg bg-surface-container-low transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(242,202,80,0.1)]">
      <Link href={getProductPath(product.slug)} className="block">
        <div className="relative aspect-[3/4] overflow-hidden bg-black">
          <Image
            src={product.images[0].src}
            alt={product.images[0].alt}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>
      </Link>

      <div className="p-6 text-right">
        <div className="mb-2 flex items-start justify-between">
          {product.listBadge ? (
            <span
              className={cn(
                "rounded px-2 py-1 font-label text-[10px] tracking-widest",
                product.listBadge.variant === "secondary" &&
                  "bg-secondary-container/20 text-secondary-light",
                product.listBadge.variant === "primary" &&
                  "bg-primary-container/20 text-primary"
              )}
            >
              {product.listBadge.label}
            </span>
          ) : (
            <span className="invisible px-2 py-1 text-[10px]">.</span>
          )}
          <button
            type="button"
            onClick={() => setIsFavorite((f) => !f)}
            className="text-on-surface-variant transition-colors hover:text-primary"
            aria-label={isFavorite ? "إزالة من المفضلة" : "إضافة إلى المفضلة"}
            aria-pressed={isFavorite}
          >
            <MaterialIcon name="favorite" filled={isFavorite} />
          </button>
        </div>

        <Link href={getProductPath(product.slug)} className="block">
          <h3 className="mb-2 text-headline-md font-semibold text-on-surface">
            {product.name}
          </h3>
          {product.listDescription && (
            <p className="mb-4 text-body-sm text-on-surface-variant">
              {product.listDescription}
            </p>
          )}
        </Link>

        <div className="flex items-center justify-between">
          <span className="text-headline-md font-semibold text-primary">
            {product.price}
          </span>
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={adding}
            className="flex h-10 w-10 items-center justify-center rounded-full gold-gradient text-on-primary disabled:opacity-60"
            aria-label={`إضافة ${product.name} إلى السلة`}
          >
            <MaterialIcon name="add_shopping_cart" filled />
          </button>
        </div>
      </div>
    </article>
  );
}
