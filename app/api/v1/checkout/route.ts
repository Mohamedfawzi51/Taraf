import { z } from "zod";
import { prisma } from "@backend/lib/prisma";
import { calcTotals, jsonData, jsonError } from "@backend/lib/server/api";
import { requireAuth } from "@backend/lib/server/auth";
import {
  generateOrderNumber,
  getOrCreateCart,
  mapCartResponse,
} from "@backend/lib/server/cart";

const checkoutSchema = z.object({
  addressId: z.string(),
  paymentMethod: z.string().default("card"),
});

export async function POST(request: Request) {
  const { user, error } = await requireAuth(request);
  if (error) return error;

  try {
    const body = checkoutSchema.parse(await request.json());

    const address = await prisma.address.findFirst({
      where: { id: body.addressId, userId: user!.id },
    });

    if (!address) {
      return jsonError("NOT_FOUND", "العنوان غير موجود", 404);
    }

    const cart = await getOrCreateCart(request);
    const cartData = mapCartResponse(cart);

    if (cartData.items.length === 0) {
      return jsonError("EMPTY_CART", "السلة فارغة", 400);
    }

    const order = await prisma.order.create({
      data: {
        orderNumber: await generateOrderNumber(),
        userId: user!.id,
        status: "PROCESSING",
        paymentStatus: "PAID",
        subtotal: cartData.subtotal,
        vat: cartData.vat,
        shipping: cartData.shipping,
        total: cartData.total,
        shippingAddressId: address.id,
        items: {
          create: cartData.items.map((item) => ({
            productId: item.productId,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
            image: item.image,
          })),
        },
      },
      include: { items: true },
    });

    if (cart) {
      await prisma.cartItem.deleteMany({ where: { cartId: cart.id } });
    }

    return jsonData(
      {
        orderId: order.orderNumber,
        total: Number(order.total),
        status: order.status,
      },
      201
    );
  } catch (err) {
    if (err instanceof z.ZodError) {
      return jsonError("VALIDATION_ERROR", "بيانات غير صالحة", 400);
    }
    return jsonError("INTERNAL_ERROR", "حدث خطأ في الخادم", 500);
  }
}
