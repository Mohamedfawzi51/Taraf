import { apiFetch, setAuthToken, unwrapData, clearAuthToken } from "@frontend/lib/api/client";
import type { AuthUser, ProfileResponse } from "@frontend/lib/api/types";

export async function login(email: string, password: string) {
  const res = await apiFetch<{
    data: { token: string; user: AuthUser };
  }>("/api/v1/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
    auth: false,
  });
  const data = unwrapData(res);
  setAuthToken(data.token);
  return data;
}

export async function register(payload: {
  email: string;
  password: string;
  name: string;
  phone?: string;
}) {
  const res = await apiFetch<{
    data: { token: string; user: AuthUser };
  }>("/api/v1/auth/register", {
    method: "POST",
    body: JSON.stringify(payload),
    auth: false,
  });
  const data = unwrapData(res);
  setAuthToken(data.token);
  return data;
}

export async function fetchMe() {
  const res = await apiFetch<{ data: AuthUser }>("/api/v1/auth/me");
  return unwrapData(res);
}

export function logout() {
  clearAuthToken();
}

export async function fetchProfile() {
  const res = await apiFetch<{ data: ProfileResponse }>(
    "/api/v1/account/profile"
  );
  return unwrapData(res);
}

export async function updateProfile(payload: import("@frontend/lib/api/types").ProfileUpdatePayload) {
  const res = await apiFetch<{ data: ProfileResponse }>(
    "/api/v1/account/profile",
    {
      method: "PATCH",
      body: JSON.stringify(payload),
    }
  );
  return unwrapData(res);
}

export async function fetchOrders(page = 1, limit = 10) {
  return apiFetch<{
    data: import("@frontend/lib/api/types").OrderListItem[];
    meta: import("@frontend/lib/api/types").PaginatedMeta;
  }>(`/api/v1/orders?page=${page}&limit=${limit}`);
}

export async function fetchAddresses() {
  const res = await apiFetch<{
    data: import("@frontend/lib/api/types").AddressResponse[];
  }>("/api/v1/account/addresses");
  return unwrapData(res);
}

export async function subscribeNewsletter(email: string) {
  const res = await apiFetch<{ data: { subscribed: boolean } }>(
    "/api/v1/newsletter",
    {
      method: "POST",
      body: JSON.stringify({ email }),
      auth: false,
    }
  );
  return unwrapData(res);
}
