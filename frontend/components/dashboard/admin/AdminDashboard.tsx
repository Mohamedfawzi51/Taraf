"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@frontend/contexts/AuthProvider";
import { LoginForm } from "@frontend/components/auth/LoginForm";
import { AdminOrdersTable } from "@frontend/components/dashboard/admin/AdminOrdersTable";
import { AdminStatsGrid } from "@frontend/components/dashboard/admin/AdminStatsGrid";
import { InventoryPanel } from "@frontend/components/dashboard/admin/InventoryPanel";
import { RevenueChart } from "@frontend/components/dashboard/admin/RevenueChart";
import { MaterialIcon } from "@frontend/components/ui/MaterialIcon";
import { fetchAdminStats, fetchAdminOrders } from "@frontend/lib/api/admin";
import type { AdminStatsResponse } from "@frontend/lib/api/types";

type AdminOrder = {
  id: string;
  customer: string;
  initials: string;
  date: string;
  total: string;
  status: string;
  paymentStatus: string;
};

export function AdminDashboard() {
  const { user, loading: authLoading } = useAuth();
  const [stats, setStats] = useState<AdminStatsResponse | null>(null);
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || user.role !== "ADMIN") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLoading(false);
      return;
    }

    Promise.all([fetchAdminStats(), fetchAdminOrders()])
      .then(([statsData, ordersRes]) => {
        setStats(statsData);
        setOrders(ordersRes.data);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [user]);

  if (authLoading) {
    return (
      <div className="py-16 text-center text-on-surface-variant">
        جاري التحميل...
      </div>
    );
  }

  if (!user || user.role !== "ADMIN") {
    return (
      <LoginForm
        title="تسجيل دخول الإدارة"
        hint="استخدم admin@taraf.sa — كلمة المرور: Taraf@123"
      />
    );
  }

  if (loading || !stats) {
    return (
      <div className="py-16 text-center text-on-surface-variant">
        جاري تحميل لوحة الإحصائيات...
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <section className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="mb-2 text-display-lg-mobile font-bold text-primary md:text-display-lg">
            لوحة الإحصائيات
          </h1>
          <p className="text-body-lg text-on-surface-variant">
            مرحباً بك مجدداً، {user.name.split(" ")[0]}. إليك نظرة شاملة على
            أداء &quot;ترف&quot; اليوم.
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

      <AdminStatsGrid stats={stats.stats} />
      <section className="grid grid-cols-1 gap-gutter lg:grid-cols-3">
        <RevenueChart data={stats.revenueChart} />
        <InventoryPanel items={stats.inventory} />
      </section>
      <AdminOrdersTable orders={orders} />
    </div>
  );
}
