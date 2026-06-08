import { DashboardShell } from "@frontend/components/dashboard/DashboardShell";

export default function AccountLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <DashboardShell variant="account">{children}</DashboardShell>
  );
}
