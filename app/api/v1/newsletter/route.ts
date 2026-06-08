import { z } from "zod";
import { prisma } from "@backend/lib/prisma";
import { jsonData, jsonError } from "@backend/lib/server/api";

const schema = z.object({
  email: z.string().email(),
});

export async function POST(request: Request) {
  try {
    const body = schema.parse(await request.json());

    await prisma.newsletterSubscriber.upsert({
      where: { email: body.email },
      create: { email: body.email },
      update: {},
    });

    return jsonData({ subscribed: true }, 201);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return jsonError("VALIDATION_ERROR", "بريد إلكتروني غير صالح", 400);
    }
    return jsonError("INTERNAL_ERROR", "حدث خطأ في الخادم", 500);
  }
}
