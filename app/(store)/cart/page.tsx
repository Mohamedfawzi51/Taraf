import type { Metadata } from "next";
import { CartView } from "@frontend/components/cart/CartView";

export const metadata: Metadata = {
  title: "حقيبة التسوق | ترف",
  description: "راجع منتجاتك وأكمل عملية الشراء من ترف.",
};

export default function CartPage() {
  return (
    <main className="mx-auto min-h-screen max-w-container-max px-margin-mobile pb-section-gap pt-32 md:px-margin-desktop">
      <CartView />
    </main>
  );
}
