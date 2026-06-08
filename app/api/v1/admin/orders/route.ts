import { prisma } from "@backend/lib/prisma";
import { jsonData, jsonError, parsePagination, jsonPaginated } from "@backend/lib/server/api";
import { requireAdmin } from "@backend/lib/server/auth";
import { formatSAR } from "@shared/format";

export async function GET(request: Request) {
  const { error } = await requireAdmin(request);
  if (error) return error;

  const { searchParams } = new URL(request.url);
  const { page, limit, skip } = parsePagination(searchParams);

  const [orders, total] = await Promise.all([
    prisma.order.findMany({
      orderBy: { createdAt: "desc" },
      skip,
      take: limit,
      include: { user: true, items: true },
    }),
    prisma.order.count(),
  ]);

  return jsonPaginated(
    orders.map((order) => ({
      id: order.orderNumber,
      customer: order.user.name,
      initials: order.user.name
        .split(" ")
        .map((w) => w[0])
        .slice(0, 2)
        .join(". "),
      date: order.createdAt.toLocaleString("ar-SA"),
      total: formatSAR(Number(order.total)),
      status: order.status,
      paymentStatus: order.paymentStatus,
    })),
    { page, limit, total, totalPages: Math.max(1, Math.ceil(total / limit)) }
  );
}
