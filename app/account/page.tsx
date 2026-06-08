import type { Metadata } from "next";
import { AccountDashboard } from "@frontend/components/dashboard/account/AccountDashboard";

export const metadata: Metadata = {
  title: "لوحة التحكم | ترف",
  description: "إدارة حسابك وطلباتك وعناوينك في ترف.",
};

export default function AccountDashboardPage() {
  return <AccountDashboard />;
}
