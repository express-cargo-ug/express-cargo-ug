import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { Product } from "@/lib/catalog";

export type CartItem = {
  product: Product;
  quantity: number;
};

type CartContextValue = {
  items: CartItem[];
  addToCart: (product: Product, qty?: number) => void;
  removeFromCart: (productId: string) => void;
  setQty: (productId: string, qty: number) => void;
  clearCart: () => void;
  subtotalUGX: number;
};

const CartContext = createContext<CartContextValue | null>(null);

const LS_KEY = "expressCargoUG.cart.v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw) as CartItem[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(items));
    } catch {
      // ignore
    }
  }, [items]);

  const value = useMemo<CartContextValue>(() => {
    function addToCart(product: Product, qty = 1) {
      setItems((prev) => {
        const found = prev.find((x) => x.product.id === product.id);
        if (!found) return [...prev, { product, quantity: qty }];
        return prev.map((x) =>
          x.product.id === product.id ? { ...x, quantity: x.quantity + qty } : x
        );
      });
    }

    function removeFromCart(productId: string) {
      setItems((prev) => prev.filter((x) => x.product.id !== productId));
    }

    function setQty(productId: string, qty: number) {
      setItems((prev) =>
        prev
          .map((x) => (x.product.id === productId ? { ...x, quantity: qty } : x))
          .filter((x) => x.quantity > 0)
      );
    }

    function clearCart() {
      setItems([]);
    }

    const subtotalUGX = items.reduce((sum, it) => sum + it.product.priceUGX * it.quantity, 0);

    return { items, addToCart, removeFromCart, setQty, clearCart, subtotalUGX };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
