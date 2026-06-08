import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getAllProductSlugs,
  getProductBySlug,
} from "@backend/lib/services/products";
import { ProductGallery } from "@frontend/components/product/ProductGallery";
import { ProductInfo } from "@frontend/components/product/ProductInfo";
import { ProductSpecifications } from "@frontend/components/product/ProductSpecifications";
import { ProductReviews } from "@frontend/components/product/ProductReviews";
import { RelatedProducts } from "@frontend/components/product/RelatedProducts";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const slugs = await getAllProductSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = await getProductBySlug(slug);

  if (!data) {
    return { title: "منتج غير موجود" };
  }

  return {
    title: `${data.product.name} | ترف`,
    description: data.product.description,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const data = await getProductBySlug(slug);

  if (!data) {
    notFound();
  }

  const { product, related: relatedProducts } = data;

  return (
    <main className="mx-auto max-w-container-max overflow-x-hidden px-margin-mobile pb-section-gap pt-32 md:px-margin-desktop">
      <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ProductGallery images={product.images} badge={product.badge} />
        </div>
        <div className="lg:col-span-5">
          <ProductInfo product={product} />
        </div>
      </div>

      <ProductSpecifications specs={product.specs} />
      <ProductReviews
        reviews={product.reviews}
        averageRating={product.averageRating}
      />
      <RelatedProducts products={relatedProducts} />
    </main>
  );
}
