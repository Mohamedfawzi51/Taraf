"use client";

import { useMemo, useState } from "react";
import type { Product, ProductCategory } from "@/types";
import {
  CATALOG_BRANDS,
  CATALOG_CATEGORIES,
  CATALOG_PAGE_SIZE,
  CATALOG_TOTAL,
  SORT_OPTIONS,
  type CatalogBrandId,
  type SortOptionId,
} from "@/lib/constants/catalog";
import { ProductCatalogCard } from "@/components/collections/ProductCatalogCard";
import { MaterialIcon } from "@/components/ui/MaterialIcon";
import { cn } from "@/lib/utils";

type CollectionFiltersProps = {
  selectedCategories: ProductCategory[];
  onCategoriesChange: (categories: ProductCategory[]) => void;
  maxPrice: number;
  onMaxPriceChange: (price: number) => void;
  brand: CatalogBrandId;
  onBrandChange: (brand: CatalogBrandId) => void;
};

export function CollectionFilters({
  selectedCategories,
  onCategoriesChange,
  maxPrice,
  onMaxPriceChange,
  brand,
  onBrandChange,
}: CollectionFiltersProps) {
  const toggleCategory = (id: ProductCategory) => {
    if (selectedCategories.includes(id)) {
      onCategoriesChange(selectedCategories.filter((c) => c !== id));
    } else {
      onCategoriesChange([...selectedCategories, id]);
    }
  };

  return (
    <aside className="w-full shrink-0 md:w-64">
      <div className="glass-surface sticky top-24 rounded-xl p-6">
        <h2 className="mb-6 text-headline-md font-semibold text-primary">
          التصنيفات
        </h2>
        <div className="mb-8 space-y-4">
          {CATALOG_CATEGORIES.map((category) => (
            <label
              key={category.id}
              className="group flex cursor-pointer items-center gap-3"
            >
              <input
                type="checkbox"
                checked={selectedCategories.includes(category.id)}
                onChange={() => toggleCategory(category.id)}
                className="rounded border-outline bg-surface-container text-primary focus:ring-primary"
              />
              <span
                className={cn(
                  "text-body-sm transition-colors",
                  selectedCategories.includes(category.id)
                    ? "text-on-surface"
                    : "text-on-surface-variant group-hover:text-on-surface"
                )}
              >
                {category.label}
              </span>
            </label>
          ))}
        </div>

        <h2 className="mb-6 text-headline-md font-semibold text-primary">
          نطاق السعر
        </h2>
        <div className="mb-8 space-y-4">
          <input
            type="range"
            min={0}
            max={10000}
            step={100}
            value={maxPrice}
            onChange={(e) => onMaxPriceChange(Number(e.target.value))}
            className="h-1 w-full cursor-pointer appearance-none rounded-lg bg-surface-container-high accent-primary"
          />
          <div className="flex justify-between font-label text-label-caps tracking-widest text-on-surface-variant">
            <span>٠ ر.س</span>
            <span>{maxPrice.toLocaleString("ar-SA")}+ ر.س</span>
          </div>
        </div>

        <h2 className="mb-6 text-headline-md font-semibold text-primary">
          الماركة
        </h2>
        <select
          value={brand}
          onChange={(e) => onBrandChange(e.target.value as CatalogBrandId)}
          className="w-full rounded-lg border border-outline-variant bg-surface-container p-3 text-body-sm text-on-surface outline-none focus:border-primary"
        >
          {CATALOG_BRANDS.map((b) => (
            <option key={b.id} value={b.id}>
              {b.label}
            </option>
          ))}
        </select>
      </div>
    </aside>
  );
}

type CollectionsViewProps = {
  products: Product[];
};

export function CollectionsView({ products }: CollectionsViewProps) {
  const [selectedCategories, setSelectedCategories] = useState<ProductCategory[]>(
    ["watches"]
  );
  const [maxPrice, setMaxPrice] = useState(10000);
  const [brand, setBrand] = useState<CatalogBrandId>("all");
  const [sort, setSort] = useState<SortOptionId>("newest");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    let result = products.filter((p) => p.priceAmount <= maxPrice);

    if (selectedCategories.length > 0) {
      result = result.filter((p) => selectedCategories.includes(p.category));
    }

    if (brand !== "all") {
      result = result.filter((p) => p.brand === brand);
    }

    switch (sort) {
      case "price-asc":
        return [...result].sort((a, b) => a.priceAmount - b.priceAmount);
      case "price-desc":
        return [...result].sort((a, b) => b.priceAmount - a.priceAmount);
      default:
        return [...result].sort((a, b) => b.createdAt - a.createdAt);
    }
  }, [products, selectedCategories, maxPrice, brand, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / CATALOG_PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (currentPage - 1) * CATALOG_PAGE_SIZE,
    currentPage * CATALOG_PAGE_SIZE
  );

  const handleFilterChange = <T,>(setter: (v: T) => void, value: T) => {
    setter(value);
    setPage(1);
  };

  return (
    <div className="flex flex-col gap-gutter md:flex-row-reverse">
      <CollectionFilters
        selectedCategories={selectedCategories}
        onCategoriesChange={(v) => handleFilterChange(setSelectedCategories, v)}
        maxPrice={maxPrice}
        onMaxPriceChange={(v) => handleFilterChange(setMaxPrice, v)}
        brand={brand}
        onBrandChange={(v) => handleFilterChange(setBrand, v)}
      />

      <section className="min-w-0 flex-grow">
        <div className="mb-8 flex flex-row-reverse items-center justify-between border-b border-outline-variant pb-4">
          <p className="text-body-sm text-on-surface-variant">
            عرض{" "}
            <span className="font-bold text-on-surface">
              {filtered.length.toLocaleString("ar-SA")}
            </span>{" "}
            من أصل {CATALOG_TOTAL.toLocaleString("ar-SA")} منتج
          </p>
          <div className="flex items-center gap-4">
            <span className="text-body-sm text-on-surface-variant">
              ترتيب حسب:
            </span>
            <select
              value={sort}
              onChange={(e) =>
                handleFilterChange(setSort, e.target.value as SortOptionId)
              }
              className="cursor-pointer border-none bg-transparent text-body-sm text-primary focus:ring-0"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {paginated.length > 0 ? (
          <div className="grid grid-cols-1 gap-gutter sm:grid-cols-2 lg:grid-cols-3">
            {paginated.map((product) => (
              <ProductCatalogCard key={product.slug} product={product} />
            ))}
          </div>
        ) : (
          <div className="py-16 text-center text-on-surface-variant">
            لا توجد منتجات تطابق الفلاتر المحددة.
          </div>
        )}

        {totalPages > 1 && (
          <div className="mt-16 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="flex h-12 w-12 items-center justify-center rounded-lg border border-outline-variant text-on-surface-variant transition-colors hover:border-primary hover:text-primary disabled:opacity-40"
              aria-label="الصفحة السابقة"
            >
              <MaterialIcon name="chevron_right" />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setPage(n)}
                className={cn(
                  "flex h-12 w-12 items-center justify-center rounded-lg font-bold transition-colors",
                  n === currentPage
                    ? "bg-primary text-on-primary"
                    : "border border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary"
                )}
              >
                {n.toLocaleString("ar-SA")}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="flex h-12 w-12 items-center justify-center rounded-lg border border-outline-variant text-on-surface-variant transition-colors hover:border-primary hover:text-primary disabled:opacity-40"
              aria-label="الصفحة التالية"
            >
              <MaterialIcon name="chevron_left" />
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
