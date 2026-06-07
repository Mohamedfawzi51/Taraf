import type { Metadata } from "next";
import { AdminOrdersTable } from "@/components/dashboard/admin/AdminOrdersTable";
import { AdminStatsGrid } from "@/components/dashboard/admin/AdminStatsGrid";
import { InventoryPanel } from "@/components/dashboard/admin/InventoryPanel";
import { RevenueChart } from "@/components/dashboard/admin/RevenueChart";
import { MaterialIcon } from "@/components/ui/MaterialIcon";

export const metadata: Metadata = {
  title: "لوحة التحكم الإدارية | ترف",
  description: "نظرة شاملة على أداء متجر ترف وإحصائيات المبيعات.",
};

export default function AdminDashboardPage() {
  return (
    <div className="space-y-10">
      <section className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="mb-2 text-display-lg-mobile font-bold text-primary md:text-display-lg">
            لوحة الإحصائيات
          </h1>
          <p className="text-body-lg text-on-surface-variant">
            مرحباً بك مجدداً، ناصر. إليك نظرة شاملة على أداء &quot;ترف&quot;
            اليوم.
          </p>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg border border-outline-variant bg-surface-container px-6 py-3 text-body-sm transition-all hover:bg-surface-variant"
          >
            <MaterialIcon name="calendar_today" />
            آخر 30 يوم
          </button>
          <button
            type="button"
            className="gold-glow flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-body-sm font-bold text-on-primary transition-all"
          >
            <MaterialIcon name="download" />
            تصدير التقرير
          </button>
        </div>
      </section>

      <AdminStatsGrid />

      <section className="grid grid-cols-1 gap-gutter lg:grid-cols-3">
        <RevenueChart />
        <InventoryPanel />
      </section>

      <AdminOrdersTable />
    </div>
  );
}
