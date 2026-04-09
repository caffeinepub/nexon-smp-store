import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { CartContextValue, CartItem, CartState } from "../types";

const CART_STORAGE_KEY = "nexon-smp-cart";

export const CartContext = createContext<CartContextValue | null>(null);

function serializeCart(items: CartItem[]): string {
  return JSON.stringify(
    items.map((item) => ({
      ...item,
      product: {
        ...item.product,
        priceInCents: item.product.priceInCents.toString(),
      },
    })),
  );
}

function deserializeCart(raw: string): CartItem[] {
  try {
    const parsed = JSON.parse(raw) as Array<{
      product: { priceInCents: string } & Omit<
        CartItem["product"],
        "priceInCents"
      >;
      quantity: number;
    }>;
    return parsed.map((item) => ({
      ...item,
      product: {
        ...item.product,
        priceInCents: BigInt(item.product.priceInCents),
      },
    }));
  } catch {
    return [];
  }
}

function computeState(items: CartItem[]): CartState {
  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const totalInCents = items.reduce(
    (sum, i) => sum + i.product.priceInCents * BigInt(i.quantity),
    BigInt(0),
  );
  return { items, totalItems, totalInCents };
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    const stored = localStorage.getItem(CART_STORAGE_KEY);
    return stored ? deserializeCart(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, serializeCart(items));
  }, [items]);

  const addItem = useCallback((product: CartItem["product"]) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i,
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  }, []);

  const removeItem = useCallback((productId: string) => {
    setItems((prev) => prev.filter((i) => i.product.id !== productId));
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => i.product.id !== productId));
    } else {
      setItems((prev) =>
        prev.map((i) => (i.product.id === productId ? { ...i, quantity } : i)),
      );
    }
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const value = useMemo<CartContextValue>(
    () => ({
      ...computeState(items),
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
    }),
    [items, addItem, removeItem, updateQuantity, clearCart],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
