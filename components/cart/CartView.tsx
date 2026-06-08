"use client";

import { useCart } from "@/contexts/CartProvider";
import { formatCount } from "@/lib/format";
import { CartEmptyState } from "@/components/cart/CartEmptyState";
import { CartItemCard } from "@/components/cart/CartItemCard";
import { OrderSummary } from "@/components/cart/OrderSummary";

export function CartView() {
  const { items, itemCount, subtotal, vat, total, loading, updateQuantity, removeItem } =
    useCart();

  if (loading) {
    return (
      <div className="py-16 text-center text-on-surface-variant">
        جاري تحميل السلة...
      </div>
    );
  }

  if (items.length === 0) {
    return <CartEmptyState />;
  }

  return (
    <>
      <header className="mb-12">
        <h1 className="mb-2 text-display-lg-mobile font-bold md:text-display-lg">
          حقيبة التسوق
        </h1>
        <p className="text-body-lg text-on-surface-variant">
          لديك {formatCount(itemCount)} قطع في حقيبتك
        </p>
      </header>

      <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          {items.map((item) => (
            <CartItemCard
              key={item.id}
              item={item}
              onUpdateQuantity={(delta) => updateQuantity(item.id, delta)}
              onRemove={() => removeItem(item.id)}
            />
          ))}
        </div>

        <OrderSummary subtotal={subtotal} vat={vat} total={total} />
      </div>
    </>
  );
}
