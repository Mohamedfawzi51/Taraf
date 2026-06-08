import Link from "next/link";
import { MaterialIcon } from "@frontend/components/ui/MaterialIcon";

export function CartEmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="mb-8 flex h-32 w-32 items-center justify-center rounded-full bg-surface-container">
        <MaterialIcon
          name="shopping_bag"
          className="text-[64px] text-outline-variant"
        />
      </div>
      <h2 className="mb-4 text-headline-md font-bold">حقيبتك فارغة</h2>
      <p className="mb-12 max-w-md text-body-lg text-on-surface-variant">
        لم تضف أي منتجات إلى حقيبتك بعد. اكتشف مجموعتنا الجديدة من المنتجات
        الحصرية.
      </p>
      <Link
        href="/collections"
        className="gold-gradient rounded px-12 py-4 font-semibold text-on-primary transition-all hover:opacity-90"
      >
        ابدأ التسوق
      </Link>
    </div>
  );
}
