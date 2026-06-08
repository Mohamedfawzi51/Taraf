"use client";

import { useState } from "react";
import type { Product } from "@frontend/types";
import { useCart } from "@frontend/contexts/CartProvider";
import { MaterialIcon } from "@frontend/components/ui/MaterialIcon";
import { cn } from "@frontend/lib/utils";

type ProductInfoProps = {
  product: Product;
};

export function ProductInfo({ product }: ProductInfoProps) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.id ?? "");
  const [isFavorite, setIsFavorite] = useState(false);
  const [adding, setAdding] = useState(false);

  const handleAddToCart = async () => {
    setAdding(true);
    try {
      await addToCart(product.slug, quantity);
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className="sticky top-32 flex h-fit flex-col gap-8">
      <div className="space-y-2">
        <span className="font-label text-label-caps tracking-widest text-primary uppercase">
          {product.collection}
        </span>
        <h1 className="text-display-lg font-bold text-on-surface">{product.name}</h1>
      </div>

      <div className="flex items-center gap-4">
        <span className="text-display-lg-mobile font-bold text-primary">
          {product.price}
        </span>
        {product.originalPrice && (
          <span className="text-body-lg text-on-surface-variant line-through">
            {product.originalPrice}
          </span>
        )}
        {product.discount && (
          <span className="rounded bg-secondary-container/20 px-2 py-1 text-body-sm text-secondary-fixed-dim">
            {product.discount}
          </span>
        )}
      </div>

      <p className="text-body-lg leading-relaxed text-on-surface-variant">
        {product.description}
      </p>

      {product.colors.length > 0 && (
        <div className="space-y-3">
          <label className="block text-headline-md font-semibold text-on-surface">
            اللون المختار
          </label>
          <div className="flex gap-3">
            {product.colors.map((color) => (
              <button
                key={color.id}
                type="button"
                onClick={() => setSelectedColor(color.id)}
                className={cn(
                  "h-10 w-10 rounded-full bg-background p-0.5",
                  selectedColor === color.id
                    ? "border-2 border-primary"
                    : "border border-white/10"
                )}
                aria-label={`اختيار اللون ${color.id}`}
              >
                <div
                  className={cn("h-full w-full rounded-full", color.className)}
                />
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex items-center gap-4 pt-4">
        <div className="glass-surface flex items-center rounded-lg p-1">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="flex h-12 w-12 items-center justify-center text-primary transition-all hover:bg-white/5"
            aria-label="تقليل الكمية"
          >
            <MaterialIcon name="remove" />
          </button>
          <span className="w-12 text-center text-body-lg font-label">
            {quantity.toLocaleString("ar-SA")}
          </span>
          <button
            type="button"
            onClick={() => setQuantity((q) => q + 1)}
            className="flex h-12 w-12 items-center justify-center text-primary transition-all hover:bg-white/5"
            aria-label="زيادة الكمية"
          >
            <MaterialIcon name="add" />
          </button>
        </div>

        <button
          type="button"
          onClick={handleAddToCart}
          disabled={adding}
          className="gold-gradient h-14 flex-1 rounded-lg text-headline-md font-semibold text-on-primary shadow-lg shadow-primary/10 transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-60"
        >
          {adding ? "جاري الإضافة..." : "إضافة إلى السلة"}
        </button>

        <button
          type="button"
          onClick={() => setIsFavorite((f) => !f)}
          className="glass-surface group flex h-14 w-14 items-center justify-center rounded-lg"
          aria-label={isFavorite ? "إزالة من المفضلة" : "إضافة إلى المفضلة"}
          aria-pressed={isFavorite}
        >
          <MaterialIcon
            name="favorite"
            filled={isFavorite}
            className="text-primary"
          />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-8">
        <div className="flex items-center gap-3">
          <MaterialIcon name="verified" className="text-primary" />
          <span className="text-body-sm text-on-surface-variant">
            ضمان لمدة سنتين
          </span>
        </div>
        <div className="flex items-center gap-3">
          <MaterialIcon name="local_shipping" className="text-primary" />
          <span className="text-body-sm text-on-surface-variant">
            توصيل مجاني سريع
          </span>
        </div>
      </div>
    </div>
  );
}
