import type { Metadata } from "next";
import { AdminDashboard } from "@frontend/components/dashboard/admin/AdminDashboard";

export const metadata: Metadata = {
  title: "لوحة التحكم الإدارية | ترف",
  description: "نظرة شاملة على أداء متجر ترف وإحصائيات المبيعات.",
};

export default function AdminDashboardPage() {
  return <AdminDashboard />;
}
