import { z } from "zod";
import { AddressIcon } from "@prisma/client";
import { prisma } from "@backend/lib/prisma";
import { jsonData, jsonError } from "@backend/lib/server/api";
import { requireAuth } from "@backend/lib/server/auth";

export async function GET(request: Request) {
  const { user, error } = await requireAuth(request);
  if (error) return error;

  const addresses = await prisma.address.findMany({
    where: { userId: user!.id },
    orderBy: { isDefault: "desc" },
  });

  return jsonData(
    addresses.map((a) => ({
      id: a.id,
      label: a.label,
      icon: a.icon,
      lines: [a.line1, a.line2].filter(Boolean),
      city: a.city,
      country: a.country,
      isDefault: a.isDefault,
    }))
  );
}

const addressSchema = z.object({
  label: z.string(),
  icon: z.enum(["home", "work"]).default("home"),
  line1: z.string(),
  line2: z.string().optional(),
  city: z.string(),
  country: z.string().default("SA"),
  isDefault: z.boolean().optional(),
});

export async function POST(request: Request) {
  const { user, error } = await requireAuth(request);
  if (error) return error;

  try {
    const body = addressSchema.parse(await request.json());

    if (body.isDefault) {
      await prisma.address.updateMany({
        where: { userId: user!.id },
        data: { isDefault: false },
      });
    }

    const address = await prisma.address.create({
      data: {
        userId: user!.id,
        label: body.label,
        icon: body.icon as AddressIcon,
        line1: body.line1,
        line2: body.line2,
        city: body.city,
        country: body.country,
        isDefault: body.isDefault ?? false,
      },
    });

    return jsonData(address, 201);
  } catch (err) {
    if (err instanceof z.ZodError) {
      return jsonError("VALIDATION_ERROR", "بيانات غير صالحة", 400);
    }
    return jsonError("INTERNAL_ERROR", "حدث خطأ في الخادم", 500);
  }
}
