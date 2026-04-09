import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { ShoppingCart } from "lucide-react";
import { useCart } from "../hooks/useCart";
import type { CartItem } from "../types";

interface ProductCardProps {
  product: CartItem["product"];
  showCategory?: boolean;
}

const CATEGORY_COLORS: Record<string, string> = {
  ranks: "border-l-primary bg-primary/5",
  cosmetics: "border-l-[oklch(0.6_0.12_185)] bg-[oklch(0.6_0.12_185)]/5",
  crates: "border-l-accent bg-accent/5",
  coins: "border-l-[oklch(0.75_0.18_80)] bg-[oklch(0.75_0.18_80)]/5",
};

const CATEGORY_BADGE_COLORS: Record<string, string> = {
  ranks: "bg-primary/20 text-primary border-primary/30",
  cosmetics:
    "bg-[oklch(0.6_0.12_185)]/20 text-[oklch(0.6_0.12_185)] border-[oklch(0.6_0.12_185)]/30",
  crates: "bg-accent/20 text-accent border-accent/30",
  coins:
    "bg-[oklch(0.75_0.18_80)]/20 text-[oklch(0.75_0.18_80)] border-[oklch(0.75_0.18_80)]/30",
};

function formatPrice(cents: bigint): string {
  return `$${(Number(cents) / 100).toFixed(2)}`;
}

export function ProductCard({
  product,
  showCategory = true,
}: ProductCardProps) {
  const { addItem } = useCart();
  const categoryColor = CATEGORY_COLORS[product.category] ?? "border-l-border";
  const badgeColor = CATEGORY_BADGE_COLORS[product.category] ?? "";

  return (
    <div
      className={`card-minecraft border-l-4 flex flex-col overflow-hidden group ${categoryColor}`}
      data-ocid="product-card"
    >
      {/* Image */}
      <Link
        to="/product/$id"
        params={{ id: product.id }}
        className="block overflow-hidden aspect-video bg-muted relative"
        data-ocid="product-card-image-link"
      >
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover transition-smooth group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-4xl">
              {product.category === "ranks"
                ? "⚔️"
                : product.category === "cosmetics"
                  ? "✨"
                  : product.category === "crates"
                    ? "📦"
                    : "🪙"}
            </span>
          </div>
        )}
        {showCategory && (
          <Badge
            className={`absolute top-2 left-2 font-display font-bold text-[10px] tracking-wider uppercase rounded-none border ${badgeColor}`}
          >
            {product.category}
          </Badge>
        )}
      </Link>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1 gap-2">
        <Link
          to="/product/$id"
          params={{ id: product.id }}
          data-ocid="product-card-title-link"
        >
          <h3 className="font-display font-bold text-sm tracking-wider uppercase text-foreground group-hover:text-primary transition-smooth line-clamp-1">
            {product.name}
          </h3>
        </Link>
        <p className="text-xs text-muted-foreground font-body line-clamp-2 flex-1">
          {product.description}
        </p>

        <div className="flex items-center justify-between gap-2 mt-auto pt-2 border-t border-border">
          <span className="font-display font-black text-lg text-accent tracking-tight">
            {formatPrice(product.priceInCents)}
          </span>
          <Button
            size="sm"
            onClick={() => addItem(product)}
            className="btn-accent-minecraft text-xs gap-1 rounded-none px-3 py-1.5"
            data-ocid="product-card-add-btn"
          >
            <ShoppingCart size={12} />
            Add
          </Button>
        </div>
      </div>
    </div>
  );
}
