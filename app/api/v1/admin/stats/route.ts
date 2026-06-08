import { prisma } from "@backend/lib/prisma";
import { jsonData, jsonError } from "@backend/lib/server/api";
import { requireAdmin } from "@backend/lib/server/auth";
import { formatSAR } from "@shared/format";
import { productListInclude } from "@backend/lib/server/product-mapper";

export async function GET(request: Request) {
  const { error } = await requireAdmin(request);
  if (error) return error;

  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const [orders, customers, products, paidOrders] = await Promise.all([
    prisma.order.count(),
    prisma.user.count({ where: { role: "CUSTOMER" } }),
    prisma.product.findMany({
      take: 5,
      orderBy: { stock: "asc" },
      include: productListInclude(),
    }),
    prisma.order.findMany({
      where: {
        createdAt: { gte: thirtyDaysAgo },
        paymentStatus: "PAID",
      },
    }),
  ]);

  const totalSales = paidOrders.reduce((sum, o) => sum + Number(o.total), 0);

  const inventory = products.map((p) => ({
    id: p.id,
    name: p.name,
    stock: p.stock,
    image: p.images[0]?.src ?? "",
  }));

  return jsonData({
    stats: [
      {
        id: "sales",
        label: "إجمالي المبيعات",
        value: formatSAR(totalSales),
        change: "+12.5%",
        trend: "up",
      },
      {
        id: "orders",
        label: "إجمالي الطلبات",
        value: `${orders.toLocaleString("ar-SA")} طلب`,
        change: "+5.2%",
        trend: "up",
      },
      {
        id: "customers",
        label: "عملاء جدد",
        value: `${customers.toLocaleString("ar-SA")} عميل`,
        change: "-1.8%",
        trend: "down",
      },
      {
        id: "conversion",
        label: "معدل التحويل",
        value: "4.82%",
        change: "+2.4%",
        trend: "up",
      },
    ],
    revenueChart: [
      { period: "أسبوع 1", sales: totalSales * 0.4, returns: totalSales * 0.05 },
      { period: "أسبوع 2", sales: totalSales * 0.75, returns: totalSales * 0.08 },
      { period: "أسبوع 3", sales: totalSales * 0.95, returns: totalSales * 0.03 },
      { period: "أسبوع 4", sales: totalSales * 0.6, returns: totalSales * 0.06 },
      { period: "أسبوع 5", sales: totalSales * 0.82, returns: totalSales * 0.04 },
    ],
    inventory,
  });
}
