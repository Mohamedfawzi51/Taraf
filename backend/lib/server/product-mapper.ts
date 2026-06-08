import type {
  Brand,
  ListBadgeVariant,
  Product,
  ProductCategory,
  ProductColor,
  ProductImage,
  ProductReview,
  ProductSpec,
} from "@prisma/client";
import { formatSAR } from "@shared/format";

type ProductWithRelations = Product & {
  images: ProductImage[];
  colors: ProductColor[];
  specs: ProductSpec[];
  reviews: ProductReview[];
  relatedFrom?: { toProduct: ProductWithRelationsLite }[];
};

type ProductWithRelationsLite = Product & {
  images: ProductImage[];
};

const BRAND_TO_API: Record<Brand, string> = {
  unique_diamond: "unique-diamond",
  orad: "orad",
  taraf_collection: "taraf-collection",
};

const BRAND_FROM_API: Record<string, Brand> = {
  "unique-diamond": "unique_diamond",
  orad: "orad",
  "taraf-collection": "taraf_collection",
};

export function brandToApi(brand: Brand) {
  return BRAND_TO_API[brand];
}

export function brandFromApi(brand: string): Brand | undefined {
  return BRAND_FROM_API[brand];
}

function listBadgeFromProduct(product: Product) {
  if (!product.listBadgeLabel || !product.listBadgeVariant) return undefined;
  return {
    label: product.listBadgeLabel,
    variant: product.listBadgeVariant as "primary" | "secondary",
  };
}

function discountFromProduct(product: Product) {
  if (!product.originalPriceAmount || !product.discountLabel) return {};
  return {
    originalPrice: formatSAR(Number(product.originalPriceAmount)),
    discount: product.discountLabel,
  };
}

export function mapProductListItem(product: ProductWithRelationsLite) {
  return {
    slug: product.slug,
    collection: product.collection,
    name: product.name,
    badge: product.badge ?? undefined,
    price: formatSAR(Number(product.priceAmount)),
    priceAmount: Number(product.priceAmount),
    ...discountFromProduct(product),
    description: product.description,
    listDescription: product.listDescription ?? undefined,
    category: product.category as ProductCategory,
    brand: brandToApi(product.brand),
    listBadge: listBadgeFromProduct(product),
    images: product.images.map((img) => ({ src: img.src, alt: img.alt })),
    createdAt: product.sortOrder,
  };
}

export function mapProductDetail(product: ProductWithRelations) {
  return {
    ...mapProductListItem(product),
    colors: product.colors.map((c) => ({
      id: c.colorId,
      className: c.className,
    })),
    specs: product.specs.map((s) => ({ label: s.label, value: s.value })),
    reviews: product.reviews.map((r) => ({
      id: r.id,
      author: r.author,
      date: formatReviewDate(r.createdAt),
      rating: r.rating,
      content: r.content,
    })),
    averageRating: Number(product.averageRating),
    relatedSlugs:
      product.relatedFrom?.map((r) => r.toProduct.slug) ?? [],
  };
}

export function mapRelatedProduct(product: ProductWithRelationsLite) {
  return {
    slug: product.slug,
    name: product.name,
    price: formatSAR(Number(product.priceAmount)),
    image: product.images[0]?.src ?? "",
    imageAlt: product.images[0]?.alt ?? product.name,
  };
}

function formatReviewDate(date: Date) {
  const diff = Date.now() - date.getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  if (days < 7) return "قبل أسبوع";
  if (days < 30) return "قبل شهر";
  return date.toLocaleDateString("ar-SA");
}

export function productListInclude() {
  return {
    images: { orderBy: { sortOrder: "asc" as const } },
  };
}

export function productDetailInclude() {
  return {
    images: { orderBy: { sortOrder: "asc" as const } },
    colors: true,
    specs: { orderBy: { sortOrder: "asc" as const } },
    reviews: { orderBy: { createdAt: "desc" as const } },
    relatedFrom: {
      include: {
        toProduct: {
          include: productListInclude(),
        },
      },
    },
  };
}

export function buildProductWhere(params: URLSearchParams) {
  const category = params.get("category");
  const brand = params.get("brand");
  const minPrice = params.get("minPrice");
  const maxPrice = params.get("maxPrice");

  const where: Record<string, unknown> = {};

  if (category) {
    const categories = category.split(",").filter(Boolean);
    if (categories.length === 1) {
      where.category = categories[0] as ProductCategory;
    } else if (categories.length > 1) {
      where.category = { in: categories as ProductCategory[] };
    }
  }

  const apiBrand = brand && brand !== "all" ? brandFromApi(brand) : undefined;
  if (apiBrand) {
    where.brand = apiBrand;
  }

  if (minPrice || maxPrice) {
    where.priceAmount = {
      ...(minPrice ? { gte: Number(minPrice) } : {}),
      ...(maxPrice ? { lte: Number(maxPrice) } : {}),
    };
  }

  return where;
}

export function buildProductOrderBy(sort: string | null) {
  switch (sort) {
    case "price-asc":
      return { priceAmount: "asc" as const };
    case "price-desc":
      return { priceAmount: "desc" as const };
    default:
      return { sortOrder: "desc" as const };
  }
}

export function mapOrderStatus(status: string) {
  const labels: Record<string, string> = {
    PENDING: "قيد الانتظار",
    PROCESSING: "قيد المعالجة",
    SHIPPED: "في الطريق",
    DELIVERED: "تم التوصيل",
    CANCELLED: "ملغي",
  };
  return labels[status] ?? status;
}
