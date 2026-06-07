import Image from "next/image";
import Link from "next/link";
import { INVENTORY_ITEMS } from "@/lib/constants/dashboard";
import { MaterialIcon } from "@/components/ui/MaterialIcon";
import { cn } from "@/lib/utils";

export function InventoryPanel() {
  return (
    <div className="glass-card flex flex-col gap-6 rounded-xl p-8">
      <h4 className="text-headline-md font-semibold">حالة المخزون</h4>
      <div className="space-y-6">
        {INVENTORY_ITEMS.map((item) => (
          <div key={item.id} className="flex items-center gap-4">
            <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-surface-container">
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover"
                sizes="48px"
              />
            </div>
            <div className="flex-grow">
              <p className="text-body-sm font-bold">{item.name}</p>
              <div className="mt-2 h-1.5 w-full rounded-full bg-surface-container">
                <div
                  className="h-full rounded-full bg-primary"
                  style={{ width: `${item.stock}%` }}
                />
              </div>
            </div>
            <span
              className={cn(
                "text-body-sm",
                item.stock <= 25 && "text-error"
              )}
            >
              {item.stock}%
            </span>
          </div>
        ))}
      </div>
      <Link
        href="/collections"
        className="mt-auto flex items-center gap-2 text-body-sm font-bold text-primary transition-all hover:gap-3"
      >
        عرض جميع المنتجات
        <MaterialIcon name="arrow_back" />
      </Link>
    </div>
  );
}
