import { jsonData, jsonError } from "@backend/lib/server/api";
import { requireAuth } from "@backend/lib/server/auth";

export async function GET(request: Request) {
  const { user, error } = await requireAuth(request);
  if (error) return error;

  return jsonData({
    id: user!.id,
    email: user!.email,
    name: user!.name,
    phone: user!.phone,
    avatar: user!.avatar,
    role: user!.role,
    membershipTier: user!.membershipTier,
    loyaltyPoints: user!.loyaltyPoints,
  });
}
