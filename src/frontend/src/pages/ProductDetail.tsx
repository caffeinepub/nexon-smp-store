import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, useParams } from "@tanstack/react-router";
import { ChevronRight, Minus, Package, Plus, ShoppingCart } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { Category } from "../backend.d";
import { ProductCard } from "../components/ProductCard";
import { useCart } from "../hooks/useCart";
import { useProduct, useProductsByCategory } from "../hooks/useProducts";
import type { CategoryKey } from "../types";

const CATEGORY_BADGE: Record<string, string> = {
  ranks: "bg-primary/20 text-primary border-primary/30",
  cosmetics:
    "bg-[oklch(0.6_0.12_185)]/20 text-[oklch(0.6_0.12_185)] border-[oklch(0.6_0.12_185)]/30",
  crates: "bg-accent/20 text-accent border-accent/30",
  coins:
    "bg-[oklch(0.75_0.18_80)]/20 text-[oklch(0.75_0.18_80)] border-[oklch(0.75_0.18_80)]/30",
};

const CATEGORY_GLOW: Record<string, string> = {
  ranks: "shadow-xl shadow-primary/20",
  cosmetics: "shadow-xl shadow-[oklch(0.6_0.12_185)]/20",
  crates: "shadow-xl shadow-accent/20",
  coins: "shadow-xl shadow-[oklch(0.75_0.18_80)]/20",
};

const CATEGORY_ICONS: Record<string, string> = {
  ranks: "⚔️",
  cosmetics: "✨",
  crates: "📦",
  coins: "🪙",
};

function formatPrice(cents: bigint): string {
  return `$${(Number(cents) / 100).toFixed(2)}`;
}

function DetailSkeleton() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Skeleton className="h-4 w-48 mb-8" />
      <div className="grid md:grid-cols-2 gap-10">
        <Skeleton className="aspect-video w-full rounded-sm" />
        <div className="space-y-4">
          <Skeleton className="h-5 w-24" />
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-4/6" />
          <div className="flex gap-3 pt-4">
            <Skeleton className="h-9 w-28" />
            <Skeleton className="h-9 w-40" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProductDetail() {
  const { id } = useParams({ from: "/product/$id" });
  const { data: product, isLoading } = useProduct(id);
  const { addItem, items: cartItems } = useCart();
  const [quantity, setQuantity] = useState(1);

  const categoryEnum = product?.category as Category | undefined;
  const { data: relatedProducts } = useProductsByCategory(
    categoryEnum ?? ("ranks" as Category),
  );

  if (isLoading) return <DetailSkeleton />;

  if (!product) {
    return (
      <div
        className="max-w-5xl mx-auto px-4 py-24 text-center"
        data-ocid="product-not-found"
      >
        <Package size={56} className="text-muted-foreground mx-auto mb-4" />
        <h1 className="font-display font-black text-3xl uppercase tracking-tight text-foreground mb-2">
          Product Not Found
        </h1>
        <p className="text-muted-foreground font-body mb-6 text-sm">
          This item may have been removed or the link is invalid.
        </p>
        <Button
          asChild
          variant="outline"
          className="border-primary/40 text-primary hover:bg-primary/10 rounded-none font-display font-bold tracking-wider uppercase text-xs"
        >
          <Link to="/" data-ocid="notfound-home-link">
            ← Back to Store
          </Link>
        </Button>
      </div>
    );
  }

  const badgeColor = CATEGORY_BADGE[product.category] ?? "";
  const glowClass = CATEGORY_GLOW[product.category] ?? "";
  const icon = CATEGORY_ICONS[product.category] ?? "🎮";

  const cartCount =
    cartItems.find((i) => i.product.id === product.id)?.quantity ?? 0;

  function handleAddToCart() {
    for (let i = 0; i < quantity; i++) {
      addItem({
        id: product!.id,
        name: product!.name,
        description: product!.description,
        imageUrl: product!.imageUrl,
        category: product!.category as string,
        priceInCents: product!.priceInCents,
        isActive: product!.isActive,
      });
    }
    const newTotal = cartCount + quantity;
    toast.success(`Added ${quantity}× ${product!.name} to cart`, {
      description: `You now have ${newTotal} in your cart.`,
    });
  }

  const related =
    relatedProducts
      ?.filter((p) => p.id !== product.id && p.isActive)
      .slice(0, 3) ?? [];

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb bar */}
      <div className="bg-card border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav
            className="flex items-center gap-1 text-xs text-muted-foreground font-body"
            data-ocid="product-breadcrumb"
          >
            <Link
              to="/"
              className="hover:text-foreground transition-smooth"
              data-ocid="breadcrumb-home"
            >
              Store
            </Link>
            <ChevronRight size={12} />
            <Link
              to="/products/$category"
              params={{ category: product.category }}
              className="hover:text-foreground transition-smooth capitalize"
              data-ocid="breadcrumb-category"
            >
              {product.category}
            </Link>
            <ChevronRight size={12} />
            <span className="text-foreground truncate max-w-[200px]">
              {product.name}
            </span>
          </nav>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Product image */}
          <div
            className={`card-minecraft overflow-hidden aspect-video flex items-center justify-center ${glowClass}`}
            data-ocid="product-detail-image"
          >
            {product.imageUrl ? (
              <img
                src={product.imageUrl}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-muted/40 flex flex-col items-center justify-center gap-2">
                <span className="text-7xl select-none">{icon}</span>
                <span className="text-xs text-muted-foreground font-display font-bold tracking-widest uppercase">
                  {product.category}
                </span>
              </div>
            )}
          </div>

          {/* Product info */}
          <div className="flex flex-col gap-5" data-ocid="product-detail-info">
            <Badge
              className={`w-fit font-display font-bold text-[11px] tracking-wider uppercase rounded-none border ${badgeColor}`}
              data-ocid="product-category-badge"
            >
              {icon} {product.category}
            </Badge>

            <h1 className="font-display font-black text-3xl md:text-4xl uppercase tracking-tighter text-foreground leading-tight">
              {product.name}
            </h1>

            <p className="text-muted-foreground font-body text-sm leading-relaxed">
              {product.description}
            </p>

            <div className="h-px bg-border" />

            {/* Price */}
            <div
              className="flex items-baseline gap-3"
              data-ocid="product-price"
            >
              <span className="font-display font-black text-4xl text-accent tracking-tight">
                {formatPrice(product.priceInCents)}
              </span>
              <span className="text-xs text-muted-foreground font-body uppercase tracking-wider">
                per item
              </span>
            </div>

            {/* Quantity + CTA */}
            <div className="flex items-center gap-3 flex-wrap">
              <div
                className="flex items-center border border-border rounded-sm overflow-hidden"
                data-ocid="quantity-selector"
              >
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-9 h-9 flex items-center justify-center bg-muted hover:bg-secondary transition-smooth text-foreground"
                  aria-label="Decrease quantity"
                  data-ocid="quantity-decrease"
                >
                  <Minus size={14} />
                </button>
                <span
                  className="w-10 h-9 flex items-center justify-center font-display font-bold text-sm text-foreground bg-card border-x border-border"
                  data-ocid="quantity-value"
                >
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                  className="w-9 h-9 flex items-center justify-center bg-muted hover:bg-secondary transition-smooth text-foreground"
                  aria-label="Increase quantity"
                  data-ocid="quantity-increase"
                >
                  <Plus size={14} />
                </button>
              </div>

              <Button
                onClick={handleAddToCart}
                className="btn-accent-minecraft gap-2 flex-1 sm:flex-none h-9 rounded-none text-sm"
                data-ocid="product-add-to-cart-btn"
              >
                <ShoppingCart size={15} />
                ADD TO CART
              </Button>
            </div>

            {/* Cart feedback */}
            {cartCount > 0 && (
              <p
                className="text-xs text-primary font-display font-bold uppercase tracking-wider"
                data-ocid="cart-count-feedback"
              >
                ✓ {cartCount} already in your cart
              </p>
            )}

            {/* What's included */}
            <div className="bg-muted/30 border border-border rounded-sm p-4 space-y-2">
              <p className="text-xs font-display font-bold tracking-wider uppercase text-foreground">
                What's Included
              </p>
              <ul className="text-xs text-muted-foreground font-body space-y-1">
                {[
                  "Immediate activation on NEXON SMP servers",
                  "Linked to your Minecraft username",
                  "Permanent — no expiry",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-primary inline-block flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Back link */}
            <Link
              to="/products/$category"
              params={{ category: product.category }}
              className="text-xs font-display font-bold uppercase tracking-wider text-muted-foreground hover:text-foreground transition-smooth w-fit"
              data-ocid="back-to-category-link"
            >
              ← Back to {product.category}
            </Link>
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <section className="mt-16" data-ocid="related-products-section">
            <div className="flex items-center gap-3 mb-6">
              <h2 className="font-display font-black text-xl uppercase tracking-tight text-foreground">
                More {product.category}
              </h2>
              <div className="h-px flex-1 bg-border" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {related.map((rp) => (
                <ProductCard
                  key={rp.id}
                  product={{
                    id: rp.id,
                    name: rp.name,
                    description: rp.description,
                    imageUrl: rp.imageUrl,
                    category: rp.category as string,
                    priceInCents: rp.priceInCents,
                    isActive: rp.isActive,
                  }}
                  showCategory={false}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
