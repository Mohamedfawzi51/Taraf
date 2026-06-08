import { z } from "zod";
import { prisma } from "@backend/lib/prisma";
import { jsonData, jsonError } from "@backend/lib/server/api";
import {
  getOrCreateCart,
  mapCartResponse,
} from "@backend/lib/server/cart";
import { getSessionId } from "@backend/lib/server/auth";

export async function GET(request: Request) {
  try {
    const cart = await getOrCreateCart(request);
    return jsonData(mapCartResponse(cart));
  } catch {
    return jsonError("INTERNAL_ERROR", "حدث خطأ في الخادم", 500);
  }
}

export async function DELETE(request: Request) {
  try {
    const cart = await getOrCreateCart(request);
    if (!cart) {
      return jsonError("NOT_FOUND", "السلة غير موجودة", 404);
    }

    await prisma.cartItem.deleteMany({ where: { cartId: cart.id } });
    const updated = await getOrCreateCart(request);
    return jsonData(mapCartResponse(updated));
  } catch {
    return jsonError("INTERNAL_ERROR", "حدث خطأ في الخادم", 500);
  }
}

const addItemSchema = z.object({
  productId: z.string().optional(),
  slug: z.string().optional(),
  quantity: z.number().int().min(1).default(1),
});

export async function POST(request: Request) {
  try {
    let cart = await getOrCreateCart(request);
    const sessionId = getSessionId(request);

    if (!cart && sessionId) {
      cart = await prisma.cart.create({
        data: { sessionId },
        include: { items: { include: { product: { include: { images: true } } } } },
      });
    }

    if (!cart) {
      return jsonError(
        "SESSION_REQUIRED",
        "يرجى إرسال X-Session-Id أو تسجيل الدخول",
        400
      );
    }

    const body = addItemSchema.parse(await request.json());

    const product = body.productId
      ? await prisma.product.findUnique({ where: { id: body.productId } })
      : body.slug
        ? await prisma.product.findUnique({ where: { slug: body.slug } })
        : null;

    if (!product) {
      return jsonError("NOT_FOUND", "المنتج غير موجود", 404);
    }

    if (product.stock < body.quantity) {
      return jsonError("OUT_OF_STOCK", "الكمية غير متوفرة", 400);
    }

    await prisma.cartItem.upsert({
      where: {
        cartId_productId: { cartId: cart.id, productId: product.id },
      },
      create: {
        cartId: cart.id,
        productId: product.id,
        quantity: body.quantity,
      },
      update: {
        quantity: { increment: body.quantity },
      },
    });

    const updated = await getOrCreateCart(request);
    return jsonData(mapCartResponse(updated));
  } catch (error) {
    if (error instanceof z.ZodError) {
      return jsonError("VALIDATION_ERROR", "بيانات غير صالحة", 400, error.flatten());
    }
    return jsonError("INTERNAL_ERROR", "حدث خطأ في الخادم", 500);
  }
}
