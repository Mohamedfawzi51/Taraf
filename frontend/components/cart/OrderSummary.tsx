"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@frontend/contexts/AuthProvider";
import { useCart } from "@frontend/contexts/CartProvider";
import { checkout } from "@frontend/lib/api/cart";
import { fetchAddresses } from "@frontend/lib/api/auth";
import { ApiClientError } from "@frontend/lib/api/client";
import { formatSAR } from "@shared/format";
import { MaterialIcon } from "@frontend/components/ui/MaterialIcon";

type OrderSummaryProps = {
  subtotal: number;
  vat: number;
  total: number;
};

export function OrderSummary({ subtotal, vat, total }: OrderSummaryProps) {
  const { user } = useAuth();
  const { refreshCart } = useCart();
  const router = useRouter();
  const [checkingOut, setCheckingOut] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCheckout = async () => {
    if (!user) {
      router.push("/account");
      return;
    }

    setCheckingOut(true);
    setError(null);
    try {
      const addresses = await fetchAddresses();
      const defaultAddress =
        addresses.find((a) => a.isDefault) ?? addresses[0];
      if (!defaultAddress) {
        setError("يرجى إضافة عنوان شحن من لوحة الحساب");
        return;
      }
      await checkout(defaultAddress.id);
      await refreshCart();
      router.push("/account");
    } catch (err) {
      setError(
        err instanceof ApiClientError ? err.message : "فشل إتمام الطلب"
      );
    } finally {
      setCheckingOut(false);
    }
  };

  return (
    <aside className="lg:col-span-4">
      <div className="glass-card sticky top-28 p-8">
        <h2 className="mb-8 text-headline-md font-semibold">ملخص الطلب</h2>

        <div className="mb-8 space-y-4 border-b border-white/5 pb-8">
          <div className="flex justify-between text-body-lg">
            <span className="text-on-surface-variant">المجموع الفرعي</span>
            <span>{formatSAR(subtotal)}</span>
          </div>
          <div className="flex justify-between text-body-lg">
            <span className="text-on-surface-variant">الشحن (تقديري)</span>
            <span className="text-secondary-light">مجاني</span>
          </div>
          <div className="flex justify-between text-body-lg">
            <span className="text-on-surface-variant">ضريبة القيمة المضافة</span>
            <span>{formatSAR(vat)}</span>
          </div>
        </div>

        <div className="mb-8 flex justify-between">
          <span className="text-headline-md font-semibold">الإجمالي</span>
          <span className="text-headline-md font-semibold text-primary">
            {formatSAR(total)}
          </span>
        </div>

        {error && (
          <p className="mb-4 text-body-sm text-error" role="alert">
            {error}
          </p>
        )}

        <div className="space-y-4">
          <button
            type="button"
            onClick={handleCheckout}
            disabled={checkingOut}
            className="gold-gradient flex w-full items-center justify-center gap-3 rounded py-4 font-semibold text-on-primary transition-all hover:opacity-90 disabled:opacity-60"
          >
            <span>{checkingOut ? "جاري المعالجة..." : "إتمام عملية الشراء"}</span>
            <MaterialIcon name="arrow_back" />
          </button>
          <Link
            href="/collections"
            className="flex w-full items-center justify-center rounded border border-outline-variant py-4 text-body-lg text-on-surface transition-all hover:bg-surface-container-high"
          >
            متابعة التسوق
          </Link>
        </div>

        <div className="mt-8 flex items-center gap-3 rounded border border-secondary-container/20 bg-secondary-container/10 p-4">
          <MaterialIcon name="verified" className="text-secondary-light" />
          <p className="text-body-sm text-secondary-light">
            شحن مجاني وسريع لجميع مدن المملكة العربية السعودية
          </p>
        </div>
      </div>
    </aside>
  );
}
