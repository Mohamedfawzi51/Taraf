import { prisma } from "@backend/lib/prisma";
import { calcTotals } from "@backend/lib/server/api";
import { getAuthUser, getSessionId } from "@backend/lib/server/auth";

export async function getOrCreateCart(request: Request) {
  const user = await getAuthUser(request);
  const sessionId = getSessionId(request);

  if (user) {
    let cart = await prisma.cart.findUnique({
      where: { userId: user.id },
      include: cartInclude(),
    });

    if (!cart) {
      cart = await prisma.cart.create({
        data: { userId: user.id },
        include: cartInclude(),
      });
    }

    if (sessionId) {
      await mergeGuestCart(sessionId, cart.id);
      cart = await prisma.cart.findUniqueOrThrow({
        where: { id: cart.id },
        include: cartInclude(),
      });
    }

    return cart;
  }

  if (!sessionId) {
    return null;
  }

  let cart = await prisma.cart.findUnique({
    where: { sessionId },
    include: cartInclude(),
  });

  if (!cart) {
    cart = await prisma.cart.create({
      data: { sessionId },
      include: cartInclude(),
    });
  }

  return cart;
}

async function mergeGuestCart(sessionId: string, userCartId: string) {
  const guestCart = await prisma.cart.findUnique({
    where: { sessionId },
    include: { items: true },
  });

  if (!guestCart || guestCart.items.length === 0) return;

  for (const item of guestCart.items) {
    await prisma.cartItem.upsert({
      where: {
        cartId_productId: {
          cartId: userCartId,
          productId: item.productId,
        },
      },
      create: {
        cartId: userCartId,
        productId: item.productId,
        quantity: item.quantity,
      },
      update: {
        quantity: { increment: item.quantity },
      },
    });
  }

  await prisma.cart.delete({ where: { id: guestCart.id } });
}

export function cartInclude() {
  return {
    items: {
      include: {
        product: {
          include: {
            images: { orderBy: { sortOrder: "asc" as const }, take: 1 },
          },
        },
      },
    },
  };
}

export function mapCartResponse(
  cart: Awaited<ReturnType<typeof getOrCreateCart>>
) {
  if (!cart) {
    return {
      items: [],
      subtotal: 0,
      vat: 0,
      shipping: 0,
      total: 0,
      itemCount: 0,
    };
  }

  const items = cart.items.map((item) => ({
    id: item.id,
    productId: item.productId,
    slug: item.product.slug,
    name: item.product.name,
    description: item.product.listDescription ?? item.product.description,
    price: Number(item.product.priceAmount),
    quantity: item.quantity,
    image: item.product.images[0]?.src ?? "",
    imageAlt: item.product.images[0]?.alt ?? item.product.name,
  }));

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const totals = calcTotals(subtotal);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return { items, ...totals, itemCount };
}

export async function generateOrderNumber(prefix = "TR") {
  const count = await prisma.order.count();
  return `${prefix}-${String(89231 + count).padStart(5, "0")}`;
}
