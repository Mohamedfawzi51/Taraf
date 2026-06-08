import { prisma } from "@backend/lib/prisma";
import {
  mapProductDetail,
  mapProductListItem,
  mapRelatedProduct,
  productDetailInclude,
  productListInclude,
  buildProductOrderBy,
  buildProductWhere,
} from "@backend/lib/server/product-mapper";

type ProductSlugRow = { slug: string };

type CollectionRow = {
  slug: string;
  title: string;
  image: string;
  imageAlt: string;
};

type RelatedProductRow = Parameters<typeof mapRelatedProduct>[0];

export async function getAllProductSlugs() {
  const products = await prisma.product.findMany({
    select: { slug: true },
  });
  return (products as ProductSlugRow[]).map((p) => p.slug);
}

export async function getProductBySlug(slug: string) {
  const product = await prisma.product.findUnique({
    where: { slug },
    include: productDetailInclude(),
  });

  if (!product) return null;

  const related = product.relatedFrom.map(
    (r: { toProduct: RelatedProductRow }) => mapRelatedProduct(r.toProduct)
  );

  return {
    product: mapProductDetail(product),
    related,
  };
}

export async function listProducts(params: URLSearchParams) {
  const page = Math.max(1, Number(params.get("page") ?? 1));
  const limit = Math.min(100, Math.max(1, Number(params.get("limit") ?? 6)));
  const skip = (page - 1) * limit;
  const sort = params.get("sort");
  const where = buildProductWhere(params);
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

  return {
    products: products.map(mapProductListItem),
    meta: {
      page,
      limit,
      total,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    },
  };
}

export async function getHomeData() {
  const { BENTO_ITEMS, FEATURES } = await import("@shared/constants/content");

  const [collections, featuredProducts] = await Promise.all([
    prisma.collection.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.product.findMany({
      take: 4,
      orderBy: { sortOrder: "desc" },
      include: productListInclude(),
    }),
  ]);

  return {
    hero: {
      title: "أناقة تتجاوز حدود الزمن",
      subtitle: "حصرياً في دول الخليج",
      description:
        "نقدم لك مجموعة مختارة من أرقى العلامات التجارية العالمية المصممة خصيصاً لذوقك الرفيع.",
    },
    bentoItems: BENTO_ITEMS,
    collections: (collections as CollectionRow[]).map((c) => ({
      id: c.slug,
      slug: c.slug,
      title: c.title,
      image: c.image,
      imageAlt: c.imageAlt,
    })),
    featuredProducts: featuredProducts.map(mapProductListItem),
    features: FEATURES,
  };
}
