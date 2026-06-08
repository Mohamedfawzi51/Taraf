export type NavLink = {
  label: string;
  href: string;
};

export type BentoItem = {
  id: string;
  slug?: string;
  title: string;
  subtitle?: string;
  description?: string;
  image: string;
  imageAlt: string;
  span: "feature" | "wide" | "small";
  cta?: string;
};

export type CollectionCard = {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
};

export type FeatureItem = {
  id: string;
  icon: string;
  title: string;
  description: string;
  iconVariant: "secondary" | "primary" | "neutral";
};

export type ProductColor = {
  id: string;
  className: string;
};

export type ProductSpec = {
  label: string;
  value: string;
};

export type ProductReview = {
  id: string;
  author: string;
  date: string;
  rating: number;
  content: string;
};

export type ProductCategory =
  | "perfumes"
  | "watches"
  | "bags"
  | "accessories";

export type ProductListBadge = {
  label: string;
  variant: "secondary" | "primary";
};

export type Product = {
  slug: string;
  collection: string;
  name: string;
  badge?: string;
  price: string;
  priceAmount: number;
  originalPrice?: string;
  discount?: string;
  description: string;
  listDescription?: string;
  category: ProductCategory;
  brand: string;
  listBadge?: ProductListBadge;
  images: { src: string; alt: string }[];
  colors: ProductColor[];
  specs: ProductSpec[];
  reviews: ProductReview[];
  averageRating: number;
  relatedSlugs: string[];
  createdAt: number;
};

export type RelatedProduct = {
  slug: string;
  name: string;
  price: string;
  image: string;
  imageAlt: string;
};

export type CartItem = {
  id: string;
  productId?: string;
  slug?: string;
  name: string;
  description: string;
  price: number;
  image: string;
  imageAlt: string;
  quantity: number;
};
