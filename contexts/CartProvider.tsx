"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { CartItem } from "@/types";
import { INITIAL_CART_ITEMS, VAT_RATE } from "@/lib/constants/cart";

type CartContextValue = {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  vat: number;
  total: number;
  updateQuantity: (id: string, delta: number) => void;
  removeItem: (id: string) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(INITIAL_CART_ITEMS);

  const updateQuantity = useCallback((id: string, delta: number) => {
    setItems((current) =>
      current.map((item) => {
        if (item.id !== id) return item;
        const next = Math.max(1, item.quantity + delta);
        return { ...item, quantity: next };
      })
    );
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((current) => current.filter((item) => item.id !== id));
  }, []);

  const value = useMemo(() => {
    const subtotal = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const vat = Math.round(subtotal * VAT_RATE);
    const total = subtotal + vat;
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

    return {
      items,
      itemCount,
      subtotal,
      vat,
      total,
      updateQuantity,
      removeItem,
    };
  }, [items, updateQuantity, removeItem]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
}
