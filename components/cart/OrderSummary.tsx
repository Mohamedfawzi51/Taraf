import Link from "next/link";
import { formatSAR } from "@/lib/format";
import { MaterialIcon } from "@/components/ui/MaterialIcon";

type OrderSummaryProps = {
  subtotal: number;
  vat: number;
  total: number;
};

export function OrderSummary({ subtotal, vat, total }: OrderSummaryProps) {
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

        <div className="space-y-4">
          <button
            type="button"
            className="gold-gradient flex w-full items-center justify-center gap-3 rounded py-4 font-semibold text-on-primary transition-all hover:opacity-90"
          >
            <span>إتمام عملية الشراء</span>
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
