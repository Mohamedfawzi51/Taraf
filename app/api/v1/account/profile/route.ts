import { z } from "zod";
import { prisma } from "@backend/lib/prisma";
import { jsonData, jsonError } from "@backend/lib/server/api";
import { requireAuth } from "@backend/lib/server/auth";

export async function GET(request: Request) {
  const { user, error } = await requireAuth(request);
  if (error) return error;

  return jsonData(buildProfileResponse(user!));
}

function buildProfileResponse(user: {
  name: string;
  email: string;
  phone: string | null;
  avatar: string | null;
  role: string;
  membershipTier: string;
  loyaltyPoints: number;
}) {
  return {
    name: user.name,
    email: user.email,
    phone: user.phone,
    avatar: user.avatar,
    role: user.role,
    membershipTier: user.membershipTier,
    loyaltyPoints: user.loyaltyPoints,
    pointsToNextTier: Math.max(0, 15000 - user.loyaltyPoints),
    nextTier: "ELITE",
    progress: Math.min(100, Math.round((user.loyaltyPoints / 15000) * 100)),
  };
}

const updateSchema = z.object({
  name: z.string().min(2).optional(),
  phone: z.string().optional(),
  avatar: z.string().url().optional(),
});

export async function PATCH(request: Request) {
  const { user, error } = await requireAuth(request);
  if (error) return error;

  try {
    const body = updateSchema.parse(await request.json());

    const updated = await prisma.user.update({
      where: { id: user!.id },
      data: body,
    });

    return jsonData(buildProfileResponse(updated));
  } catch (err) {
    if (err instanceof z.ZodError) {
      return jsonError("VALIDATION_ERROR", "بيانات غير صالحة", 400);
    }
    return jsonError("INTERNAL_ERROR", "حدث خطأ في الخادم", 500);
  }
}
