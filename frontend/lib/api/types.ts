export type ApiError = {
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
};

export type PaginatedMeta = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

export type CartResponse = {
  items: {
    id: string;
    productId: string;
    slug: string;
    name: string;
    description: string;
    price: number;
    quantity: number;
    image: string;
    imageAlt: string;
  }[];
  subtotal: number;
  vat: number;
  shipping: number;
  total: number;
  itemCount: number;
};

export type AuthUser = {
  id: string;
  email: string;
  name: string;
  phone?: string | null;
  avatar?: string | null;
  role: string;
  membershipTier?: string;
  loyaltyPoints?: number;
};

export type UserRole = "CUSTOMER" | "ADMIN";

export type ProfileResponse = {
  name: string;
  email: string;
  phone?: string | null;
  avatar?: string | null;
  role: UserRole;
  membershipTier: string;
  loyaltyPoints: number;
  pointsToNextTier: number;
  nextTier: string;
  progress: number;
};

export type ProfileUpdatePayload = {
  name?: string;
  phone?: string;
  avatar?: string;
};

export type AddressResponse = {
  id: string;
  label: string;
  icon: string;
  lines: string[];
  city: string;
  country: string;
  isDefault: boolean;
};

export type OrderListItem = {
  id: string;
  date: string;
  total: string;
  status: string;
  statusCode?: string;
  images: string[];
};

export type AdminStatsResponse = {
  stats: {
    id: string;
    label: string;
    value: string;
    change: string;
    trend: "up" | "down";
  }[];
  revenueChart: {
    period: string;
    sales: number;
    returns: number;
  }[];
  inventory: {
    id: string;
    name: string;
    stock: number;
    image: string;
  }[];
};

export type HomeResponse = {
  hero: {
    title: string;
    subtitle: string;
    description: string;
  };
  bentoItems: import("@frontend/types").BentoItem[];
  collections: {
    id: string;
    slug: string;
    title: string;
    image: string;
    imageAlt: string;
  }[];
  featuredProducts: import("@frontend/types").Product[];
  features: import("@frontend/types").FeatureItem[];
};
