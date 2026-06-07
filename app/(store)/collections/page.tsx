import type { Metadata } from "next";
import { CatalogBreadcrumbs } from "@/components/collections/CatalogBreadcrumbs";
import { CollectionsView } from "@/components/collections/CollectionsView";
import { PRODUCTS } from "@/lib/constants/products";

export const metadata: Metadata = {
  title: "المجموعات | ترف",
  description: "استكشف مجموعتنا الفاخرة من الساعات والعطور والحقائب والإكسسوارات.",
};

export default function CollectionsPage() {
  return (
    <main className="mx-auto max-w-container-max overflow-x-hidden px-margin-mobile pb-section-gap pt-32 md:px-margin-desktop">
      <CatalogBreadcrumbs
        items={[
          { label: "الرئيسية", href: "/" },
          { label: "المجموعات" },
        ]}
      />
      <CollectionsView products={PRODUCTS} />
    </main>
  );
}
