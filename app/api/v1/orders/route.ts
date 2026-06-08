import { z } from "zod";
import { prisma } from "@backend/lib/prisma";
import { jsonData, jsonError, parsePagination, jsonPaginated } from "@backend/lib/server/api";
import { requireAuth } from "@backend/lib/server/auth";
import { mapOrderStatus } from "@backend/lib/server/product-mapper";
import { formatSAR } from "@shared/format";

export async function GET(request: Request) {
  const { user, error } = await requireAuth(request);
  if (error) return error;

  const { searchParams } = new URL(request.url);
  const { page, limit, skip } = parsePagination(searchParams);

  const [orders, total] = await Promise.all([
    prisma.order.findMany({
      where: { userId: user!.id },
      orderBy: { createdAt: "desc" },
      skip,
      take: limit,
      include: {
        items: true,
      },
    }),
    prisma.order.count({ where: { userId: user!.id } }),
  ]);

  return jsonPaginated(
    orders.map((order) => ({
      id: order.orderNumber,
      date: order.createdAt.toLocaleDateString("ar-SA", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
      total: formatSAR(Number(order.total)),
      status: mapOrderStatus(order.status),
      statusCode: order.status,
      images: order.items.map((i) => i.image),
    })),
    { page, limit, total, totalPages: Math.max(1, Math.ceil(total / limit)) }
  );
}
