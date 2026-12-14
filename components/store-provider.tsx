'use client';
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { CartItem, Product } from "@/lib/types";

type StoreContextType = {
  cart: CartItem[]; addToCart: (product: Product, size: string, color: string) => void;
  updateQty: (id: string, size: string, qty: number) => void;
  removeItem: (id: string, size: string) => void; clearCart: () => void;
  count: number; subtotal: number;
};
const StoreContext = createContext<StoreContextType | null>(null);
export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  useEffect(() => { try { const saved = localStorage.getItem("pw-cart"); if (saved) setCart(JSON.parse(saved)); } catch {} }, []);
  useEffect(() => { localStorage.setItem("pw-cart", JSON.stringify(cart)); }, [cart]);
  const value = useMemo(() => ({
    cart,
    addToCart: (product: Product, size: string, color: string) => setCart(old => {
      const found = old.find(x => x.product.id === product.id && x.size === size && x.color === color);
      return found ? old.map(x => x === found ? { ...x, quantity: x.quantity + 1 } : x) : [...old, { product, size, color, quantity: 1 }];
    }),
    updateQty: (id: string, size: string, qty: number) => setCart(old => old.map(x => x.product.id === id && x.size === size ? { ...x, quantity: Math.max(1, qty) } : x)),
    removeItem: (id: string, size: string) => setCart(old => old.filter(x => !(x.product.id === id && x.size === size))),
    clearCart: () => setCart([]),
    count: cart.reduce((n, x) => n + x.quantity, 0),
    subtotal: cart.reduce((n, x) => n + x.product.price * x.quantity, 0)
  }), [cart]);
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
export function useStore() { const ctx = useContext(StoreContext); if (!ctx) throw new Error("useStore must be used inside StoreProvider"); return ctx; }