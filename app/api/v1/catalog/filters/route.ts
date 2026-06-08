import { CATALOG_BRANDS, CATALOG_CATEGORIES } from "@shared/constants/catalog";
import { jsonData } from "@backend/lib/server/api";

export async function GET() {
  return jsonData({
    categories: CATALOG_CATEGORIES,
    brands: CATALOG_BRANDS,
    priceRange: { min: 0, max: 10000 },
  });
}
