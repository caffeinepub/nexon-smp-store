import type { backendInterface, Product, Order, OrderId, StripeSessionStatus, UserRole, TransformationOutput } from "../backend";
import { Category, OrderStatus } from "../backend";

const sampleProducts: Product[] = [
  {
    id: "rank-vip",
    name: "VIP Rank",
    description: "Unlock powerful perks with the VIP rank. Access exclusive areas and commands.",
    isActive: true,
    imageUrl: "",
    category: Category.ranks,
    priceInCents: BigInt(1500),
  },
  {
    id: "rank-mvp",
    name: "MVP Rank",
    description: "The ultimate rank with all VIP perks plus exclusive MVP-only features.",
    isActive: true,
    imageUrl: "",
    category: Category.ranks,
    priceInCents: BigInt(3000),
  },
  {
    id: "cosmetic-cape",
    name: "Dragon Cape",
    description: "Fly in style with this custom dragon wing cape cosmetic.",
    isActive: true,
    imageUrl: "",
    category: Category.cosmetics,
    priceInCents: BigInt(500),
  },
  {
    id: "cosmetic-particles",
    name: "Flame Particles",
    description: "Surround yourself with blazing flame particle effects.",
    isActive: true,
    imageUrl: "",
    category: Category.cosmetics,
    priceInCents: BigInt(750),
  },
  {
    id: "crate-mystery",
    name: "Mystery Crate",
    description: "Open a mystery crate for a chance at rare items and rewards.",
    isActive: true,
    imageUrl: "",
    category: Category.crates,
    priceInCents: BigInt(800),
  },
  {
    id: "coins-1000",
    name: "1000 Coins",
    description: "In-game currency to spend on the server marketplace.",
    isActive: true,
    imageUrl: "",
    category: Category.coins,
    priceInCents: BigInt(250),
  },
];

export const mockBackend: backendInterface = {
  adminAddProduct: async () => undefined,
  adminDeleteProduct: async () => undefined,
  adminListOrders: async (): Promise<Order[]> => [],
  adminUpdateProduct: async () => undefined,
  assignCallerUserRole: async () => undefined,
  confirmOrder: async () => undefined,
  createCheckoutSession: async () => "mock-session-id",
  createOrder: async (): Promise<OrderId> => "mock-order-id",
  getCallerUserRole: async (): Promise<UserRole> => "guest" as UserRole,
  getOrder: async () => null,
  getProduct: async (id: string) => sampleProducts.find(p => p.id === id) ?? null,
  getProducts: async (): Promise<Product[]> => sampleProducts,
  getProductsByCategory: async (category) => sampleProducts.filter(p => p.category === category),
  getStripeSessionStatus: async (): Promise<StripeSessionStatus> => ({
    __kind__: "failed",
    failed: { error: "Mock mode" },
  }),
  isCallerAdmin: async () => false,
  isStripeConfigured: async () => false,
  searchProducts: async (term: string) =>
    sampleProducts.filter(p =>
      p.name.toLowerCase().includes(term.toLowerCase()) ||
      p.description.toLowerCase().includes(term.toLowerCase())
    ),
  setStripeConfiguration: async () => undefined,
  _initializeAccessControl: async () => undefined,
  transform: async (): Promise<TransformationOutput> => ({
    status: BigInt(200),
    body: new Uint8Array(),
    headers: [],
  }),
};
