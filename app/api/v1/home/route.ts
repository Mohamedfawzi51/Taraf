import { prisma } from "@/lib/prisma";
import { jsonData } from "@/lib/server/api";
import { productListInclude, mapProductListItem } from "@/lib/server/product-mapper";
import { BENTO_ITEMS } from "@/lib/constants/content";
import { FEATURES } from "@/lib/constants/content";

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
