import type { Metadata } from "next";
import { AccountOrdersTable } from "@/components/dashboard/account/AccountOrdersTable";
import { MembershipCard } from "@/components/dashboard/account/MembershipCard";
import { ProfileCard } from "@/components/dashboard/account/ProfileCard";
import { SavedAddresses } from "@/components/dashboard/account/SavedAddresses";

export const metadata: Metadata = {
  title: "لوحة التحكم | ترف",
  description: "إدارة حسابك وطلباتك وعناوينك في ترف.",
};

export default function AccountDashboardPage() {
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <MembershipCard />
      <ProfileCard />
      <AccountOrdersTable />
      <SavedAddresses />
    </div>
  );
}
