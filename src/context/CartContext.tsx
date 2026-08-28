"use client";

import { FREE_DELIVERY_ZONE_ID } from "@/lib/config";
import { DELIVERY_ZONES, findItem } from "@/lib/data";
import type { CartMap } from "@/lib/types";
import { deliveryFeeFor } from "@/lib/whatsapp";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

interface CartContextValue {
  cart: CartMap;
  zoneId: string;
  setZoneId: (id: string) => void;

  addToCart: (id: string, qty?: number) => void;
  incrementItem: (id: string) => void;
  decrementItem: (id: string) => void;
  removeFromCart: (id: string) => void;

  cartCount: number;
  subtotal: number;
  deliveryFee: number;
  grandTotal: number;
  isFreeDelivery: boolean;

  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;

  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartMap>({});
  const [zoneId, setZoneId] = useState<string>(DELIVERY_ZONES[0].id);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const addToCart = useCallback((id: string, qty = 1) => {
    setCart((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + qty }));
  }, []);

  const incrementItem = useCallback((id: string) => {
    setCart((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  }, []);

  const decrementItem = useCallback((id: string) => {
    setCart((prev) => {
      const next = { ...prev };
      const qty = (next[id] ?? 0) - 1;
      if (qty <= 0) {
        delete next[id];
      } else {
        next[id] = qty;
      }
      return next;
    });
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCart((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }, []);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastMessage(null), 2200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    };
  }, []);

  const cartCount = useMemo(() => Object.values(cart).reduce((a, b) => a + b, 0), [cart]);

  const subtotal = useMemo(
    () =>
      Object.entries(cart).reduce((sum, [id, qty]) => {
        const item = findItem(id);
        return sum + (item ? item.price * qty : 0);
      }, 0),
    [cart]
  );

  const zone = useMemo(() => DELIVERY_ZONES.find((z) => z.id === zoneId), [zoneId]);

  const deliveryFee = useMemo(() => {
    if (!zone) return 0;
    return deliveryFeeFor(subtotal, zone.id, zone.fee);
  }, [zone, subtotal]);

  const isFreeDelivery = zoneId === FREE_DELIVERY_ZONE_ID && deliveryFee === 0 && subtotal > 0;

  const grandTotal = subtotal + deliveryFee;

  const value: CartContextValue = {
    cart,
    zoneId,
    setZoneId,
    addToCart,
    incrementItem,
    decrementItem,
    removeFromCart,
    cartCount,
    subtotal,
    deliveryFee,
    grandTotal,
    isFreeDelivery,
    isDrawerOpen,
    openDrawer,
    closeDrawer,
    toastMessage,
    showToast,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
