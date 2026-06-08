import bcrypt from "bcryptjs";
import jwt, { type SignOptions } from "jsonwebtoken";
import type { Role } from "@prisma/client";
import { prisma } from "@backend/lib/prisma";
import { jsonError } from "@backend/lib/server/api";

const JWT_SECRET = process.env.JWT_SECRET ?? "dev-secret";
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN ?? "7d";

export type JwtPayload = {
  sub: string;
  email: string;
  role: Role;
};

export async function hashPassword(password: string) {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(password: string, hash: string) {
  return bcrypt.compare(password, hash);
}

export function signToken(payload: JwtPayload) {
  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN as SignOptions["expiresIn"],
  });
}

export function verifyToken(token: string): JwtPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as JwtPayload;
  } catch {
    return null;
  }
}

export function getBearerToken(request: Request) {
  const header = request.headers.get("authorization");
  if (!header?.startsWith("Bearer ")) return null;
  return header.slice(7);
}

export async function getAuthUser(request: Request) {
  const token = getBearerToken(request);
  if (!token) return null;

  const payload = verifyToken(token);
  if (!payload) return null;

  return prisma.user.findUnique({ where: { id: payload.sub } });
}


export async function requireAuth(request: Request) {
  const user = await getAuthUser(request);
  if (!user) {
    return { user: null, error: jsonError("UNAUTHORIZED", "غير مصرح", 401) };
  }
  return { user, error: null };
}

export async function requireAdmin(request: Request) {
  const result = await requireAuth(request);
  if (result.error) return result;
  if (result.user.role !== "ADMIN") {
    return {
      user: null,
      error: jsonError("FORBIDDEN", "صلاحيات غير كافية", 403),
    };
  }
  return result;
}

export function getSessionId(request: Request) {
  return request.headers.get("x-session-id");
}
