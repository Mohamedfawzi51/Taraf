import { prisma } from "@/lib/prisma";
import { jsonData, jsonError } from "@/lib/server/api";
import {
  mapProductDetail,
  mapRelatedProduct,
  productDetailInclude,
  productListInclude,
} from "@/lib/server/product-mapper";

type RouteContext = { params: Promise<{ slug: string }> };

export async function GET(_request: Request, context: RouteContext) {
  try {
    const { slug } = await context.params;

    const product = await prisma.product.findUnique({
      where: { slug },
      include: productDetailInclude(),
    });

    if (!product) {
      return jsonError("NOT_FOUND", "المنتج غير موجود", 404);
    }

    const related = product.relatedFrom.map((r) =>
      mapRelatedProduct(r.toProduct)
    );

    return jsonData({
      product: mapProductDetail(product),
      related,
    });
  } catch {
    return jsonError("INTERNAL_ERROR", "حدث خطأ في الخادم", 500);
  }
}
