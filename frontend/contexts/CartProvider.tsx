"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { CartItem } from "@frontend/types";
import {
  addToCart as apiAddToCart,
  fetchCart,
  removeCartItem,
  updateCartItem,
} from "@frontend/lib/api/cart";
import type { CartResponse } from "@frontend/lib/api/types";

type CartContextValue = {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  vat: number;
  total: number;
  loading: boolean;
  updateQuantity: (id: string, delta: number) => Promise<void>;
  removeItem: (id: string) => Promise<void>;
  addToCart: (slug: string, quantity?: number) => Promise<void>;
  refreshCart: () => Promise<void>;
};

const CartContext = createContext<CartContextValue | null>(null);

function applyCartResponse(data: CartResponse) {
  return {
    items: data.items.map((item) => ({
      id: item.id,
      productId: item.productId,
      slug: item.slug,
      name: item.name,
      description: item.description,
      price: item.price,
      image: item.image,
      imageAlt: item.imageAlt,
      quantity: item.quantity,
    })),
    subtotal: data.subtotal,
    vat: data.vat,
    total: data.total,
    itemCount: data.itemCount,
  };
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [subtotal, setSubtotal] = useState(0);
  const [vat, setVat] = useState(0);
  const [total, setTotal] = useState(0);
  const [itemCount, setItemCount] = useState(0);
  const [loading, setLoading] = useState(true);

  const applyResponse = useCallback((data: CartResponse) => {
    const next = applyCartResponse(data);
    setItems(next.items);
    setSubtotal(next.subtotal);
    setVat(next.vat);
    setTotal(next.total);
    setItemCount(next.itemCount);
  }, []);

  const refreshCart = useCallback(async () => {
    try {
      const data = await fetchCart();
      applyResponse(data);
    } catch {
      setItems([]);
      setSubtotal(0);
      setVat(0);
      setTotal(0);
      setItemCount(0);
    }
  }, [applyResponse]);

  useEffect(() => {
    refreshCart().finally(() => setLoading(false));
  }, [refreshCart]);

  const addToCart = useCallback(
    async (slug: string, quantity = 1) => {
      const data = await apiAddToCart({ slug, quantity });
      applyResponse(data);
    },
    [applyResponse]
  );

  const updateQuantity = useCallback(
    async (id: string, delta: number) => {
      const item = items.find((i) => i.id === id);
      if (!item) return;
      const nextQty = Math.max(1, item.quantity + delta);
      const data = await updateCartItem(id, nextQty);
      applyResponse(data);
    },
    [items, applyResponse]
  );

  const removeItem = useCallback(
    async (id: string) => {
      const data = await removeCartItem(id);
      applyResponse(data);
    },
    [applyResponse]
  );

  const value = useMemo(
    () => ({
      items,
      itemCount,
      subtotal,
      vat,
      total,
      loading,
      updateQuantity,
      removeItem,
      addToCart,
      refreshCart,
    }),
    [
      items,
      itemCount,
      subtotal,
      vat,
      total,
      loading,
      updateQuantity,
      removeItem,
      addToCart,
      refreshCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
}
