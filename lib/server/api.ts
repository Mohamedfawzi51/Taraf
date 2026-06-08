import { NextResponse } from "next/server";

export function jsonData<T>(data: T, status = 200) {
  return NextResponse.json({ data }, { status });
}

export function jsonPaginated<T>(
  data: T[],
  meta: { page: number; limit: number; total: number; totalPages: number }
) {
  return NextResponse.json({ data, meta });
}

export function jsonError(
  code: string,
  message: string,
  status = 400,
  details?: unknown
) {
  return NextResponse.json(
    { error: { code, message, details } },
    { status }
  );
}

export function parsePagination(searchParams: URLSearchParams) {
  const page = Math.max(1, Number(searchParams.get("page") ?? 1));
  const limit = Math.min(
    100,
    Math.max(1, Number(searchParams.get("limit") ?? 6))
  );
  const skip = (page - 1) * limit;
  return { page, limit, skip };
}

export const VAT_RATE = 0.15;

export function calcTotals(subtotal: number) {
  const vat = Math.round(subtotal * VAT_RATE * 100) / 100;
  const shipping = 0;
  const total = Math.round((subtotal + vat + shipping) * 100) / 100;
  return { subtotal, vat, shipping, total };
}
