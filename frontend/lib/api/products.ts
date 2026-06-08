import type { Product, RelatedProduct } from "@frontend/types";
import { apiFetch, unwrapData } from "@frontend/lib/api/client";
import type { PaginatedMeta } from "@frontend/lib/api/types";

export type ProductListParams = {
  category?: string | string[];
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: string;
  page?: number;
  limit?: number;
};

export async function fetchProducts(params: ProductListParams = {}) {
  const search = new URLSearchParams();
  if (params.category) {
    const value = Array.isArray(params.category)
      ? params.category.join(",")
      : params.category;
    search.set("category", value);
  }
  if (params.brand) search.set("brand", params.brand);
  if (params.minPrice != null) search.set("minPrice", String(params.minPrice));
  if (params.maxPrice != null) search.set("maxPrice", String(params.maxPrice));
  if (params.sort) search.set("sort", params.sort);
  if (params.page) search.set("page", String(params.page));
  if (params.limit) search.set("limit", String(params.limit));

  const qs = search.toString();
  return apiFetch<{ data: Product[]; meta: PaginatedMeta }>(
    `/api/v1/products${qs ? `?${qs}` : ""}`
  );
}

export async function fetchProduct(slug: string) {
  return apiFetch<{
    data: { product: Product; related: RelatedProduct[] };
  }>(`/api/v1/products/${slug}`);
}

export async function fetchCatalogFilters() {
  return apiFetch<{
    data: {
      categories: { id: string; label: string }[];
      brands: { id: string; label: string }[];
      priceRange: { min: number; max: number };
    };
  }>("/api/v1/catalog/filters");
}

export async function fetchCollections() {
  return apiFetch<{
    data: {
      id: string;
      title: string;
      image: string;
      imageAlt: string;
      products: Product[];
    }[];
  }>("/api/v1/collections");
}

export async function fetchHome() {
  return apiFetch<{ data: import("@frontend/lib/api/types").HomeResponse }>(
    "/api/v1/home"
  );
}

export { unwrapData };
