import { prisma } from "@backend/lib/prisma";
import { jsonData, jsonError, jsonPaginated, parsePagination } from "@backend/lib/server/api";
import {
  buildProductOrderBy,
  buildProductWhere,
  mapProductListItem,
  productListInclude,
} from "@backend/lib/server/product-mapper";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const { page, limit, skip } = parsePagination(searchParams);
    const sort = searchParams.get("sort");
    const where = buildProductWhere(searchParams);
    const orderBy = buildProductOrderBy(sort);

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        orderBy,
        skip,
        take: limit,
        include: productListInclude(),
      }),
      prisma.product.count({ where }),
    ]);

    return jsonPaginated(
      products.map(mapProductListItem),
      {
        page,
        limit,
        total,
        totalPages: Math.max(1, Math.ceil(total / limit)),
      }
    );
  } catch {
    return jsonError("INTERNAL_ERROR", "حدث خطأ في الخادم", 500);
  }
}
