import { prisma } from "@backend/lib/prisma";
import { jsonData } from "@backend/lib/server/api";
import { productListInclude, mapProductListItem } from "@backend/lib/server/product-mapper";
import { BENTO_ITEMS } from "@shared/constants/content";
import { FEATURES } from "@shared/constants/content";

export async function GET() {
  const [collections, featuredProducts] = await Promise.all([
    prisma.collection.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.product.findMany({
      take: 4,
      orderBy: { sortOrder: "desc" },
      include: productListInclude(),
    }),
  ]);

  return jsonData({
    hero: {
      title: "أناقة تتجاوز حدود الزمن",
      subtitle: "حصرياً في دول الخليج",
      description:
        "نقدم لك مجموعة مختارة من أرقى العلامات التجارية العالمية المصممة خصيصاً لذوقك الرفيع.",
    },
    bentoItems: BENTO_ITEMS,
    collections,
    featuredProducts: featuredProducts.map(mapProductListItem),
    features: FEATURES,
  });
}
