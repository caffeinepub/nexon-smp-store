import { d as useCart, j as jsxRuntimeExports, L as Link, B as Badge, e as ShoppingCart } from "./index-BzSv2rwg.js";
import { B as Button } from "./button-Pv5OIUDi.js";
import { u as useActor, a as useQuery } from "./useBackendActor-DZ-z3a4d.js";
const CATEGORY_COLORS = {
  ranks: "border-l-primary bg-primary/5",
  cosmetics: "border-l-[oklch(0.6_0.12_185)] bg-[oklch(0.6_0.12_185)]/5",
  crates: "border-l-accent bg-accent/5",
  coins: "border-l-[oklch(0.75_0.18_80)] bg-[oklch(0.75_0.18_80)]/5"
};
const CATEGORY_BADGE_COLORS = {
  ranks: "bg-primary/20 text-primary border-primary/30",
  cosmetics: "bg-[oklch(0.6_0.12_185)]/20 text-[oklch(0.6_0.12_185)] border-[oklch(0.6_0.12_185)]/30",
  crates: "bg-accent/20 text-accent border-accent/30",
  coins: "bg-[oklch(0.75_0.18_80)]/20 text-[oklch(0.75_0.18_80)] border-[oklch(0.75_0.18_80)]/30"
};
function formatPrice(cents) {
  return `$${(Number(cents) / 100).toFixed(2)}`;
}
function ProductCard({
  product,
  showCategory = true
}) {
  const { addItem } = useCart();
  const categoryColor = CATEGORY_COLORS[product.category] ?? "border-l-border";
  const badgeColor = CATEGORY_BADGE_COLORS[product.category] ?? "";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `card-minecraft border-l-4 flex flex-col overflow-hidden group ${categoryColor}`,
      "data-ocid": "product-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: "/product/$id",
            params: { id: product.id },
            className: "block overflow-hidden aspect-video bg-muted relative",
            "data-ocid": "product-card-image-link",
            children: [
              product.imageUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: product.imageUrl,
                  alt: product.name,
                  className: "w-full h-full object-cover transition-smooth group-hover:scale-105",
                  loading: "lazy"
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl", children: product.category === "ranks" ? "⚔️" : product.category === "cosmetics" ? "✨" : product.category === "crates" ? "📦" : "🪙" }) }),
              showCategory && /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  className: `absolute top-2 left-2 font-display font-bold text-[10px] tracking-wider uppercase rounded-none border ${badgeColor}`,
                  children: product.category
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 flex flex-col flex-1 gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/product/$id",
              params: { id: product.id },
              "data-ocid": "product-card-title-link",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-sm tracking-wider uppercase text-foreground group-hover:text-primary transition-smooth line-clamp-1", children: product.name })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body line-clamp-2 flex-1", children: product.description }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2 mt-auto pt-2 border-t border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-black text-lg text-accent tracking-tight", children: formatPrice(product.priceInCents) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                onClick: () => addItem(product),
                className: "btn-accent-minecraft text-xs gap-1 rounded-none px-3 py-1.5",
                "data-ocid": "product-card-add-btn",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { size: 12 }),
                  "Add"
                ]
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function useProducts() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getProducts();
    },
    enabled: !!actor && !isFetching,
    staleTime: 1e3 * 60 * 2
  });
}
function useProductsByCategory(category) {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["products", "category", category],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getProductsByCategory(category);
    },
    enabled: !!actor && !isFetching,
    staleTime: 1e3 * 60 * 2
  });
}
function useProduct(id) {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["product", id],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getProduct(id);
    },
    enabled: !!actor && !isFetching && !!id,
    staleTime: 1e3 * 60 * 2
  });
}
export {
  ProductCard as P,
  useProductsByCategory as a,
  useProduct as b,
  useProducts as u
};
