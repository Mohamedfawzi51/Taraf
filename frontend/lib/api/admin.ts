import { apiFetch, unwrapData } from "@frontend/lib/api/client";
import type { AdminStatsResponse } from "@frontend/lib/api/types";

export async function fetchAdminStats() {
  const res = await apiFetch<{ data: AdminStatsResponse }>(
    "/api/v1/admin/stats"
  );
  return unwrapData(res);
}

export async function fetchAdminOrders(page = 1, limit = 10) {
  return apiFetch<{
    data: {
      id: string;
      customer: string;
      initials: string;
      date: string;
      total: string;
      status: string;
      paymentStatus: string;
    }[];
    meta: import("@frontend/lib/api/types").PaginatedMeta;
  }>(`/api/v1/admin/orders?page=${page}&limit=${limit}`);
}
