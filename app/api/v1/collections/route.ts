import { prisma } from "@/lib/prisma";
import { jsonData } from "@/lib/server/api";
import { mapProductListItem, productListInclude } from "@/lib/server/product-mapper";

export async function GET() {
  const collections = await prisma.collection.findMany({
    orderBy: { sortOrder: "asc" },
    include: {
      products: {
        include: {
          product: { include: productListInclude() },
        },
        orderBy: { sortOrder: "asc" },
      },
    },
  });

  return jsonData(
    collections.map((c) => ({
      id: c.slug,
      title: c.title,
      image: c.image,
      imageAlt: c.imageAlt,
      products: c.products.map((cp) => mapProductListItem(cp.product)),
    }))
  );
}
