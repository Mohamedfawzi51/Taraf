/** Enum values mirrored from prisma/schema.prisma — avoids importing from @prisma/client before generate. */
export const Brand = {
  unique_diamond: "unique_diamond",
  orad: "orad",
  taraf_collection: "taraf_collection",
} as const;

export const Role = {
  CUSTOMER: "CUSTOMER",
  ADMIN: "ADMIN",
} as const;

export const MembershipTier = {
  STANDARD: "STANDARD",
  GOLD: "GOLD",
  ELITE: "ELITE",
} as const;

export const ProductCategory = {
  perfumes: "perfumes",
  watches: "watches",
  bags: "bags",
  accessories: "accessories",
} as const;

export const ListBadgeVariant = {
  primary: "primary",
  secondary: "secondary",
} as const;

export const OrderStatus = {
  PENDING: "PENDING",
  PROCESSING: "PROCESSING",
  SHIPPED: "SHIPPED",
  DELIVERED: "DELIVERED",
  CANCELLED: "CANCELLED",
} as const;

export const PaymentStatus = {
  PENDING: "PENDING",
  PAID: "PAID",
  FAILED: "FAILED",
  REFUNDED: "REFUNDED",
} as const;

export const AddressIcon = {
  home: "home",
  work: "work",
} as const;

export type Brand = (typeof Brand)[keyof typeof Brand];
export type ProductCategory = (typeof ProductCategory)[keyof typeof ProductCategory];
export type ListBadgeVariant = (typeof ListBadgeVariant)[keyof typeof ListBadgeVariant];
