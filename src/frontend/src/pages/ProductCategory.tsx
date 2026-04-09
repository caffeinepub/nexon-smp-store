import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, useParams } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import type { Category } from "../backend.d";
import { ProductCard } from "../components/ProductCard";
import { useProductsByCategory } from "../hooks/useProducts";
import type { CategoryKey } from "../types";

const CATEGORY_META: Record<
  CategoryKey,
  {
    label: string;
    description: string;
    icon: string;
    accent: string;
    banner: string;
  }
> = {
  ranks: {
    label: "RANKS",
    description:
      "Unlock powerful server perks, exclusive commands, and VIP access. Choose your rank and dominate NEXON SMP.",
    icon: "⚔️",
    accent: "border-primary/60 bg-primary/10 text-primary",
    banner: "from-primary/20 via-primary/5 to-transparent",
  },
  cosmetics: {
    label: "COSMETICS",
    description:
      "Stand out with custom particle effects, cloaks, and visual enhancements that turn heads on the server.",
    icon: "✨",
    accent:
      "border-[oklch(0.6_0.12_185)]/60 bg-[oklch(0.6_0.12_185)]/10 text-[oklch(0.6_0.12_185)]",
    banner:
      "from-[oklch(0.6_0.12_185)]/20 via-[oklch(0.6_0.12_185)]/5 to-transparent",
  },
  crates: {
    label: "CRATES",
    description:
      "Open mystery crates for a chance at rare items, boosters, and exclusive rewards. Every key is a new adventure.",
    icon: "📦",
    accent: "border-accent/60 bg-accent/10 text-accent",
    banner: "from-accent/20 via-accent/5 to-transparent",
  },
  coins: {
    label: "COINS",
    description:
      "The universal currency of NEXON SMP. Spend coins in-game to buy items, upgrades, and special features.",
    icon: "🪙",
    accent:
      "border-[oklch(0.75_0.18_80)]/60 bg-[oklch(0.75_0.18_80)]/10 text-[oklch(0.75_0.18_80)]",
    banner:
      "from-[oklch(0.75_0.18_80)]/20 via-[oklch(0.75_0.18_80)]/5 to-transparent",
  },
};

const VALID_CATEGORIES = new Set<string>([
  "ranks",
  "cosmetics",
  "crates",
  "coins",
]);

function CategorySkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {Array.from({ length: 8 }, (_, i) => `sk-${i}`).map((k) => (
        <div key={k} className="card-minecraft overflow-hidden">
          <Skeleton className="aspect-video w-full" />
          <div className="p-4 space-y-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-2/3" />
            <div className="flex justify-between pt-2">
              <Skeleton className="h-6 w-16" />
              <Skeleton className="h-7 w-20" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function ProductCategory() {
  const { category } = useParams({ from: "/products/$category" });
  const isValid = VALID_CATEGORIES.has(category);
  const meta = isValid ? CATEGORY_META[category as CategoryKey] : null;

  const { data: products = [], isLoading } = useProductsByCategory(
    category as Category,
  );
  const activeProducts = products.filter((p) => p.isActive);

  if (!meta) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <p className="font-display font-black text-3xl uppercase tracking-tight text-muted-foreground">
          Category Not Found
        </p>
        <Link
          to="/"
          className="text-primary font-display font-bold uppercase tracking-wider text-sm hover:underline mt-4 inline-block transition-smooth"
        >
          ← Return to Store
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Category Banner */}
      <div
        className="relative bg-card border-b border-border overflow-hidden"
        data-ocid="category-banner"
      >
        <div className={`absolute inset-0 bg-gradient-to-r ${meta.banner}`} />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(to right, oklch(0.92 0 0) 1px, transparent 1px), linear-gradient(to bottom, oklch(0.92 0 0) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex items-center gap-6">
          <div
            className={`w-16 h-16 flex-shrink-0 border-2 rounded-sm flex items-center justify-center text-3xl ${meta.accent}`}
          >
            {meta.icon}
          </div>
          <div className="min-w-0">
            <nav
              className="flex items-center gap-1 text-xs text-muted-foreground font-body mb-2"
              data-ocid="category-breadcrumb"
            >
              <Link
                to="/"
                className="hover:text-foreground transition-smooth"
                data-ocid="breadcrumb-home"
              >
                Store
              </Link>
              <ChevronRight size={12} />
              <span className="text-foreground font-bold">{meta.label}</span>
            </nav>
            <h1 className="font-display font-black text-3xl md:text-4xl tracking-tighter uppercase text-foreground leading-tight">
              {meta.label}
            </h1>
            <p className="text-sm text-muted-foreground font-body mt-1 max-w-xl">
              {meta.description}
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Count bar */}
        {!isLoading && (
          <div
            className="flex items-center gap-3 mb-6"
            data-ocid="category-count-bar"
          >
            <Badge
              className={`font-display font-bold text-xs tracking-widest uppercase rounded-none border px-3 py-1 ${meta.accent}`}
              data-ocid="category-item-count"
            >
              {activeProducts.length}{" "}
              {activeProducts.length === 1 ? "ITEM" : "ITEMS"}
            </Badge>
            <div className="h-px flex-1 bg-border" />
          </div>
        )}

        {/* Grid / States */}
        {isLoading ? (
          <CategorySkeleton />
        ) : activeProducts.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-24 gap-4 text-center border border-dashed border-border rounded-sm"
            data-ocid="category-empty-state"
          >
            <span className="text-6xl select-none">{meta.icon}</span>
            <p className="font-display font-bold text-lg tracking-wider uppercase text-muted-foreground">
              No {meta.label} Available
            </p>
            <p className="text-sm text-muted-foreground max-w-xs font-body">
              New items drop regularly — check back soon on NEXON SMP Store.
            </p>
            <Link
              to="/"
              className="text-sm font-display font-bold tracking-wider uppercase text-primary hover:underline transition-smooth"
              data-ocid="empty-state-home-link"
            >
              ← Back to Store
            </Link>
          </div>
        ) : (
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
            data-ocid="category-product-grid"
          >
            {activeProducts.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.06 }}
              >
                <ProductCard product={product} showCategory={false} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
