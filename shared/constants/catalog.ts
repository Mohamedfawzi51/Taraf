import type { ProductCategory } from "@frontend/types";

export const CATALOG_CATEGORIES: {
  id: ProductCategory;
  label: string;
}[] = [
  { id: "perfumes", label: "عطور نادرة" },
  { id: "watches", label: "ساعات فاخرة" },
  { id: "bags", label: "حقائب جلدية" },
  { id: "accessories", label: "إكسسوارات ذهبية" },
];

export const CATALOG_BRANDS = [
  { id: "all", label: "الكل" },
  { id: "unique-diamond", label: "الماسة الفريدة" },
  { id: "orad", label: "أوراد" },
  { id: "taraf-collection", label: "ترف كوليكشن" },
] as const;

export type CatalogBrandId = (typeof CATALOG_BRANDS)[number]["id"];

export const SORT_OPTIONS = [
  { id: "newest", label: "الأحدث" },
  { id: "price-asc", label: "السعر: من الأقل للأعلى" },
  { id: "price-desc", label: "السعر: من الأعلى للأقل" },
] as const;

export type SortOptionId = (typeof SORT_OPTIONS)[number]["id"];

export const CATALOG_PAGE_SIZE = 6;

export const CATALOG_TOTAL = 120;
