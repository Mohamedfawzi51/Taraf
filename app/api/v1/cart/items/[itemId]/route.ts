import { z } from "zod";
import { prisma } from "@backend/lib/prisma";
import { jsonData, jsonError } from "@backend/lib/server/api";
import { getOrCreateCart, mapCartResponse } from "@backend/lib/server/cart";

type RouteContext = { params: Promise<{ itemId: string }> };

const updateSchema = z.object({
  quantity: z.number().int().min(1),
});

export async function PATCH(request: Request, context: RouteContext) {
  try {
    const { itemId } = await context.params;
    const cart = await getOrCreateCart(request);

    if (!cart) {
      return jsonError("NOT_FOUND", "السلة غير موجودة", 404);
    }

    const body = updateSchema.parse(await request.json());
    const item = cart.items.find((i) => i.id === itemId);

    if (!item) {
      return jsonError("NOT_FOUND", "العنصر غير موجود في السلة", 404);
    }

    if (item.product.stock < body.quantity) {
      return jsonError("OUT_OF_STOCK", "الكمية غير متوفرة", 400);
    }

    await prisma.cartItem.update({
      where: { id: itemId },
      data: { quantity: body.quantity },
    });

    const updated = await getOrCreateCart(request);
    return jsonData(mapCartResponse(updated));
  } catch (error) {
    if (error instanceof z.ZodError) {
      return jsonError("VALIDATION_ERROR", "بيانات غير صالحة", 400);
    }
    return jsonError("INTERNAL_ERROR", "حدث خطأ في الخادم", 500);
  }
}

export async function DELETE(request: Request, context: RouteContext) {
  try {
    const { itemId } = await context.params;
    const cart = await getOrCreateCart(request);

    if (!cart) {
      return jsonError("NOT_FOUND", "السلة غير موجودة", 404);
    }

    await prisma.cartItem.deleteMany({
      where: { id: itemId, cartId: cart.id },
    });

    const updated = await getOrCreateCart(request);
    return jsonData(mapCartResponse(updated));
  } catch {
    return jsonError("INTERNAL_ERROR", "حدث خطأ في الخادم", 500);
  }
}
