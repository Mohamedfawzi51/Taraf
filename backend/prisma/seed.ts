import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import {
  AddressIcon,
  Brand,
  ListBadgeVariant,
  MembershipTier,
  OrderStatus,
  PaymentStatus,
  ProductCategory,
  Role,
} from "./enums";
import { PRODUCTS } from "@frontend/lib/constants/products";
import { COLLECTIONS } from "@shared/constants/content";
import { CART_IMAGES } from "@frontend/lib/constants/cart";

const prisma = new PrismaClient();

const BRAND_MAP: Record<string, Brand> = {
  "unique-diamond": Brand.unique_diamond,
  orad: Brand.orad,
  "taraf-collection": Brand.taraf_collection,
};

async function main() {
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.cart.deleteMany();
  await prisma.favorite.deleteMany();
  await prisma.productReview.deleteMany();
  await prisma.productRelation.deleteMany();
  await prisma.collectionProduct.deleteMany();
  await prisma.collection.deleteMany();
  await prisma.productSpec.deleteMany();
  await prisma.productColor.deleteMany();
  await prisma.productImage.deleteMany();
  await prisma.product.deleteMany();
  await prisma.address.deleteMany();
  await prisma.newsletterSubscriber.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await bcrypt.hash("Taraf@123", 12);

  const admin = await prisma.user.create({
    data: {
      email: "admin@taraf.sa",
      passwordHash,
      name: "ناصر",
      phone: "+966501234567",
      role: Role.ADMIN,
      membershipTier: MembershipTier.GOLD,
      loyaltyPoints: 12450,
      avatar:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCecpMaIacxOlXSUehOAFcHqlLEi8cUgvtAKOrNsLKC2hLJJ4-zbnkMBMT4KGaGv5Q_LdjxjFY4x8eptoQlZ_AE9xKQ4vCk4nrXmiTwW2Rq3rgaNgbFxZgKS8KMx7SMczwvomLpBPahvPHXByKMuZgFcAFHRiAb9nlPQYQbXoMbq8N64ju205Zgn6PW6HYooV-y8kjZ7HaYWOzDDfCbXqux4ZzOjp2xH0UumSUB9wPGpkJTJHSGk8YZUg5ThB_a0aYSUaH2-TtB6n8",
    },
  });

  const customer = await prisma.user.create({
    data: {
      email: "nasser@taraf.sa",
      passwordHash,
      name: "ناصر القحطاني",
      phone: "+966501234567",
      role: Role.CUSTOMER,
      membershipTier: MembershipTier.GOLD,
      loyaltyPoints: 12450,
      avatar:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBR2leXTccHAClkYnrdn9C2wQderg-Pz6VJbFiBzCR_i2XPSSZfoFba7PFALzDKvq0h8wKN2FQpc9vWLcL8I8fj59zpEOrQqENLBpna5-zOGc-3bfu5--iC9dbXyEQ_wLhkZ59hSvzOv7Uq-42DrRXfef9FtqzkgRVRFlA08R7g-1DTls3WeCKoLhHtiIWrL2IcqXOInI2BoyoEkCL98lRgJxKq6bddxRzJvVlxWzlIg0IEOW5W1kLGez5zAkIMM_piTbmihQojJpw",
    },
  });

  const slugToId = new Map<string, string>();

  for (const product of PRODUCTS) {
    const created = await prisma.product.create({
      data: {
        slug: product.slug,
        collection: product.collection,
        name: product.name,
        badge: product.badge,
        priceAmount: product.priceAmount,
        originalPriceAmount:
          product.slug === "royal-edition" ? 5500 : undefined,
        discountLabel: product.discount,
        description: product.description,
        listDescription: product.listDescription,
        category: product.category as ProductCategory,
        brand: BRAND_MAP[product.brand],
        listBadgeLabel: product.listBadge?.label,
        listBadgeVariant: product.listBadge?.variant as
          | ListBadgeVariant
          | undefined,
        stock: product.slug === "heritage-edition" ? 22 : 85,
        averageRating: product.averageRating,
        sortOrder: product.createdAt,
        images: {
          create: product.images.map((img, i) => ({
            src: img.src,
            alt: img.alt,
            sortOrder: i,
          })),
        },
        colors: {
          create: product.colors.map((c) => ({
            colorId: c.id,
            className: c.className,
          })),
        },
        specs: {
          create: product.specs.map((s, i) => ({
            label: s.label,
            value: s.value,
            sortOrder: i,
          })),
        },
        reviews: {
          create: product.reviews.map((r) => ({
            author: r.author,
            rating: r.rating,
            content: r.content,
            userId: customer.id,
          })),
        },
      },
    });
    slugToId.set(product.slug, created.id);
  }

  for (const product of PRODUCTS) {
    const fromId = slugToId.get(product.slug);
    if (!fromId) continue;

    for (const relatedSlug of product.relatedSlugs) {
      const toId = slugToId.get(relatedSlug);
      if (!toId) continue;

      await prisma.productRelation.create({
        data: { fromProductId: fromId, toProductId: toId },
      });
    }
  }

  for (const [index, collection] of COLLECTIONS.entries()) {
    await prisma.collection.create({
      data: {
        slug: collection.id,
        title: collection.title,
        image: collection.image,
        imageAlt: collection.imageAlt,
        sortOrder: index,
      },
    });
  }

  await prisma.address.createMany({
    data: [
      {
        userId: customer.id,
        label: "المنزل",
        icon: AddressIcon.home,
        line1: "حي الملقا، شارع الأمانة",
        line2: "الرياض، المملكة العربية السعودية",
        city: "الرياض",
        isDefault: true,
      },
      {
        userId: customer.id,
        label: "العمل",
        icon: AddressIcon.work,
        line1: "مركز الملك عبدالله المالي",
        line2: "الرياض، المملكة العربية السعودية",
        city: "الرياض",
        isDefault: false,
      },
    ],
  });

  const cart = await prisma.cart.create({
    data: { userId: customer.id },
  });

  const cartProducts = [
    {
      slug: "sparkle-shoes",
      name: 'حذاء "أورورا" الرياضي',
      description: "إصدار محدود • جلد طبيعي",
      price: 1250,
      image: CART_IMAGES.auroraSneaker,
    },
    {
      slug: "silver-edition",
      name: 'ساعة "نجم" الكلاسيكية',
      description: "لون أسود مطفي • زجاج ياقوتي",
      price: 3800,
      image: CART_IMAGES.starWatch,
    },
    {
      slug: "taraf-perfume",
      name: 'عطر "ترف" المركز',
      description: "١٠٠ مل • خشب الصندل والعود",
      price: 950,
      image: CART_IMAGES.tarafPerfume,
    },
  ];

  for (const item of cartProducts) {
    const productId = slugToId.get(item.slug);
    if (!productId) continue;

    await prisma.cartItem.create({
      data: {
        cartId: cart.id,
        productId,
        quantity: 1,
      },
    });
  }

  const defaultAddress = await prisma.address.findFirst({
    where: { userId: customer.id, isDefault: true },
  });

  await prisma.order.create({
    data: {
      orderNumber: "TR-89231",
      userId: customer.id,
      status: OrderStatus.SHIPPED,
      paymentStatus: PaymentStatus.PAID,
      subtotal: 3450,
      vat: 517.5,
      shipping: 0,
      total: 3967.5,
      shippingAddressId: defaultAddress?.id,
      items: {
        create: [
          {
            productId: slugToId.get("royal-edition")!,
            name: "ترف: الإصدار الملكي",
            price: 3450,
            quantity: 1,
            image: PRODUCTS.find((p) => p.slug === "royal-edition")!.images[0]
              .src,
          },
        ],
      },
    },
  });

  await prisma.order.create({
    data: {
      orderNumber: "TR-89102",
      userId: customer.id,
      status: OrderStatus.DELIVERED,
      paymentStatus: PaymentStatus.PAID,
      subtotal: 1200,
      vat: 180,
      shipping: 0,
      total: 1380,
      items: {
        create: [
          {
            productId: slugToId.get("taraf-perfume")!,
            name: 'عطر "ترف" الخاص',
            price: 1200,
            quantity: 1,
            image: PRODUCTS.find((p) => p.slug === "taraf-perfume")!.images[0]
              .src,
          },
        ],
      },
    },
  });

  await prisma.order.create({
    data: {
      orderNumber: "TF-9241",
      userId: customer.id,
      status: OrderStatus.DELIVERED,
      paymentStatus: PaymentStatus.PAID,
      subtotal: 3450,
      vat: 517.5,
      shipping: 0,
      total: 3967.5,
      items: {
        create: [
          {
            productId: slugToId.get("royal-edition")!,
            name: "ترف: الإصدار الملكي",
            price: 3450,
            quantity: 1,
            image: PRODUCTS.find((p) => p.slug === "royal-edition")!.images[0]
              .src,
          },
        ],
      },
    },
  });

  console.log("Seed complete.");
  console.log("Admin: admin@taraf.sa / Taraf@123");
  console.log("Customer: nasser@taraf.sa / Taraf@123");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
