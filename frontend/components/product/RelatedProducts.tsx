import Image from "next/image";
import Link from "next/link";
import type { RelatedProduct } from "@frontend/types";
import { getProductPath } from "@frontend/lib/constants/products";
import { SectionTitle } from "@frontend/components/ui/SectionTitle";
import { MaterialIcon } from "@frontend/components/ui/MaterialIcon";

type RelatedProductsProps = {
  products: RelatedProduct[];
};

export function RelatedProducts({ products }: RelatedProductsProps) {
  if (products.length === 0) return null;

  return (
    <section className="mt-section-gap">
      <div className="flex flex-col gap-8">
        <SectionTitle title="قد يعجبك أيضًا" />
        <div className="grid grid-cols-2 gap-gutter lg:grid-cols-4">
          {products.map((product) => (
            <Link
              key={product.slug}
              href={getProductPath(product.slug)}
              className="group cursor-pointer"
            >
              <div className="relative mb-4 aspect-[3/4] overflow-hidden rounded-lg">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <span className="absolute bottom-4 left-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                  <MaterialIcon name="add_shopping_cart" className="text-white" />
                </span>
              </div>
              <h3 className="text-body-lg text-on-surface">{product.name}</h3>
              <p className="mt-1 font-label text-label-caps tracking-widest text-primary">
                {product.price}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
