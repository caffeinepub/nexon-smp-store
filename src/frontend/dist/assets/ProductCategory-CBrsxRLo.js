import { b as useParams, j as jsxRuntimeExports, L as Link, B as Badge, a as Skeleton } from "./index-BzSv2rwg.js";
import { a as useProductsByCategory, P as ProductCard } from "./useProducts-BBxVLbW4.js";
import { C as ChevronRight } from "./chevron-right-3oPV3JpY.js";
import { m as motion } from "./proxy-D1iBqbOZ.js";
import "./button-Pv5OIUDi.js";
import "./useBackendActor-DZ-z3a4d.js";
const CATEGORY_META = {
  ranks: {
    label: "RANKS",
    description: "Unlock powerful server perks, exclusive commands, and VIP access. Choose your rank and dominate NEXON SMP.",
    icon: "⚔️",
    accent: "border-primary/60 bg-primary/10 text-primary",
    banner: "from-primary/20 via-primary/5 to-transparent"
  },
  cosmetics: {
    label: "COSMETICS",
    description: "Stand out with custom particle effects, cloaks, and visual enhancements that turn heads on the server.",
    icon: "✨",
    accent: "border-[oklch(0.6_0.12_185)]/60 bg-[oklch(0.6_0.12_185)]/10 text-[oklch(0.6_0.12_185)]",
    banner: "from-[oklch(0.6_0.12_185)]/20 via-[oklch(0.6_0.12_185)]/5 to-transparent"
  },
  crates: {
    label: "CRATES",
    description: "Open mystery crates for a chance at rare items, boosters, and exclusive rewards. Every key is a new adventure.",
    icon: "📦",
    accent: "border-accent/60 bg-accent/10 text-accent",
    banner: "from-accent/20 via-accent/5 to-transparent"
  },
  coins: {
    label: "COINS",
    description: "The universal currency of NEXON SMP. Spend coins in-game to buy items, upgrades, and special features.",
    icon: "🪙",
    accent: "border-[oklch(0.75_0.18_80)]/60 bg-[oklch(0.75_0.18_80)]/10 text-[oklch(0.75_0.18_80)]",
    banner: "from-[oklch(0.75_0.18_80)]/20 via-[oklch(0.75_0.18_80)]/5 to-transparent"
  }
};
const VALID_CATEGORIES = /* @__PURE__ */ new Set([
  "ranks",
  "cosmetics",
  "crates",
  "coins"
]);
function CategorySkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4", children: Array.from({ length: 8 }, (_, i) => `sk-${i}`).map((k) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-minecraft overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "aspect-video w-full" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-3/4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-2/3" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between pt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-16" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-7 w-20" })
      ] })
    ] })
  ] }, k)) });
}
function ProductCategory() {
  const { category } = useParams({ from: "/products/$category" });
  const isValid = VALID_CATEGORIES.has(category);
  const meta = isValid ? CATEGORY_META[category] : null;
  const { data: products = [], isLoading } = useProductsByCategory(
    category
  );
  const activeProducts = products.filter((p) => p.isActive);
  if (!meta) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 py-16 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-black text-3xl uppercase tracking-tight text-muted-foreground", children: "Category Not Found" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/",
          className: "text-primary font-display font-bold uppercase tracking-wider text-sm hover:underline mt-4 inline-block transition-smooth",
          children: "← Return to Store"
        }
      )
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "relative bg-card border-b border-border overflow-hidden",
        "data-ocid": "category-banner",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `absolute inset-0 bg-gradient-to-r ${meta.banner}` }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 opacity-[0.04]",
              style: {
                backgroundImage: "linear-gradient(to right, oklch(0.92 0 0) 1px, transparent 1px), linear-gradient(to bottom, oklch(0.92 0 0) 1px, transparent 1px)",
                backgroundSize: "28px 28px"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex items-center gap-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: `w-16 h-16 flex-shrink-0 border-2 rounded-sm flex items-center justify-center text-3xl ${meta.accent}`,
                children: meta.icon
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "nav",
                {
                  className: "flex items-center gap-1 text-xs text-muted-foreground font-body mb-2",
                  "data-ocid": "category-breadcrumb",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Link,
                      {
                        to: "/",
                        className: "hover:text-foreground transition-smooth",
                        "data-ocid": "breadcrumb-home",
                        children: "Store"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 12 }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-bold", children: meta.label })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-black text-3xl md:text-4xl tracking-tighter uppercase text-foreground leading-tight", children: meta.label }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body mt-1 max-w-xl", children: meta.description })
            ] })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8", children: [
      !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center gap-3 mb-6",
          "data-ocid": "category-count-bar",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                className: `font-display font-bold text-xs tracking-widest uppercase rounded-none border px-3 py-1 ${meta.accent}`,
                "data-ocid": "category-item-count",
                children: [
                  activeProducts.length,
                  " ",
                  activeProducts.length === 1 ? "ITEM" : "ITEMS"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px flex-1 bg-border" })
          ]
        }
      ),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(CategorySkeleton, {}) : activeProducts.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col items-center justify-center py-24 gap-4 text-center border border-dashed border-border rounded-sm",
          "data-ocid": "category-empty-state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-6xl select-none", children: meta.icon }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-bold text-lg tracking-wider uppercase text-muted-foreground", children: [
              "No ",
              meta.label,
              " Available"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-xs font-body", children: "New items drop regularly — check back soon on NEXON SMP Store." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/",
                className: "text-sm font-display font-bold tracking-wider uppercase text-primary hover:underline transition-smooth",
                "data-ocid": "empty-state-home-link",
                children: "← Back to Store"
              }
            )
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4",
          "data-ocid": "category-product-grid",
          children: activeProducts.map((product, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 16 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.3, delay: i * 0.06 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product, showCategory: false })
            },
            product.id
          ))
        }
      )
    ] })
  ] });
}
export {
  ProductCategory
};
