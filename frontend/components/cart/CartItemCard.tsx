"use client";

import Image from "next/image";
import { useState } from "react";
import type { CartItem } from "@frontend/types";
import { formatSAR } from "@shared/format";
import { MaterialIcon } from "@frontend/components/ui/MaterialIcon";
import { cn } from "@frontend/lib/utils";

type CartItemCardProps = {
  item: CartItem;
  onUpdateQuantity: (delta: number) => void;
  onRemove: () => void;
};

export function CartItemCard({
  item,
  onUpdateQuantity,
  onRemove,
}: CartItemCardProps) {
  const [isRemoving, setIsRemoving] = useState(false);
  const [quantityPulse, setQuantityPulse] = useState(false);

  const handleRemove = () => {
    setIsRemoving(true);
    window.setTimeout(() => onRemove(), 300);
  };

  const handleQuantityChange = (delta: number) => {
    onUpdateQuantity(delta);
    setQuantityPulse(true);
    window.setTimeout(() => setQuantityPulse(false), 200);
  };

  return (
    <article
      className={cn(
        "glass-card group flex flex-col gap-6 p-6 transition-transform duration-200 md:flex-row-reverse hover:scale-[1.01]",
        isRemoving && "translate-y-5 opacity-0"
      )}
    >
      <div className="relative h-40 w-full shrink-0 overflow-hidden bg-surface-container-high md:w-32">
        <Image
          src={item.image}
          alt={item.imageAlt}
          fill
          className="object-cover grayscale transition-all duration-500 group-hover:grayscale-0"
          sizes="128px"
        />
      </div>

      <div className="flex flex-grow flex-col justify-between">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="mb-1 text-headline-md font-semibold">{item.name}</h3>
            <p className="text-body-sm text-on-surface-variant">
              {item.description}
            </p>
          </div>
          <div className="text-left">
            <p className="text-headline-md font-semibold text-primary">
              {formatSAR(item.price * item.quantity)}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-row-reverse items-end justify-between">
          <div className="flex items-center gap-4 rounded-lg bg-surface-container-high px-4 py-2">
            <button
              type="button"
              onClick={() => handleQuantityChange(1)}
              className="text-on-surface-variant transition-colors hover:text-primary"
              aria-label="زيادة الكمية"
            >
              <MaterialIcon name="add" />
            </button>
            <span
              className={cn(
                "px-2 font-label text-body-lg transition-all",
                quantityPulse && "scale-125 text-primary-light"
              )}
            >
              {item.quantity.toLocaleString("ar-SA")}
            </span>
            <button
              type="button"
              onClick={() => handleQuantityChange(-1)}
              disabled={item.quantity <= 1}
              className="text-on-surface-variant transition-colors hover:text-primary disabled:opacity-40"
              aria-label="تقليل الكمية"
            >
              <MaterialIcon name="remove" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleRemove}
            className="flex items-center gap-2 text-body-sm text-error transition-opacity hover:opacity-80"
          >
            <MaterialIcon name="delete" className="text-[20px]" />
            حذف
          </button>
        </div>
      </div>
    </article>
  );
}
