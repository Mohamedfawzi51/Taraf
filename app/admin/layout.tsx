import { DashboardShell } from "@frontend/components/dashboard/DashboardShell";

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <DashboardShell
      variant="admin"
      footerTagline="التجربة الرقمية الأفخم للتسوق في الخليج العربي، حيث يلتقي التراث بالحداثة."
    >
      {children}
    </DashboardShell>
  );
}
