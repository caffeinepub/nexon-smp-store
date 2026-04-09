export { Category, OrderStatus, UserRole } from "../backend.d";
export type {
  Product,
  Order,
  OrderItem,
  ProductId,
  OrderId,
} from "../backend.d";

export interface CartItem {
  product: {
    id: string;
    name: string;
    description: string;
    imageUrl: string;
    category: string;
    priceInCents: bigint;
    isActive: boolean;
  };
  quantity: number;
}

export interface CartState {
  items: CartItem[];
  totalItems: number;
  totalInCents: bigint;
}

export interface CartContextValue extends CartState {
  addItem: (product: CartItem["product"]) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
}

export type CategoryKey = "ranks" | "cosmetics" | "crates" | "coins";

export interface CategoryInfo {
  key: CategoryKey;
  label: string;
  description: string;
  startingPrice: string;
  icon: string;
  gradient: string;
}
