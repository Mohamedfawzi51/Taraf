import { apiFetch, unwrapData } from "@frontend/lib/api/client";
import type { CartResponse } from "@frontend/lib/api/types";

export async function fetchCart() {
  const res = await apiFetch<{ data: CartResponse }>("/api/v1/cart");
  return unwrapData(res);
}

export async function addToCart(payload: { slug: string; quantity?: number }) {
  const res = await apiFetch<{ data: CartResponse }>("/api/v1/cart", {
    method: "POST",
    body: JSON.stringify(payload),
  });
  return unwrapData(res);
}

export async function updateCartItem(itemId: string, quantity: number) {
  const res = await apiFetch<{ data: CartResponse }>(
    `/api/v1/cart/items/${itemId}`,
    {
      method: "PATCH",
      body: JSON.stringify({ quantity }),
    }
  );
  return unwrapData(res);
}

export async function removeCartItem(itemId: string) {
  const res = await apiFetch<{ data: CartResponse }>(
    `/api/v1/cart/items/${itemId}`,
    { method: "DELETE" }
  );
  return unwrapData(res);
}

export async function clearCart() {
  const res = await apiFetch<{ data: CartResponse }>("/api/v1/cart", {
    method: "DELETE",
  });
  return unwrapData(res);
}

export async function checkout(addressId: string) {
  const res = await apiFetch<{
    data: { orderId: string; total: number; status: string };
  }>("/api/v1/checkout", {
    method: "POST",
    body: JSON.stringify({ addressId }),
    auth: true,
  });
  return unwrapData(res);
}
